import type { Finding } from "../../src/Types/CheckTypes.js";
import type { BoneCountOverLimitReportsTooManyBonesCase } from "../Types/BoneCountOverLimitReportsTooManyBonesTypes.js";
import BoneCountOverLimit from "../../src/Checks/Companion/BoneCountOverLimit.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class BoneCountOverLimitReportsTooManyBones {
    static readonly ID = "COMPANION/401";
    static readonly CASES: readonly BoneCountOverLimitReportsTooManyBonesCase[] = [
        {
            name: "geometry with 40 bones is at the 40 bone limit",
            files: PersonaFixture.companionFiles({ bones: BoneCountOverLimitReportsTooManyBones.bones(40) }),
            expectedIds: [],
        },
        {
            name: "geometry with 41 bones is over the 40 bone limit",
            files: PersonaFixture.companionFiles({ bones: BoneCountOverLimitReportsTooManyBones.bones(41) }),
            expectedIds: ["COMPANION/401"],
            expectedPaths: [PersonaFixture.companionGeometryPath()],
        },
    ];

    static bones(count: number): object[] {
        return Array.from({ length: count }, (_, index) => ({ name: "bone_" + index }));
    }

    static run(entry: BoneCountOverLimitReportsTooManyBonesCase): Promise<Finding[]> {
        return PersonaFixture.run(new BoneCountOverLimit(), entry.files, entry.contentType ?? "persona");
    }
}
