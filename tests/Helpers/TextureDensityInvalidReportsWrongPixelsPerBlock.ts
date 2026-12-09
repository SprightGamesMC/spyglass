import type { Finding } from "../../src/Types/CheckTypes.js";
import type { TextureDensityInvalidReportsWrongPixelsPerBlockCase } from "../Types/TextureDensityInvalidReportsWrongPixelsPerBlockTypes.js";
import TextureDensityInvalid from "../../src/Checks/Companion/TextureDensityInvalid.js";
import ImageBytes from "./Core/ImageBytes.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class TextureDensityInvalidReportsWrongPixelsPerBlock {
    static readonly ID = "COMPANION/201";
    static readonly CASES: readonly TextureDensityInvalidReportsWrongPixelsPerBlockCase[] = [
        {
            name: "64 pixel texture for texture_width 32 is 32 pixels per block",
            files: PersonaFixture.companionFiles(),
            expectedIds: [],
        },
        {
            name: "32 pixel texture for texture_width 32 is 16 pixels per block",
            files: PersonaFixture.companionFiles({ texture: ImageBytes.png({ width: 32, height: 32 }) }),
            expectedIds: ["COMPANION/201"],
            expectedPaths: [PersonaFixture.companionTexturePath()],
        },
    ];

    static run(entry: TextureDensityInvalidReportsWrongPixelsPerBlockCase): Promise<Finding[]> {
        return PersonaFixture.run(new TextureDensityInvalid(), entry.files, entry.contentType ?? "persona");
    }
}
