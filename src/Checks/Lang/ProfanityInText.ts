import type { CheckDefinition } from "../../Types/CheckTypes.js";
import ProfanityWords from "../../Data/ProfanityWords.js";
import LangChecks from "./LangChecks.js";
import LangWordListCheck from "./LangWordListCheck.js";

export default class ProfanityInText extends LangWordListCheck {
    readonly definition: CheckDefinition = {
        group: LangChecks.GROUP,
        number: LangChecks.PROFANITY_IN_TEXT,
        slug: "profanity-in-text",
        severity: "error",
        description: ".lang value contains a word from the profanity list",
    };

    protected wordsFor(language: string): readonly string[] {
        return ProfanityWords.words(language, "profanity");
    }
}
