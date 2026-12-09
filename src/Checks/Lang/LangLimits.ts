import LanguageCatalogReader from "../../Loaders/LanguageCatalogReader.js";

export default abstract class LangLimits {
    static readonly PRIMARY_LANGUAGE = LanguageCatalogReader.PRIMARY_LANGUAGE;
    static readonly CATALOG_PATH = LanguageCatalogReader.TEXTS_FOLDER + "/" + LanguageCatalogReader.LANGUAGES_FILE;
    static readonly PRIMARY_LANG_FILE = LanguageCatalogReader.PRIMARY_LANG_FILE;
    static readonly COMMENT_CHARACTER = "#";
    static readonly COMMENT_MARKER = "##";
    static readonly VALUE_COMMENT_SEPARATOR = "\t";
    static readonly KEY_VALUE_SEPARATOR = "=";
    static readonly KEY_PATTERN = /^[A-Za-z0-9._:-]+$/;
    static readonly KEY_DISALLOWED_CHARACTER = /[^A-Za-z0-9._:-]/;
    static readonly KEY_ALLOWED_CHARACTERS = "letters, digits, ., _, :, or -";
    static readonly TOKEN_SEPARATOR = /[^\p{L}\p{M}\p{N}]+/u;
    static readonly WORD_CHARACTERS = /^[\p{L}\p{M}\p{N}]+$/u;
    static readonly NO_SPACE_SCRIPT = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Hangul}]/u;
    static readonly LOCALE_CASE_LANGUAGES: readonly string[] = ["tr"];
    static readonly LANGUAGE_SEPARATOR = "_";
    static readonly WORD_START = "(?<![\\p{L}\\p{M}\\p{N}])";
    static readonly WORD_END = "(?![\\p{L}\\p{M}\\p{N}])";
    static readonly REGEX_SYNTAX_CHARACTER = /[.*+?^${}()|[\]\\/]/g;
    static readonly ENTITY_KEY_PREFIX = "entity.";
    static readonly SPAWN_EGG_KEY_PREFIX = "item.spawn_egg.entity.";
    static readonly ITEM_KEY_PREFIX = "item.";
    static readonly BLOCK_KEY_PREFIX = "tile.";
    static readonly NAME_KEY_SUFFIX = ".name";
    static readonly DISPLAY_NAME_COMPONENT = "minecraft:display_name";
}
