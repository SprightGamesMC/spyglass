import type { CheckContext, Finding } from "../../Types/CheckTypes.js";
import type { ContentItem } from "../../Types/ModelTypes.js";
import LanguageCatalogReader from "../../Loaders/LanguageCatalogReader.js";
import PathUtilities from "../../Storage/PathUtilities.js";
import Check from "../Check.js";
import AddonLimits from "./AddonLimits.js";

export default abstract class AddonEnglishTextCheck extends Check {
    private static isEnglish(item: ContentItem): boolean {
        return PathUtilities.fileName(item.path).startsWith(AddonLimits.ENGLISH_LANG_PREFIX);
    }

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const pack of context.model.packs) {
            const catalog = await LanguageCatalogReader.read(context, pack);

            for (const item of catalog.langFiles.filter((candidate) => AddonEnglishTextCheck.isEnglish(candidate))) {
                const entries = await context.loaders.text.readLangEntries(item.path);

                for (const [key, value] of entries ?? []) {
                    const word = this.match(value);

                    if (word === undefined) {
                        continue;
                    }

                    findings.push(this.finding(this.message(key, word), item.path, pack.root, { field: key }));
                }
            }
        }

        return findings;
    }

    protected abstract match(value: string): string | undefined;

    protected abstract message(key: string, word: string): string;
}
