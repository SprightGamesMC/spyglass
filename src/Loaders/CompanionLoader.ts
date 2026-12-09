import type { CheckContext } from "../Types/CheckTypes.js";
import type { JsonObject } from "../Types/LoaderTypes.js";
import type { ContentItem } from "../Types/ModelTypes.js";
import type { CompanionAnimation, CompanionGeometry, CompanionTexture, PersonaPackData } from "../Types/PersonaTypes.js";
import type Loaders from "./Loaders.js";
import GeometryReader from "./GeometryReader.js";
import JsonLoader from "./JsonLoader.js";
import PersonaFormat from "./PersonaFormat.js";
import PersonaLoader from "./PersonaLoader.js";

export default abstract class CompanionLoader {
    static readonly CLIENT_ENTITY_FOLDER = "atomic_client_entities/";
    static readonly CLIENT_ENTITY_KEY = "minecraft:atomic_client_entity";
    private static readonly ANIMATION_PREFIX = "animation.";
    private static readonly EFFECT_KEYS: readonly string[] = ["sound_effects", "particle_effects", "timeline"];
    private static readonly TEXTURE_EXTENSIONS: readonly string[] = ["png", "tga"];
    private static readonly ANIMATION_CACHE_KEY_PREFIX = "companion-animations:";
    private static readonly GEOMETRY_CACHE_KEY_PREFIX = "companion-geometry:";
    private static readonly TEXTURE_CACHE_KEY_PREFIX = "companion-texture:";

    static animations(context: CheckContext, data: PersonaPackData): Promise<CompanionAnimation[]> {
        return context.loaders.cached(CompanionLoader.ANIMATION_CACHE_KEY_PREFIX + data.pack.root, () =>
            CompanionLoader.collectAnimations(context.loaders, data)
        );
    }

    static geometry(context: CheckContext, data: PersonaPackData): Promise<CompanionGeometry[]> {
        return context.loaders.cached(CompanionLoader.GEOMETRY_CACHE_KEY_PREFIX + data.pack.root, () =>
            CompanionLoader.collectGeometry(context.loaders, data)
        );
    }

    static texture(context: CheckContext, data: PersonaPackData): Promise<CompanionTexture | undefined> {
        return context.loaders.cached(CompanionLoader.TEXTURE_CACHE_KEY_PREFIX + data.pack.root, () =>
            CompanionLoader.collectTexture(context.loaders, data)
        );
    }

    static keyframeCount(animation: JsonObject): number {
        let count = 0;
        const bones = JsonLoader.get(animation, "bones");

        if (JsonLoader.isObject(bones)) {
            for (const bone of Object.values(bones)) {
                count += JsonLoader.isObject(bone) ? CompanionLoader.channelKeyframes(bone) : 0;
            }
        }

        for (const key of CompanionLoader.EFFECT_KEYS) {
            const effects = JsonLoader.get(animation, key);

            count += JsonLoader.isObject(effects) ? Object.keys(effects).length : 0;
        }

        return count;
    }

    private static channelKeyframes(bone: JsonObject): number {
        let count = 0;

        for (const value of Object.values(bone)) {
            count += JsonLoader.isObject(value) ? Object.keys(value).length : 1;
        }

        return count;
    }

    private static animationName(key: string, pieceName: string | undefined): string {
        if (pieceName === undefined) {
            return key;
        }

        const prefix = CompanionLoader.ANIMATION_PREFIX + pieceName.split(PersonaFormat.NAMESPACE_SEPARATOR).join("_") + ".";

        return key.startsWith(prefix) ? key.slice(prefix.length) : key;
    }

    private static async collectAnimations(loaders: Loaders, data: PersonaPackData): Promise<CompanionAnimation[]> {
        const pieceName = PersonaLoader.string(data.meta, "piece_name");
        const items = data.pack.items.filter((item) => item.kind === "persona_animation").sort(CompanionLoader.byPath);
        const animations: CompanionAnimation[] = [];

        for (const item of items) {
            const value = JsonLoader.get(await loaders.json.readObject(item.path), "animations");

            if (!JsonLoader.isObject(value)) {
                continue;
            }

            for (const [key, animation] of Object.entries(value)) {
                if (JsonLoader.isObject(animation)) {
                    animations.push({ path: item.path, key, name: CompanionLoader.animationName(key, pieceName), animation });
                }
            }
        }

        return animations;
    }

    private static async collectGeometry(loaders: Loaders, data: PersonaPackData): Promise<CompanionGeometry[]> {
        const geometry: CompanionGeometry[] = [];

        for (const path of data.geometryPaths) {
            const entries = JsonLoader.get(await loaders.json.readObject(path), GeometryReader.GEOMETRY_KEY);

            if (!JsonLoader.isArray(entries)) {
                continue;
            }

            entries.forEach((entry, index) => {
                if (JsonLoader.isObject(entry)) {
                    geometry.push(CompanionLoader.geometryEntry(path, entry, GeometryReader.GEOMETRY_KEY + "[" + index + "]"));
                }
            });
        }

        return geometry;
    }

    private static geometryEntry(path: string, entry: JsonObject, field: string): CompanionGeometry {
        const textureWidth = JsonLoader.get(entry, "description", "texture_width");
        const bones = JsonLoader.get(entry, "bones");

        return {
            path,
            field,
            textureWidth: typeof textureWidth === "number" ? textureWidth : undefined,
            bones: JsonLoader.isArray(bones) ? bones.filter((bone): bone is JsonObject => JsonLoader.isObject(bone)) : [],
        };
    }

    private static async collectTexture(loaders: Loaders, data: PersonaPackData): Promise<CompanionTexture | undefined> {
        const clientEntity = data.pack.items
            .filter((item) => item.packPath.startsWith(CompanionLoader.CLIENT_ENTITY_FOLDER) && item.packPath.endsWith(".json"))
            .sort(CompanionLoader.byPath)[0];

        if (clientEntity === undefined) {
            return undefined;
        }

        const root = await loaders.json.readObject(clientEntity.path);
        const reference = JsonLoader.get(root, CompanionLoader.CLIENT_ENTITY_KEY, "description", "textures", "default");

        if (typeof reference !== "string") {
            return { clientEntityPath: clientEntity.path };
        }

        return { clientEntityPath: clientEntity.path, reference, item: CompanionLoader.textureItem(data, reference) };
    }

    private static textureItem(data: PersonaPackData, reference: string): ContentItem | undefined {
        for (const extension of CompanionLoader.TEXTURE_EXTENSIONS) {
            const item = PersonaLoader.findItem(data.pack, reference + "." + extension);

            if (item !== undefined) {
                return item;
            }
        }

        return undefined;
    }

    private static byPath(left: ContentItem, right: ContentItem): number {
        return left.path.localeCompare(right.path);
    }
}
