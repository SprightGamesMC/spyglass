import type { Finding } from "../../src/Types/CheckTypes.js";
import type { KeyframeCountOverLimitReportsTooManyKeyframesCase } from "../Types/KeyframeCountOverLimitReportsTooManyKeyframesTypes.js";
import KeyframeCountOverLimit from "../../src/Checks/Companion/KeyframeCountOverLimit.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class KeyframeCountOverLimitReportsTooManyKeyframes {
    static readonly ID = "COMPANION/404";
    static readonly CASES: readonly KeyframeCountOverLimitReportsTooManyKeyframesCase[] = [
        {
            name: "idle with 1024 keyframes is at the 1024 keyframe limit",
            files: PersonaFixture.companionFiles({ animations: KeyframeCountOverLimitReportsTooManyKeyframes.withKeyframes(1024) }),
            expectedIds: [],
        },
        {
            name: "idle with 1025 keyframes is over the 1024 keyframe limit",
            files: PersonaFixture.companionFiles({ animations: KeyframeCountOverLimitReportsTooManyKeyframes.withKeyframes(1025) }),
            expectedIds: ["COMPANION/404"],
            expectedPaths: [PersonaFixture.companionAnimationPath()],
        },
    ];

    static withKeyframes(count: number): Record<string, unknown> {
        const position: Record<string, number[]> = {};

        for (let index = 0; index < count; index += 1) {
            position[String(index / 1000)] = [0, index, 0];
        }

        return {
            ...PersonaFixture.companionAnimations(),
            "animation.spright_ghost.idle": { animation_length: 2, bones: { body: { position } } },
        };
    }

    static run(entry: KeyframeCountOverLimitReportsTooManyKeyframesCase): Promise<Finding[]> {
        return PersonaFixture.run(new KeyframeCountOverLimit(), entry.files, entry.contentType ?? "persona");
    }
}
