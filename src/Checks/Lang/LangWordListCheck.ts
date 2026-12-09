import type { CheckContext, Finding } from "../../Types/CheckTypes.js";
import type { ContentItem } from "../../Types/ModelTypes.js";
import LanguageCatalogReader from "../../Loaders/LanguageCatalogReader.js";
import PathUtilities from "../../Storage/PathUtilities.js";
import Check from "../Check.js";
import LangLimits from "./LangLimits.js";
import WordListMatcher from "./WordListMatcher.js";

export default abstract class LangWordListCheck extends Check {
    private static languageOf(item: ContentItem): string {
        return PathUtilities.fileName(item.path).split(LangLimits.LANGUAGE_SEPARATOR)[0].toLowerCase();
    }

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];
        const matchers = new Map<string, WordListMatcher>();

        for (const pack of context.model.packs) {
            const catalog = await LanguageCatalogReader.read(context, pack);

            for (const item of catalog.langFiles) {
                const language = LangWordListCheck.languageOf(item);
                const matcher = matchers.get(language) ?? new WordListMatcher(this.wordsFor(language), language);
                const entries = await context.loaders.text.readLangEntries(item.path);

                matchers.set(language, matcher);

                for (const [key, value] of entries ?? []) {
                    const word = matcher.find(value);

                    if (word === undefined) {
                        continue;
                    }

                    findings.push(this.finding("Value of " + key + " contains " + word, item.path, pack.root, { field: key }));
                }
            }
        }

        return findings;
    }

    protected abstract wordsFor(language: string): readonly string[];
}
