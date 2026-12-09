import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";

export default class TextureNotFound extends Check {
    static readonly FIELD = CompanionLoader.CLIENT_ENTITY_KEY + ".description.textures.default";

    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.TEXTURE_NOT_FOUND,
        slug: "texture-not-found",
        severity: "error",
        description: "Companion client entity default texture is not an image in the pack",
        contentTypes: ["persona"],
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            const texture = await CompanionLoader.texture(context, data);

            if (texture === undefined || texture.item !== undefined) {
                continue;
            }

            const message =
                texture.reference === undefined
                    ? "Client entity has no default texture"
                    : "Default texture " + texture.reference + " is not a PNG or TGA file in the pack";

            findings.push(this.finding(message, texture.clientEntityPath, data.pack.root, { field: TextureNotFound.FIELD }));
        }

        return findings;
    }
}
