import type { CheckDefinition } from "../../Types/CheckTypes.js";
import ProfanityWords from "../../Data/ProfanityWords.js";
import SensitiveTopicWords from "../../Data/SensitiveTopicWords.js";
import LangChecks from "./LangChecks.js";
import LangWordListCheck from "./LangWordListCheck.js";

export default class SensitiveTopicInText extends LangWordListCheck {
    readonly definition: CheckDefinition = {
        group: LangChecks.GROUP,
        number: LangChecks.SENSITIVE_TOPIC_IN_TEXT,
        slug: "sensitive-topic-in-text",
        severity: "warning",
        description: "English .lang value contains a word for a sensitive topic",
    };

    protected wordsFor(language: string): readonly string[] {
        if (language !== ProfanityWords.ENGLISH) {
            return [];
        }

        return SensitiveTopicWords.WORDS;
    }
}
