import type { Finding } from "../../src/Types/CheckTypes.js";
import type { UvStretchedReportsStretchedFaceCase } from "../Types/UvStretchedReportsStretchedFaceTypes.js";
import UvStretched from "../../src/Checks/Companion/UvStretched.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class UvStretchedReportsStretchedFace {
    static readonly ID = "COMPANION/202";
    static readonly CASES: readonly UvStretchedReportsStretchedFaceCase[] = [
        {
            name: "north face uv_size 6 by 6 on a 6 by 6 face is not stretched",
            files: PersonaFixture.companionFiles(),
            expectedIds: [],
        },
        {
            name: "north face uv_size 6 by 10 on a 6 by 6 face is 1.67 times, under the 1.8 limit",
            files: PersonaFixture.companionFiles({ bones: [PersonaFixture.companionBone([PersonaFixture.companionCube([6, 10])])] }),
            expectedIds: [],
        },
        {
            name: "north face uv_size 6 by 12 on a 6 by 6 face is 2 times, over the 1.8 limit",
            files: PersonaFixture.companionFiles({ bones: [PersonaFixture.companionBone([PersonaFixture.companionCube([6, 12])])] }),
            expectedIds: ["COMPANION/202"],
            expectedPaths: [PersonaFixture.companionGeometryPath()],
        },
    ];

    static run(entry: UvStretchedReportsStretchedFaceCase): Promise<Finding[]> {
        return PersonaFixture.run(new UvStretched(), entry.files, entry.contentType ?? "persona");
    }
}
