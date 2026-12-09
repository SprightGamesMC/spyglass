import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import EmoteAnimationLoader from "../../Loaders/EmoteAnimationLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class AnimationTooLong extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.ANIMATION_TOO_LONG,
        slug: "animation-too-long",
        severity: "error",
        description: "Companion animation is longer than 10 seconds, or hide or show is longer than 0.5 seconds",
        contentTypes: ["persona"],
    };

    private static limit(name: string): number {
        return CompanionLimits.TOGGLE_ANIMATIONS.includes(name)
            ? CompanionLimits.MAX_TOGGLE_ANIMATION_SECONDS
            : CompanionLimits.MAX_ANIMATION_SECONDS;
    }

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            for (const animation of await CompanionLoader.animations(context, data)) {
                const length = EmoteAnimationLoader.animationEnd(animation.animation);
                const limit = AnimationTooLong.limit(animation.name);

                if (length === undefined || length <= limit) {
                    continue;
                }

                findings.push(
                    this.finding(
                        "Animation " + animation.name + " is " + length + " seconds long, limit is " + limit,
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
