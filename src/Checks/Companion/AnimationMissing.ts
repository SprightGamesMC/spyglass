import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class AnimationMissing extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.ANIMATION_MISSING,
        slug: "animation-missing",
        severity: "error",
        description: "Companion has no default, idle, hide, or show animation",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            const animations = await CompanionLoader.animations(context, data);
            const names = new Set(animations.map((animation) => animation.name));
            const path = animations[0]?.path ?? data.metaPath;

            for (const name of CompanionLimits.REQUIRED_ANIMATIONS) {
                if (names.has(name)) {
                    continue;
                }

                findings.push(this.finding("Companion has no " + name + " animation", path, data.pack.root));
            }
        }

        return findings;
    }
}
