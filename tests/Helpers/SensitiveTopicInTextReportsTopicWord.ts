import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { SensitiveTopicInTextReportsTopicWordCase } from "../Types/SensitiveTopicInTextReportsTopicWordTypes.js";
import SensitiveTopicInText from "../../src/Checks/Lang/SensitiveTopicInText.js";
import LangFixture from "./Core/LangFixture.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class SensitiveTopicInTextReportsTopicWord {
    static readonly ID = "LANG/703";
    static readonly CASES: readonly SensitiveTopicInTextReportsTopicWordCase[] = [
        {
            name: "Rum Barrel in en_US names alcohol",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "tile.x.name=Rum Barrel" }),
            expectedIds: ["LANG/703"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "rum in sv_SE is not checked because only English files are checked",
            files: LangFixture.resourcePack({ "languages.json": ["sv_SE"], "sv_SE.lang": "tile.x.name=Stort rum" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Bin Laden in en_US names a real person",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Bin Laden Hat" }),
            expectedIds: ["LANG/703"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "A cabin laden contains no listed phrase because bin is the end of the word cabin",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=A cabin laden" }),
            expectedIds: [],
            expectedPaths: [],
        },
    ];

    static run(entry: SensitiveTopicInTextReportsTopicWordCase): Promise<FindingSummary> {
        return ModelFixture.summary(new SensitiveTopicInText(), entry.files);
    }
}
