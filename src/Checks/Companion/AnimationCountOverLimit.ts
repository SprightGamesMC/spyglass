import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class AnimationCountOverLimit extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.ANIMATION_COUNT_OVER_LIMIT,
        slug: "animation-count-over-limit",
        severity: "error",
        description: "Companion has more than 15 animations",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            const animations = await CompanionLoader.animations(context, data);

            if (animations.length <= CompanionLimits.MAX_ANIMATIONS) {
                continue;
            }

            findings.push(
                this.finding(
                    "Companion has " + animations.length + " animations, limit is " + CompanionLimits.MAX_ANIMATIONS,
                    animations[0].path,
                    data.pack.root,
                    { field: "animations" }
                )
            );
        }

        return findings;
    }
}
