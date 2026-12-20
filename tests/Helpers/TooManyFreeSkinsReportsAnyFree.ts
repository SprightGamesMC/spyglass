import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { TooManyFreeSkinsReportsAnyFreeCase } from "../Types/TooManyFreeSkinsReportsAnyFreeTypes.js";
import TooManyFreeSkins from "../../src/Checks/Skin/TooManyFreeSkins.js";
import SkinPackFixture from "./Core/SkinPackFixture.js";

export default abstract class TooManyFreeSkinsReportsAnyFree {
    static readonly ID = "SKIN/402";
    static readonly CASES: readonly TooManyFreeSkinsReportsAnyFreeCase[] = [
        {
            name: "only paid skins is at the limit",
            skinsJson: SkinPackFixture.skinsJson(SkinPackFixture.paidSkins(5)),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "1 free skin is above the limit",
            skinsJson: SkinPackFixture.skinsJson(SkinPackFixture.freeSkins(1)),
            expectedIds: ["SKIN/402"],
            expectedPaths: [SkinPackFixture.SKINS_JSON_PATH],
        },
    ];

    static run(entry: TooManyFreeSkinsReportsAnyFreeCase): Promise<FindingSummary> {
        return SkinPackFixture.run(new TooManyFreeSkins(), entry);
    }
}
