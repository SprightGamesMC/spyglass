import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class TextureDensityInvalid extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.TEXTURE_DENSITY_INVALID,
        slug: "texture-density-invalid",
        severity: "error",
        description: "Companion texture is not twice the geometry texture_width, which is 32 pixels per block",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            const item = (await CompanionLoader.texture(context, data))?.item;

            if (item === undefined) {
                continue;
            }

            const width = (await context.loaders.image.read(item.path)).metadata?.width;

            for (const geometry of await CompanionLoader.geometry(context, data)) {
                const expected = (geometry.textureWidth ?? 0) * CompanionLimits.TEXTURE_PIXELS_PER_UV_UNIT;

                if (width === undefined || geometry.textureWidth === undefined || width === expected) {
                    continue;
                }

                findings.push(
                    this.finding(
                        "Texture is " +
                            width +
                            " pixels wide, expected " +
                            expected +
                            " for texture_width " +
                            geometry.textureWidth +
                            " at 32 pixels per block",
                        item.path,
                        data.pack.root
                    )
                );
            }
        }

        return findings;
    }
}
