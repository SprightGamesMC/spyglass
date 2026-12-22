import type { FindingSummary, FixtureFiles } from "../Types/Core/FixtureTypes.js";
import type { AssetUnusedReportsUnreferencedAssetCase } from "../Types/AssetUnusedReportsUnreferencedAssetTypes.js";
import AssetUnused from "../../src/Checks/Pack/AssetUnused.js";
import ImageBytes from "./Core/ImageBytes.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class AssetUnusedReportsUnreferencedAsset {
    static readonly ID = "PACK/301";
    static readonly CASES: readonly AssetUnusedReportsUnreferencedAssetCase[] = [
        {
            name: "every texture and sound is referenced by the entity or sound definitions or is a vanilla path ignoring extension, a path listed in the vanilla sound_definitions.json, an engine path, a layer named by a texture set, or under a prefix from a ui expression, and the font glyph is outside textures",
            referenceTexture: true,
            includeUnusedFiles: false,
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "texture and sound referenced by entity and sound definitions are used, unreferenced ones are unused",
            referenceTexture: true,
            includeUnusedFiles: true,
            expectedIds: ["PACK/301", "PACK/301"],
            expectedPaths: ["RP/sounds/custom/unused.ogg", "RP/textures/entity/unused.png"],
        },
        {
            name: "texture with no entity reference is unused together with its texture set and its mer image",
            referenceTexture: false,
            includeUnusedFiles: true,
            expectedIds: ["PACK/301", "PACK/301", "PACK/301", "PACK/301", "PACK/301"],
            expectedPaths: [
                "RP/sounds/custom/unused.ogg",
                "RP/textures/entity/unused.png",
                "RP/textures/entity/used.png",
                "RP/textures/entity/used.texture_set.json",
                "RP/textures/entity/used_mer.png",
            ],
        },
        {
            name: "texture sets that nothing references are unused together with the images only they name, whether or not the names match",
            referenceTexture: true,
            includeUnusedFiles: true,
            includeTextureSets: true,
            expectedIds: ["PACK/301", "PACK/301", "PACK/301", "PACK/301", "PACK/301"],
            expectedPaths: [
                "RP/sounds/custom/unused.ogg",
                "RP/textures/entity/unused.png",
                "RP/textures/entity/unused.texture_set.json",
                "RP/textures/entity/unused_color.png",
                "RP/textures/entity/unused_other_name.texture_set.json",
            ],
        },
        {
            name: "mer, mers, normal, and heightmap images that no texture set names are unused",
            referenceTexture: true,
            includeUnusedFiles: false,
            includeUnnamedLayers: true,
            expectedIds: ["PACK/301", "PACK/301", "PACK/301", "PACK/301"],
            expectedPaths: [
                "RP/textures/entity/unnamed_heightmap.png",
                "RP/textures/entity/unnamed_mer.png",
                "RP/textures/entity/unnamed_mers.png",
                "RP/textures/entity/unnamed_normal.png",
            ],
        },
    ];

    static run(entry: AssetUnusedReportsUnreferencedAssetCase): Promise<FindingSummary> {
        const files: FixtureFiles = {
            "RP/manifest.json": ModelFixture.resourceManifest(),
            "RP/entity/thing.entity.json": {
                format_version: "1.10.0",
                "minecraft:client_entity": {
                    description: {
                        identifier: "custom:thing",
                        textures: entry.referenceTexture ? { default: "textures/entity/used", framed: "textures/entity/framed" } : {},
                    },
                },
            },
            "RP/sounds/sound_definitions.json": {
                format_version: "1.14.0",
                sound_definitions: { "custom.thing.say": { sounds: ["sounds/custom/used"] } },
            },
            "RP/textures/entity/used.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/used.texture_set.json": AssetUnusedReportsUnreferencedAsset.textureSet({
                color: "used",
                metalness_emissive_roughness: "used_mer",
            }),
            "RP/textures/entity/used_mer.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/zombie/zombie.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/zombie/zombie.texture_set.json": AssetUnusedReportsUnreferencedAsset.textureSet({
                color: "zombie",
                metalness_emissive_roughness: "zombie_mer",
            }),
            "RP/textures/entity/zombie/zombie_mer.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/environment/overworld_cubemap/cubemap_0.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/ui/hud.json": { hud: { icon: { type: "image", texture: "('textures/ui/controls/' + $device + '/jump')" } } },
            "RP/textures/ui/controls/desktop/jump.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/ui/controls/desktop/jump.texture_set.json": AssetUnusedReportsUnreferencedAsset.textureSet({
                color: "jump",
                normal: "jump_normal",
            }),
            "RP/textures/ui/controls/desktop/jump_normal.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/pack_icon.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/font/glyph_e0.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/sounds/custom/used.ogg": "ogg",
            "RP/sounds/music/game/records/13.wav": "wav",
            ...AssetUnusedReportsUnreferencedAsset.unusedFiles(entry.includeUnusedFiles),
            ...AssetUnusedReportsUnreferencedAsset.textureSetFiles(entry.includeTextureSets === true),
            ...AssetUnusedReportsUnreferencedAsset.unnamedLayerFiles(entry.includeUnnamedLayers === true),
        };
        const vanilla = {
            files: { "textures/entity/zombie/zombie.tga": "abc" },
            properties: {},
            soundPaths: ["sounds/music/game/records/13"],
        };
        return ModelFixture.summary(new AssetUnused(), files, { vanilla });
    }

    private static unusedFiles(include: boolean): FixtureFiles {
        if (!include) {
            return {};
        }

        return {
            "RP/textures/entity/unused.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/sounds/custom/unused.ogg": "ogg",
        };
    }

    private static textureSetFiles(include: boolean): FixtureFiles {
        if (!include) {
            return {};
        }

        return {
            "RP/textures/entity/unused.texture_set.json": AssetUnusedReportsUnreferencedAsset.textureSet({ color: "unused" }),
            "RP/textures/entity/unused_other_name.texture_set.json": AssetUnusedReportsUnreferencedAsset.textureSet({
                color: "unused_color",
            }),
            "RP/textures/entity/unused_color.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/framed.texture_set.json": AssetUnusedReportsUnreferencedAsset.textureSet({ color: "frame_color" }),
            "RP/textures/entity/frame_color.png": ImageBytes.png({ width: 4, height: 4 }),
        };
    }

    private static unnamedLayerFiles(include: boolean): FixtureFiles {
        if (!include) {
            return {};
        }

        return {
            "RP/textures/entity/unnamed_mer.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/unnamed_mers.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/unnamed_normal.png": ImageBytes.png({ width: 4, height: 4 }),
            "RP/textures/entity/unnamed_heightmap.png": ImageBytes.png({ width: 4, height: 4 }),
        };
    }

    private static textureSet(layers: Readonly<Record<string, string>>): object {
        return { format_version: "1.21.30", "minecraft:texture_set": layers };
    }
}
