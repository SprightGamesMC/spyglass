import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { PackFolderNameTooLongReportsLongFolderNameCase } from "../Types/PackFolderNameTooLongReportsLongFolderNameTypes.js";
import PackFolderNameTooLong from "../../src/Checks/Marketplace/PackFolderNameTooLong.js";
import MarketplaceFixture from "./Marketplace/MarketplaceFixture.js";

export default abstract class PackFolderNameTooLongReportsLongFolderName {
    static readonly ID = "MARKETPLACE/401";
    static readonly NINE_CHARACTER_ROOT = "Content/behavior_packs/BP_SPRGHT";
    static readonly TEN_CHARACTER_ROOT = "Content/behavior_packs/BP_SPRIGHT";
    static readonly CASES: readonly PackFolderNameTooLongReportsLongFolderNameCase[] = [
        {
            name: "BP_SPRGHT has 9 characters, under the 10 character limit",
            files: MarketplaceFixture.renameFolder(
                MarketplaceFixture.addonSubmission(),
                MarketplaceFixture.BEHAVIOR_ROOT,
                PackFolderNameTooLongReportsLongFolderName.NINE_CHARACTER_ROOT
            ),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "BP_SPRIGHT has 10 characters, which is not under the 10 character limit",
            files: MarketplaceFixture.renameFolder(
                MarketplaceFixture.addonSubmission(),
                MarketplaceFixture.BEHAVIOR_ROOT,
                PackFolderNameTooLongReportsLongFolderName.TEN_CHARACTER_ROOT
            ),
            expectedIds: ["MARKETPLACE/401"],
            expectedPaths: [PackFolderNameTooLongReportsLongFolderName.TEN_CHARACTER_ROOT],
        },
    ];

    static async run(entry: PackFolderNameTooLongReportsLongFolderNameCase): Promise<FindingSummary> {
        return MarketplaceFixture.run(new PackFolderNameTooLong(), entry);
    }
}
