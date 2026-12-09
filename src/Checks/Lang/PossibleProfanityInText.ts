import type { CheckDefinition } from "../../Types/CheckTypes.js";
import ProfanityWords from "../../Data/ProfanityWords.js";
import LangChecks from "./LangChecks.js";
import LangWordListCheck from "./LangWordListCheck.js";

export default class PossibleProfanityInText extends LangWordListCheck {
    readonly definition: CheckDefinition = {
        group: LangChecks.GROUP,
        number: LangChecks.POSSIBLE_PROFANITY_IN_TEXT,
        slug: "possible-profanity-in-text",
        severity: "warning",
        description: ".lang value contains a word that is often profanity",
    };

    protected wordsFor(language: string): readonly string[] {
        return ProfanityWords.words(language, "possible");
    }
}
