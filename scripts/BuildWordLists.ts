import type { ProfanityLanguageLists, ProfanityLevel, ProfanityLists, WordListFile } from "../src/Types/WordListTypes.js";
import { Buffer } from "node:buffer";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import LangLimits from "../src/Checks/Lang/LangLimits.js";
import WordListMatcher from "../src/Checks/Lang/WordListMatcher.js";
import ProfanityWords from "../src/Data/ProfanityWords.js";
import SensitiveTopicWords from "../src/Data/SensitiveTopicWords.js";

export default abstract class BuildWordLists {
    private static readonly EXPORT_OPTION = "--export";
    private static readonly IMPORT_OPTION = "--import";
    private static readonly CHECK_OPTION = "--check";
    private static readonly USAGE = "Usage: npm run words -- --export <file> | --import <file> | --check <vanilla data folder>";
    private static readonly CHUNK_LENGTH = 120;
    private static readonly LANG_EXTENSION = ".lang";
    private static readonly TEXTS_FOLDER = "texts";
    private static readonly COMMENT_PREFIX = "#";
    private static readonly VALUE_END = "\t";
    private static readonly LEVELS: readonly ProfanityLevel[] = ["profanity", "possible"];
    private static readonly DATA_FOLDER = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "Data");

    static async main(): Promise<void> {
        const [option, target] = process.argv.slice(2);

        if (target === undefined) {
            throw new Error(BuildWordLists.USAGE);
        }

        if (option === BuildWordLists.EXPORT_OPTION) {
            BuildWordLists.exportLists(target);
            return;
        }

        if (option === BuildWordLists.IMPORT_OPTION) {
            BuildWordLists.importLists(target);
            return;
        }

        if (option === BuildWordLists.CHECK_OPTION) {
            process.exitCode = BuildWordLists.check(target);
            return;
        }

        throw new Error(BuildWordLists.USAGE);
    }

    private static exportLists(file: string): void {
        const content: WordListFile = { lists: ProfanityWords.lists(), sensitive: SensitiveTopicWords.WORDS };

        fs.writeFileSync(file, JSON.stringify(content, null, 2) + "\n");
        process.stdout.write("Wrote " + Object.keys(content.lists).length + " languages and the sensitive topic words to " + file + "\n");
    }

    private static importLists(file: string): void {
        const content = JSON.parse(fs.readFileSync(file, "utf-8")) as WordListFile;
        const lists = BuildWordLists.cleanLists(content.lists);
        const sensitive = BuildWordLists.cleanWords(content.sensitive);

        fs.writeFileSync(path.join(BuildWordLists.DATA_FOLDER, "ProfanityWords.ts"), BuildWordLists.profanitySource(lists));
        fs.writeFileSync(path.join(BuildWordLists.DATA_FOLDER, "SensitiveTopicWords.ts"), BuildWordLists.sensitiveSource(sensitive));
        process.stdout.write("Wrote " + Object.keys(lists).length + " languages and " + sensitive.length + " sensitive topic words\n");
    }

    private static cleanLists(lists: ProfanityLists): ProfanityLists {
        const cleaned: Record<string, ProfanityLanguageLists> = {};

        for (const language of Object.keys(lists).sort()) {
            const entry = lists[language];

            cleaned[language] = {
                profanity: BuildWordLists.cleanWords(entry.profanity),
                possible: BuildWordLists.cleanWords(entry.possible),
                normal: BuildWordLists.cleanWords(entry.normal),
            };
        }

        return cleaned;
    }

    private static cleanWords(words: readonly string[] | undefined): string[] {
        if (!Array.isArray(words) || words.some((word) => typeof word !== "string")) {
            throw new Error("Every word list must be a list of strings");
        }

        const normalized = words.map((word) => word.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " "));

        return [...new Set(normalized.filter((word) => word !== ""))].sort();
    }

    private static profanitySource(lists: ProfanityLists): string {
        const encoded = Buffer.from(JSON.stringify(lists), "utf-8").toString("base64");
        const chunks: string[] = [];

        for (let start = 0; start < encoded.length; start += BuildWordLists.CHUNK_LENGTH) {
            chunks.push('        "' + encoded.slice(start, start + BuildWordLists.CHUNK_LENGTH) + '",');
        }

        return [
            'import type { ProfanityLevel, ProfanityLists } from "../Types/WordListTypes.js";',
            'import { Buffer } from "node:buffer";',
            "",
            "export default abstract class ProfanityWords {",
            '    static readonly ENGLISH = "en";',
            "    private static readonly ENCODED: readonly string[] = [",
            ...chunks,
            "    ];",
            "",
            "    static words(language: string, level: ProfanityLevel): string[] {",
            "        const lists = ProfanityWords.lists();",
            "        const own = lists[language]?.[level] ?? [];",
            "",
            "        if (language === ProfanityWords.ENGLISH) {",
            "            return [...own];",
            "        }",
            "",
            "        const normal = new Set(lists[language]?.normal ?? []);",
            "        const english = (lists[ProfanityWords.ENGLISH]?.[level] ?? []).filter((word) => !normal.has(word));",
            "",
            "        return [...own, ...english];",
            "    }",
            "",
            "    static lists(): ProfanityLists {",
            '        return JSON.parse(Buffer.from(ProfanityWords.ENCODED.join(""), "base64").toString("utf-8")) as ProfanityLists;',
            "    }",
            "}",
            "",
        ].join("\n");
    }

    private static sensitiveSource(words: readonly string[]): string {
        return [
            "export default abstract class SensitiveTopicWords {",
            "    static readonly WORDS: readonly string[] = [",
            ...words.map((word) => "        " + JSON.stringify(word) + ","),
            "    ];",
            "}",
            "",
        ].join("\n");
    }

    private static check(folder: string): number {
        let matches = 0;

        for (const file of BuildWordLists.langFiles(folder)) {
            const language = path.basename(file).split(LangLimits.LANGUAGE_SEPARATOR)[0].toLowerCase();
            const matchers = BuildWordLists.matchers(language);

            for (const line of fs.readFileSync(file, "utf-8").split(/\r?\n/)) {
                const separator = line.indexOf("=");

                if (separator < 1 || line.startsWith(BuildWordLists.COMMENT_PREFIX)) {
                    continue;
                }

                const value = line.slice(separator + 1).split(BuildWordLists.VALUE_END)[0];

                for (const [level, matcher] of matchers) {
                    const word = matcher.find(value);

                    if (word !== undefined) {
                        matches += 1;
                        process.stdout.write(level + " " + word + " in " + file + ": " + line + "\n");
                    }
                }
            }
        }

        process.stdout.write(matches + " matches\n");

        return matches === 0 ? 0 : 1;
    }

    private static matchers(language: string): Map<string, WordListMatcher> {
        const matchers = new Map<string, WordListMatcher>();

        for (const level of BuildWordLists.LEVELS) {
            matchers.set(level, new WordListMatcher(ProfanityWords.words(language, level), language));
        }

        if (language === ProfanityWords.ENGLISH) {
            matchers.set("sensitive", new WordListMatcher(SensitiveTopicWords.WORDS, language));
        }

        return matchers;
    }

    private static langFiles(folder: string): string[] {
        const files: string[] = [];

        for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
            const full = path.join(folder, entry.name);

            if (entry.isDirectory()) {
                files.push(...BuildWordLists.langFiles(full));
                continue;
            }

            if (entry.name.endsWith(BuildWordLists.LANG_EXTENSION) && path.basename(folder) === BuildWordLists.TEXTS_FOLDER) {
                files.push(full);
            }
        }

        return files;
    }
}

await BuildWordLists.main();
