import type { FindingSummary } from "../Types/Core/FixtureTypes.js";
import type { ProfanityInTextReportsListedWordCase } from "../Types/ProfanityInTextReportsListedWordTypes.js";
import ProfanityInText from "../../src/Checks/Lang/ProfanityInText.js";
import LangFixture from "./Core/LangFixture.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class ProfanityInTextReportsListedWord {
    static readonly ID = "LANG/701";
    static readonly CASES: readonly ProfanityInTextReportsListedWordCase[] = [
        {
            name: "Assassin Blade contains no listed word because matching is by whole word",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Assassin Blade" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "a value with a listed word is profanity",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Shit Sword" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "a value with a listed two word phrase is profanity",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Sofa King Chair" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "Japao with a tilde over the a is one word because an accented letter does not split a word",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Bandeira do Jap\u00e3o" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Vagao with a tilde over the a is one word because an accented letter does not split a word",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Vag\u00e3o" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Nigeria with an accent over the e is one word because an accented letter does not split a word",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Nig\u00e9ria" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Colored Tube Lamp contains no listed phrase because red is the end of the word Colored",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Colored Tube Lamp" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Flapjack offers contains no listed phrase because jack is the end of the word Flapjack",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Flapjack offers" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "Blow meteors contains no listed phrase because me is the start of the word meteors",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Blow meteors" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "a listed two word phrase followed by a comma is profanity",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Old Sofa King, Chair" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "a listed Japanese word in ja_JP is profanity inside a longer text because Japanese has no spaces between words",
            files: LangFixture.resourcePack({ "languages.json": ["ja_JP"], "ja_JP.lang": "item.x.name=剣オナニー剣" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("ja_JP")],
        },
        {
            name: "Retard in en_US is profanity",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Retard Hat" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("en_US")],
        },
        {
            name: "retard in fr_FR is not profanity because retard is a normal French word",
            files: LangFixture.resourcePack({ "languages.json": ["fr_FR"], "fr_FR.lang": "item.x.name=Train en retard" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "shit in de_DE is profanity because English words are checked in every file",
            files: LangFixture.resourcePack({ "languages.json": ["de_DE"], "de_DE.lang": "item.x.name=Shit Schwert" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("de_DE")],
        },
        {
            name: "cazzo in en_US is not profanity because Italian words are checked only in Italian files",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.x.name=Cazzo Sword" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "cazzo in it_IT is profanity",
            files: LangFixture.resourcePack({ "languages.json": ["it_IT"], "it_IT.lang": "item.x.name=Spada cazzo" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("it_IT")],
        },
        {
            name: "SIK in tr_TR is the normal word with a dotless i under Turkish case rules",
            files: LangFixture.resourcePack({ "languages.json": ["tr_TR"], "tr_TR.lang": "item.x.name=SIK SORULAN SORULAR" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "sik in tr_TR is profanity",
            files: LangFixture.resourcePack({ "languages.json": ["tr_TR"], "tr_TR.lang": "item.x.name=sik kafa" }),
            expectedIds: ["LANG/701"],
            expectedPaths: [LangFixture.langPath("tr_TR")],
        },
        {
            name: "Stupid Zombie in en_US is not profanity because mild insults are within the E10+ rating",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "entity.x.name=Stupid Zombie" }),
            expectedIds: [],
            expectedPaths: [],
        },
        {
            name: "a key is not checked because only the value is shown to the player",
            files: LangFixture.resourcePack({ "languages.json": ["en_US"], "en_US.lang": "item.crap.name=Stick" }),
            expectedIds: [],
            expectedPaths: [],
        },
    ];

    static run(entry: ProfanityInTextReportsListedWordCase): Promise<FindingSummary> {
        return ModelFixture.summary(new ProfanityInText(), entry.files);
    }
}
