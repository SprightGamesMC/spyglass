import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { PossibleProfanityInTextReportsOftenProfaneWordCase } from "../Types/PossibleProfanityInTextReportsOftenProfaneWordTypes.js";
import PossibleProfanityInText from "../../src/Checks/Lang/PossibleProfanityInText.js";
import LangFixture from "./Core/LangFixture.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class PossibleProfanityInTextReportsOftenProfaneWord {
    static readonly ID = "LANG/702";
    static readonly CASES: readonly PossibleProfanityInTextReportsOftenProfaneWordCase[] = [
        {
            name: "Pissed Zombie contains pissed, which is often profanity",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Pissed Zombie" }),
            expectedIds: ["LANG/702"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "Iron Sword contains no word that is often profanity",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Iron Sword" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Shit Sword is not reported here because shit is at the profanity level of LANG/701",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Shit Sword" }),
            expectedIds: [],
            expectedPaths: [],
        },
    ];

    static run(entry: PossibleProfanityInTextReportsOftenProfaneWordCase): Promise<FindingSummary> {
        return ModelFixture.summary(new PossibleProfanityInText(), entry.files);
    }
}
