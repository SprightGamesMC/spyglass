import type { Finding } from "../../src/Types/CheckTypes.js";
import type { AnimationCountOverLimitReportsTooManyAnimationsCase } from "../Types/AnimationCountOverLimitReportsTooManyAnimationsTypes.js";
import AnimationCountOverLimit from "../../src/Checks/Companion/AnimationCountOverLimit.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class AnimationCountOverLimitReportsTooManyAnimations {
    static readonly ID = "COMPANION/402";
    static readonly CASES: readonly AnimationCountOverLimitReportsTooManyAnimationsCase[] = [
        {
            name: "companion with 15 animations is at the 15 animation limit",
            files: PersonaFixture.companionFiles({ animations: AnimationCountOverLimitReportsTooManyAnimations.animations(15) }),
            expectedIds: [],
        },
        {
            name: "companion with 16 animations is over the 15 animation limit",
            files: PersonaFixture.companionFiles({ animations: AnimationCountOverLimitReportsTooManyAnimations.animations(16) }),
            expectedIds: ["COMPANION/402"],
            expectedPaths: [PersonaFixture.companionAnimationPath()],
        },
    ];

    static animations(count: number): Record<string, unknown> {
        const extra = Array.from({ length: count - 4 }, (_, index) => "idle_" + index);

        return PersonaFixture.companionAnimations(["default", "idle", "hide", "show", ...extra]);
    }

    static run(entry: AnimationCountOverLimitReportsTooManyAnimationsCase): Promise<Finding[]> {
        return PersonaFixture.run(new AnimationCountOverLimit(), entry.files, entry.contentType ?? "persona");
    }
}
