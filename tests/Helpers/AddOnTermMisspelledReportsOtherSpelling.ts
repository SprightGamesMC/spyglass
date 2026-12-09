import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { AddOnTermMisspelledReportsOtherSpellingCase } from "../Types/AddOnTermMisspelledReportsOtherSpellingTypes.js";
import AddOnTermMisspelled from "../../src/Checks/Addon/AddOnTermMisspelled.js";
import LangFixture from "./Core/LangFixture.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class AddOnTermMisspelledReportsOtherSpelling {
    static readonly ID = "ADDON/707";
    static readonly CASES: readonly AddOnTermMisspelledReportsOtherSpellingCase[] = [
        {
            name: "Add-On and Add-Ons are the expected forms",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "a=This Add-On\nb=Other Add-Ons" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "addon without a hyphen is another form",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "a=This addon adds cats" }),
            expectedIds: ["ADDON/707"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "Add-ons with a lower case o is another form",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "a=More Add-ons" }),
            expectedIds: ["ADDON/707"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "add on as two words is not checked because it is also a normal verb",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "a=Add on a block" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "addon in fr_FR is not checked because only English files are checked",
            files: LangFixture.resourcePack({ "languages.json": ["fr_FR"], "fr_FR.lang": "a=Cet addon" }),
            expectedIds: [],
            expectedPaths: [],
        },
    ];

    static run(entry: AddOnTermMisspelledReportsOtherSpellingCase): Promise<FindingSummary> {
        return ModelFixture.summary(new AddOnTermMisspelled(), entry.files);
    }
}
