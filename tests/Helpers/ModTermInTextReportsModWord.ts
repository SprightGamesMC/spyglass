import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { ModTermInTextReportsModWordCase } from "../Types/ModTermInTextReportsModWordTypes.js";
import ModTermInText from "../../src/Checks/Addon/ModTermInText.js";
import LangFixture from "./Core/LangFixture.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class ModTermInTextReportsModWord {
    static readonly ID = "ADDON/706";
    static readonly CASES: readonly ModTermInTextReportsModWordCase[] = [
        {
            name: "Model Viewer contains no mod word because matching is by whole word",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Model Viewer" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Mod Hammer in en_US uses the word mod",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Mod Hammer" }),
            expectedIds: ["ADDON/706"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "a modded world in en_GB uses the word modded because en_GB is English",
            files: LangFixture.resourcePack({ "languages.json": ["en_GB"], "en_GB.lang": "item.x.name=For a modded world" }),
            expectedIds: ["ADDON/706"],
            expectedPaths: [LangFixture.langPath("en_GB")],
        },
        {
            name: "mod in sv_SE is not checked because only English files are checked",
            files: LangFixture.resourcePack({ "languages.json": ["sv_SE"], "sv_SE.lang": "item.x.name=Mod och styrka" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "a key with mod is not checked because only the value is shown to the player",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.mod.name=Stick" }),
            expectedIds: [],
            expectedPaths: [],
        },
    ];

    static run(entry: ModTermInTextReportsModWordCase): Promise<FindingSummary> {
        return ModelFixture.summary(new ModTermInText(), entry.files);
    }
}
