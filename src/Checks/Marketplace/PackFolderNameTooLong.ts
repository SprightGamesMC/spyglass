import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import Check from "../Check.js";
import MarketplaceChecks from "./MarketplaceChecks.js";
import MarketplaceFolders from "./MarketplaceFolders.js";
import MarketplaceLimits from "./MarketplaceLimits.js";

export default class PackFolderNameTooLong extends Check {
    readonly definition: CheckDefinition = {
        group: MarketplaceChecks.GROUP,
        number: MarketplaceChecks.PACK_FOLDER_NAME_TOO_LONG,
        slug: "pack-folder-name-too-long",
        severity: "error",
        description: "Behavior pack or resource pack folder name has 10 or more characters",
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const pack of context.model.packs) {
            const name = MarketplaceFolders.folderName(pack);

            if (MarketplaceFolders.expectedPrefix(pack) === undefined || name.length <= MarketplaceLimits.PACK_FOLDER_NAME_MAX_LENGTH) {
                continue;
            }

            findings.push(
                this.finding(
                    "Pack folder " +
                        name +
                        " has " +
                        name.length +
                        " characters, limit is " +
                        MarketplaceLimits.PACK_FOLDER_NAME_MAX_LENGTH,
                    pack.root,
                    pack.root
                )
            );
        }

        return findings;
    }
}
