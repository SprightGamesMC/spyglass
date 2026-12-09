# LANG

The `texts` folder of each pack: that `languages.json` exists, has the right structure, and matches the `.lang` files next to it, and that definitions the player sees by name have a key in `en_US.lang`. Unused keys are never reported, because keys can be used from UI files or built at runtime by scripts.

Runs for: addon, world, skin, texture, persona.

Only the `texts` folder at the pack root is read. A `texts` folder inside a subpack provides no language files and no keys.

## Summary

| ID | Slug | Severity | Description |
|---|---|---|---|
| LANG/101 | languages-json-missing | error | Pack has no texts/languages.json |
| LANG/102 | en-us-missing | error | languages.json does not list en_US |
| LANG/103 | lang-file-missing | error | languages.json entry has no matching .lang file |
| LANG/104 | definition-name-key-missing | warning | Entity, item, or block has no name key in en_US.lang |
| LANG/201 | languages-json-invalid | error | languages.json is not a list of language codes |
| LANG/202 | lang-line-invalid | error | .lang line is not a key and value separated by = |
| LANG/301 | lang-file-not-in-catalog | error | .lang file code is not in languages.json |
| LANG/601 | lang-key-duplicate | error | .lang file has the same key more than once |
| LANG/701 | profanity-in-text | error | .lang value contains a word from the profanity list |
| LANG/702 | possible-profanity-in-text | warning | .lang value contains a word that is often profanity |
| LANG/703 | sensitive-topic-in-text | warning | English .lang value contains a word for a sensitive topic |

## LANG/101 languages-json-missing

The pack has no `texts/languages.json`, so the game does not know which language files the pack provides.

Fix: add `texts/languages.json`, a JSON array of language codes such as `["en_US"]`.

## LANG/102 en-us-missing

`texts/languages.json` does not list `en_US`. Codes are matched case sensitive, so `en_us` does not count.

Fix: add `"en_US"` to the array and provide `texts/en_US.lang`.

## LANG/103 lang-file-missing

A code listed in `texts/languages.json` has no matching `.lang` file in the `texts` folder. The code is matched against the file name without the extension, case sensitive.

Fix: add the `.lang` file with the exact name of the code, or remove the code from `texts/languages.json`.

## LANG/104 definition-name-key-missing

Runs for: addon, world.

A behavior pack entity, item, or block has no display name key in the `texts/en_US.lang` of any pack of the input, so the game shows the key text to the player. The keys are:

- Entity: `entity.<identifier>.name`. When `description.is_spawnable` is `true`, also `item.spawn_egg.entity.<identifier>.name`.
- Item: `item.<identifier>.name` or `item.<identifier>`.
- Block: `tile.<identifier>.name`.

For an item or block with a `minecraft:display_name` component with a string `value`, that value is accepted as the key instead. Identifiers in the `minecraft:` namespace are skipped. Skipped when no pack has an `en_US.lang`, since LANG/101 and LANG/103 report that. Keys in other language files do not count. The file name must be exactly `en_US.lang`, so `en_us.lang` does not count.

Fix: add the key to `texts/en_US.lang` in the resource pack.

## LANG/201 languages-json-invalid

`texts/languages.json` is not a JSON array of strings. An object, a single string, or an array with non string values is reported.

Fix: rewrite the file as a plain array of language code strings.

## LANG/202 lang-line-invalid

A line in a `.lang` file is not a key and a value separated by `=`. Blank lines and lines that start with `##` are skipped. Reported cases: a line that starts with a single `#`, a line with no `=`, an empty key, an empty value, a key that contains a character other than a letter, digit, `.`, `_`, `:`, or `-`, and a `#` after the `=` that is not a comment. A comment after the value is a tab followed by `##`. A `#` that does not follow a tab, or a single `#` after a tab, is reported. The key is the text before the first `=`, so a space before the `=` is part of the key. The value is the text between the `=` and the first tab. One finding per line, with the line number.

Fix: write the line as `key=value` with a key made of the allowed characters, write a comment after the value as a tab followed by `##`, start a comment line with `##`, or delete the line.

## LANG/301 lang-file-not-in-catalog

A `.lang` file in the `texts` folder has a name that is not listed in `texts/languages.json`. The match is case sensitive.

Fix: add the code to `texts/languages.json`, or rename or remove the `.lang` file.

## LANG/601 lang-key-duplicate

A `.lang` file has the same key on more than one line. The game keeps one of them, so the other translation is lost. The key is the text before the first `=`, as in LANG/202, so `a=1` and `a =1` have different keys. One finding per repeated key.

Fix: remove or rename the repeated lines so each key appears once.

## LANG/701 profanity-in-text

The value of a `.lang` entry contains a word from the profanity list in `src/Data/ProfanityWords.ts`. The list contains about 7,400 entries in 31 languages, stored base64 encoded so the words are not readable in the source. Every entry has a language and a level. The levels follow the ESRB E10+ rating that Minecraft content must meet. This check reports entries at the profanity level: language above E10+, such as strong swear words, slurs, and sexual terms. Mild language, mild insults, and crude humor that E10+ allows, such as `damn`, `stupid`, and `poop`, are not in the list. See [Notes](#notes) for how words are matched.

Fix: reword the value. Use `--skip LANG/701` when a match is a real word in your content.

## LANG/702 possible-profanity-in-text

As LANG/701, for entries at the possible level: words that are above E10+ when used as profanity but also have a normal meaning, such as `ass`, `bloody`, and `tit`. A warning, because the normal meaning is common.

Fix: reword the value when the word is used as profanity.

## LANG/703 sensitive-topic-in-text

The value of a `.lang` entry in an English file contains a word for a topic that Marketplace content may not include: violence, blood, and gore, real guns and the military, drugs, alcohol, tobacco, gambling, sexual content, religion, real people and hate groups, real tragedies, and diseases. The list is in `src/Data/SensitiveTopicWords.ts`. English files are the `.lang` files whose name starts with `en_`. Only English files are checked, because every translation must match the English text. Words are matched as in LANG/701. A warning, because some uses are allowed, such as fantasy violence.

Fix: reword the value, or confirm the use is allowed by the content policy.

## Notes

How LANG/701, LANG/702, and LANG/703 match words:

- The language of a `.lang` file is the part of its name before the first underscore, so `fr_FR.lang` and `fr_CA.lang` are both French.
- A file is checked against the entries of its own language and the English entries, because English text is often left untranslated in other files. Entries of other languages are not used, so a word that is profanity in one language and normal in another is reported only in the first.
- Each language also has a list of normal words. An English entry in that list is skipped in files of that language, such as `retard`, which means delay in French.
- Matching ignores case. Turkish files use Turkish case rules, so `SIK` is the normal word `sık` and not the profanity entry.
- The value is split into words at every character that is not a letter, accent mark, or digit of any language. An entry made only of letters, accent marks, and digits is matched as a whole word, so a longer word that contains it is not reported. Any other entry, such as one with a space, is matched only where the characters before and after it are not letters, accent marks, or digits.
- An entry in Chinese, Japanese, Korean, or Thai script is matched anywhere inside the value, because those languages do not always separate words with spaces.
- Keys are not checked, only values. One finding per entry, for the first word found.
- The levels were set by hand against the E10+ rating, because the source ratings measure how likely a word is profanity, not how strong it is.
- The lists were tested against every `.lang` file of the vanilla game in all its languages. A word the vanilla text uses with a normal meaning was removed or added to the normal words. The remaining vanilla matches are in the text of the player report screen, which names the kinds of content it reports.
- To change the lists, export them with `npm run words -- --export <file>`, edit the file, import it with `npm run words -- --import <file>`, and run `npm run words -- --check <vanilla data folder>`. See [Contributing](../contributing.md#setup).
