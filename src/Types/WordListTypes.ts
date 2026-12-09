export type ProfanityLevel = "profanity" | "possible";

export interface ProfanityLanguageLists {
    readonly profanity: readonly string[];
    readonly possible: readonly string[];
    readonly normal: readonly string[];
}

export type ProfanityLists = Readonly<Record<string, ProfanityLanguageLists>>;

export interface WordListFile {
    readonly lists: ProfanityLists;
    readonly sensitive: readonly string[];
}
