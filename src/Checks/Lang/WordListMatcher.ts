import LangLimits from "./LangLimits.js";

export default class WordListMatcher {
    private readonly language: string;
    private readonly words = new Set<string>();
    private readonly fragments: string[] = [];
    private readonly phrases = new Map<string, RegExp>();

    constructor(entries: readonly string[], language: string) {
        this.language = language;

        for (const entry of entries) {
            if (LangLimits.NO_SPACE_SCRIPT.test(entry)) {
                this.fragments.push(entry);
                continue;
            }

            if (LangLimits.WORD_CHARACTERS.test(entry)) {
                this.words.add(entry);
                continue;
            }

            const escaped = entry.replace(LangLimits.REGEX_SYNTAX_CHARACTER, "\\$&");
            this.phrases.set(entry, new RegExp(LangLimits.WORD_START + escaped + LangLimits.WORD_END, "u"));
        }
    }

    find(value: string): string | undefined {
        const lower = this.lowerCase(value.normalize("NFC"));
        const word = lower.split(LangLimits.TOKEN_SEPARATOR).find((token) => this.words.has(token));

        if (word !== undefined) {
            return word;
        }

        const fragment = this.fragments.find((entry) => lower.includes(entry));

        if (fragment !== undefined) {
            return fragment;
        }

        return [...this.phrases].find(([, pattern]) => pattern.test(lower))?.[0];
    }

    private lowerCase(value: string): string {
        if (LangLimits.LOCALE_CASE_LANGUAGES.includes(this.language)) {
            return value.toLocaleLowerCase(this.language);
        }

        return value.toLowerCase();
    }
}
