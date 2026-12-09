import type { Finding } from "../../src/Types/CheckTypes.js";
import type { VanillaData } from "../../src/Types/LoaderTypes.js";
import type { CoverageTooLowCase } from "../Types/CoverageTooLowReportsUnderNinetyPercentTypes.js";
import CoverageTooLow from "../../src/Checks/TexturePack/CoverageTooLow.js";
import TextureFixture from "./Core/TextureFixture.js";
import VanillaTextureFixture from "./Core/VanillaTextureFixture.js";

export default abstract class CoverageTooLowReportsUnderNinetyPercent {
    static readonly ID = "TEXTUREPACK/401";
    static readonly CASES: readonly CoverageTooLowCase[] = [
        {
            name: "stone and dirt overridden is 100 percent coverage which is at or above 90 percent",
            files: VanillaTextureFixture.fullCoverage(),
            options: VanillaTextureFixture.OPTIONS,
            expectedIds: [],
        },
        {
            name: "only stone overridden is 50 percent coverage which is under 90 percent",
            files: VanillaTextureFixture.stoneOnly(),
            options: VanillaTextureFixture.OPTIONS,
            expectedIds: [CoverageTooLowReportsUnderNinetyPercent.ID],
        },
        {
            name: "vanilla stone_normal without a texture set is a companion that does not count so only stone overridden is 100 percent",
            files: VanillaTextureFixture.stoneOnly(),
            options: { contentType: "texture", vanilla: CoverageTooLowReportsUnderNinetyPercent.vanilla(false) },
            expectedIds: [],
        },
        {
            name: "vanilla rail_normal with its own texture set is a color texture that counts so only stone overridden is 50 percent",
            files: VanillaTextureFixture.stoneOnly(),
            options: { contentType: "texture", vanilla: CoverageTooLowReportsUnderNinetyPercent.vanilla(true) },
            expectedIds: [CoverageTooLowReportsUnderNinetyPercent.ID],
        },
    ];

    static vanilla(normalHasTextureSet: boolean): VanillaData {
        const name = normalHasTextureSet ? "textures/blocks/rail_normal" : "textures/blocks/stone_normal";
        const textureSet: Record<string, string> = normalHasTextureSet ? { [name + ".texture_set.json"]: "3" } : {};

        return { files: { "textures/blocks/stone.png": "1", [name + ".png"]: "2", ...textureSet }, properties: {} };
    }

    static run(entry: CoverageTooLowCase): Promise<Finding[]> {
        return TextureFixture.run(new CoverageTooLow(), entry);
    }
}
