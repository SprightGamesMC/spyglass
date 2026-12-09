import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class BoneCountOverLimit extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.BONE_COUNT_OVER_LIMIT,
        slug: "bone-count-over-limit",
        severity: "error",
        description: "Companion geometry has more than 40 bones",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            for (const geometry of await CompanionLoader.geometry(context, data)) {
                if (geometry.bones.length <= CompanionLimits.MAX_BONES) {
                    continue;
                }

                findings.push(
                    this.finding(
                        "Geometry has " + geometry.bones.length + " bones, limit is " + CompanionLimits.MAX_BONES,
                        geometry.path,
                        data.pack.root,
                        { field: geometry.field + ".bones" }
                    )
                );
            }
        }

        return findings;
    }
}
