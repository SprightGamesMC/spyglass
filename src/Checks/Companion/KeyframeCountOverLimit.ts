import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class KeyframeCountOverLimit extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.KEYFRAME_COUNT_OVER_LIMIT,
        slug: "keyframe-count-over-limit",
        severity: "error",
        description: "Companion animation has more than 1024 keyframes",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            for (const animation of await CompanionLoader.animations(context, data)) {
                const count = CompanionLoader.keyframeCount(animation.animation);

                if (count <= CompanionLimits.MAX_KEYFRAMES) {
                    continue;
                }

                findings.push(
                    this.finding(
                        "Animation " + animation.name + " has " + count + " keyframes, limit is " + CompanionLimits.MAX_KEYFRAMES,
                        animation.path,
                        data.pack.root,
                        { field: "animations." + animation.key }
                    )
                );
            }
        }

        return findings;
    }
}
