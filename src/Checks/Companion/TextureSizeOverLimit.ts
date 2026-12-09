import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class TextureSizeOverLimit extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.TEXTURE_SIZE_OVER_LIMIT,
        slug: "texture-size-over-limit",
        severity: "error",
        description: "Companion texture is wider or taller than 256 pixels",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            const item = (await CompanionLoader.texture(context, data))?.item;

            if (item === undefined) {
                continue;
            }

            const metadata = (await context.loaders.image.read(item.path)).metadata;

            if (metadata === undefined || Math.max(metadata.width, metadata.height) <= CompanionLimits.MAX_TEXTURE_SIZE) {
                continue;
            }

            findings.push(
                this.finding(
                    "Texture is " + metadata.width + " by " + metadata.height + " pixels, limit is " + CompanionLimits.MAX_TEXTURE_SIZE,
                    item.path,
                    data.pack.root
                )
            );
        }

        return findings;
    }
}
