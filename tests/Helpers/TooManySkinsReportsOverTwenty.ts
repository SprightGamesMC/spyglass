import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { TooManySkinsReportsOverTwentyCase } from "../Types/TooManySkinsReportsOverTwentyTypes.js";
import TooManySkins from "../../src/Checks/Skin/TooManySkins.js";
import SkinPackFixture from "./Core/SkinPackFixture.js";

export default abstract class TooManySkinsReportsOverTwenty {
    static readonly ID = "SKIN/401";
    static readonly CASES: readonly TooManySkinsReportsOverTwentyCase[] = [
        {
            name: "20 skins is at the limit",
            skinsJson: SkinPackFixture.skinsJson(SkinPackFixture.paidSkins(20)),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "21 skins is above the limit",
            skinsJson: SkinPackFixture.skinsJson(SkinPackFixture.paidSkins(21)),
            expectedIds: ["SKIN/401"],
            expectedPaths: [SkinPackFixture.SKINS_JSON_PATH],
        },
    ];

    static run(entry: TooManySkinsReportsOverTwentyCase): Promise<FindingSummary> {
        return SkinPackFixture.run(new TooManySkins(), entry);
    }
}
