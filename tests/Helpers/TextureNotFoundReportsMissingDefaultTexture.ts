import type { Finding } from "../../src/Types/CheckTypes.js";
import type { TextureNotFoundReportsMissingDefaultTextureCase } from "../Types/TextureNotFoundReportsMissingDefaultTextureTypes.js";
import TextureNotFound from "../../src/Checks/Companion/TextureNotFound.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class TextureNotFoundReportsMissingDefaultTexture {
    static readonly ID = "COMPANION/301";
    static readonly CASES: readonly TextureNotFoundReportsMissingDefaultTextureCase[] = [
        {
            name: "default texture textures/ace/ghost matches textures/ace/ghost.png in the pack",
            files: PersonaFixture.companionFiles(),
            expectedIds: [],
        },
        {
            name: "default texture textures/ace/other has no PNG or TGA file in the pack",
            files: PersonaFixture.companionFiles({ textureReference: "textures/ace/other" }),
            expectedIds: ["COMPANION/301"],
            expectedPaths: [PersonaFixture.companionClientEntityPath()],
        },
    ];

    static run(entry: TextureNotFoundReportsMissingDefaultTextureCase): Promise<Finding[]> {
        return PersonaFixture.run(new TextureNotFound(), entry.files, entry.contentType ?? "persona");
    }
}
