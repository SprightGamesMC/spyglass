import type { Finding } from "../../src/Types/CheckTypes.js";
import type { TextureSizeOverLimitReportsLargeTextureCase } from "../Types/TextureSizeOverLimitReportsLargeTextureTypes.js";
import TextureSizeOverLimit from "../../src/Checks/Companion/TextureSizeOverLimit.js";
import ImageBytes from "./Core/ImageBytes.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class TextureSizeOverLimitReportsLargeTexture {
    static readonly ID = "COMPANION/405";
    static readonly CASES: readonly TextureSizeOverLimitReportsLargeTextureCase[] = [
        {
            name: "256 by 256 texture is at the 256 pixel limit",
            files: PersonaFixture.companionFiles({ texture: ImageBytes.png({ width: 256, height: 256 }) }),
            expectedIds: [],
        },
        {
            name: "64 by 512 texture is taller than the 256 pixel limit",
            files: PersonaFixture.companionFiles({ texture: ImageBytes.png({ width: 64, height: 512 }) }),
            expectedIds: ["COMPANION/405"],
            expectedPaths: [PersonaFixture.companionTexturePath()],
        },
    ];

    static run(entry: TextureSizeOverLimitReportsLargeTextureCase): Promise<Finding[]> {
        return PersonaFixture.run(new TextureSizeOverLimit(), entry.files, entry.contentType ?? "persona");
    }
}
