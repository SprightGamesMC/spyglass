import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import type { LinkReference } from "../../Types/CrossReferenceTypes.js";
import type { ContentItem, ItemKind } from "../../Types/ModelTypes.js";
import VanillaEnginePaths from "../../Data/VanillaEnginePaths.js";
import CrossReferenceLoader from "../../Loaders/CrossReferenceLoader.js";
import PackItemLoader from "../../Loaders/PackItemLoader.js";
import SubpackFormat from "../../Loaders/SubpackFormat.js";
import TextureFormat from "../../Loaders/TextureFormat.js";
import PathUtilities from "../../Storage/PathUtilities.js";
import Check from "../Check.js";
import PackChecks from "./PackChecks.js";
import PackLimits from "./PackLimits.js";

export default class AssetUnused extends Check {
    private static readonly KIND_NAMES: Readonly<Partial<Record<ItemKind, string>>> = {
        texture: "Texture",
        texture_set: "Texture set",
        sound: "Sound",
    };

    readonly definition: CheckDefinition = {
        group: PackChecks.GROUP,
        number: PackChecks.ASSET_UNUSED,
        slug: "asset-unused",
        severity: "warning",
        description: "Texture, texture set, or sound file not referenced by anything",
    };

    private static assetId(item: ContentItem): string | undefined {
        const contentPath = SubpackFormat.pathWithoutSubpack(item.packPath);

        if (item.kind === "texture_set") {
            return contentPath.slice(0, -TextureFormat.TEXTURE_SET_SUFFIX.length).toLowerCase();
        }

        return PathUtilities.normalizeReference(contentPath);
    }

    private static textureSetIds(context: CheckContext): ReadonlyMap<string, string> {
        const ids = new Map<string, string>();

        for (const item of context.model.packs.flatMap((pack) => pack.items)) {
            const id = item.kind === "texture_set" ? AssetUnused.assetId(item) : undefined;

            if (id !== undefined) {
                ids.set(item.path, id);
            }
        }

        return ids;
    }

    private static usedIds(context: CheckContext, references: readonly LinkReference[]): ReadonlySet<string> {
        const textureSetIds = AssetUnused.textureSetIds(context);
        const prefixes = references.filter((reference) => reference.kind === "texture_prefix").map((reference) => reference.id);
        const used = new Set([...textureSetIds.values()].filter((id) => AssetUnused.isReadByGame(context, id)));
        const layers = new Map<string, string[]>();

        for (const item of context.model.packs.flatMap((pack) => pack.items)) {
            const id = AssetUnused.assetId(item);

            if (id !== undefined && prefixes.some((prefix) => id.startsWith(prefix))) {
                used.add(id);
            }
        }

        for (const reference of references) {
            if (reference.kind !== "texture" && reference.kind !== "sound") {
                continue;
            }

            const textureSetId = textureSetIds.get(reference.path);

            if (textureSetId === undefined) {
                used.add(reference.id);
                continue;
            }

            layers.set(textureSetId, [...(layers.get(textureSetId) ?? []), reference.id]);
        }

        return AssetUnused.withLayers(used, layers);
    }

    private static withLayers(used: ReadonlySet<string>, layers: ReadonlyMap<string, readonly string[]>): ReadonlySet<string> {
        const result = new Set(used);

        for (const id of result) {
            for (const layer of layers.get(id) ?? []) {
                result.add(layer);
            }
        }

        return result;
    }

    private static isReadByGame(context: CheckContext, textureId: string): boolean {
        return context.loaders.vanilla.hasTexturePath(textureId) || VanillaEnginePaths.isEnginePath(textureId);
    }

    private static isVanillaSound(context: CheckContext, item: ContentItem, id: string): boolean {
        return context.loaders.vanilla.hasPath(SubpackFormat.pathWithoutSubpack(item.packPath)) || context.loaders.vanilla.hasSoundPath(id);
    }

    async run(context: CheckContext): Promise<Finding[]> {
        const index = await CrossReferenceLoader.load(context);
        const used = AssetUnused.usedIds(context, index.references);
        const findings: Finding[] = [];

        for (const pack of context.model.packs) {
            if (pack.type !== PackItemLoader.RESOURCE_PACK_TYPE) {
                continue;
            }

            for (const item of pack.items) {
                if (!this.isUnused(context, item, used)) {
                    continue;
                }

                findings.push(
                    this.finding(
                        AssetUnused.KIND_NAMES[item.kind] + " " + item.packPath + " is not referenced by any definition",
                        item.path,
                        pack.root
                    )
                );
            }
        }

        return findings;
    }

    private isUnused(context: CheckContext, item: ContentItem, used: ReadonlySet<string>): boolean {
        const folder = PackLimits.ASSET_FOLDERS[item.kind];
        const id = AssetUnused.assetId(item);

        if (folder === undefined || id === undefined || !id.startsWith(folder) || used.has(id)) {
            return false;
        }

        return item.kind === "sound" ? !AssetUnused.isVanillaSound(context, item, id) : !AssetUnused.isReadByGame(context, id);
    }
}
