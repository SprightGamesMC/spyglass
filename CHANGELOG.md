# Changelog

All notable changes to Spyglass. Format follows Keep a Changelog. Versions follow Semantic Versioning as described in [Contributing](docs/contributing.md#versioning-and-releases).

## [0.7.1]

### Fixed

- PACK/301 reports an unused texture that has a texture set, together with the texture set and its layer images. Before, every image that a texture set names counted as used, even when nothing used the texture set.
- PACK/301 reports a MER, MERS, normal, or heightmap image that no texture set names. Before, every texture whose name ends in `_mer`, `_mers`, `_normal`, or `_heightmap` was skipped.

## [0.7.0]

### Changed

- SKIN/401 allows at most 20 skins, down from 80, as the skin pack policy requires since 2026-12-15. A pack that was live with more than 20 skins before that date may keep its count, but this check still reports it.
- SKIN/402 reports any skin with `type` set to `free`. Before, it allowed up to 2. Skin packs may not contain free skins since 2026-12-15.

## [0.6.1]

### Fixed

- DEFINITION/501 reports every `format_version` lower than the expected version. In 0.6.0 it allowed any version down to the previous minor with patch 0, so with `1.26.70` current every version from `1.21.0` passed, including `1.26.60`. MANIFEST/502 and WORLD/501 are not changed.

## [0.6.0]

### Added

- CHUNK/202 database-file-unreadable. A `.ldb` or `.log` file in the world `db` folder that cannot be parsed is reported with the parse error. Before, the file was skipped with no finding.
- CHUNK/203 chunk-record-unreadable. A block entity record or actor record in the world `db` folder whose NBT cannot be parsed is reported with the record and the parse error. Before, the record was skipped with no finding.
- ADDON/706 mod-term-in-text. A warning when an English `.lang` value of an add-on uses the word mod, modded, or modification.
- ADDON/707 add-on-term-misspelled. An error when an English `.lang` value of an add-on writes Add-On in another form, such as addon or Add-on.
- LANG/702 possible-profanity-in-text. A warning for a word that is often profanity but also has a normal meaning, such as `ass` or `tit`.
- LANG/703 sensitive-topic-in-text. A warning for an English word for a topic the content policy restricts, such as violence, blood, guns, drugs, alcohol, gambling, religion, or real people.
- Companion support. A persona pack with `piece_type` `persona_coco` is a companion. PERSONA/204 accepts the type. PERSONA/205 requires a `namespace:name` identifier, PERSONA/203 compares the name without the namespace to the meta file name, and PERSONA/103 requires `persona.offer.title`. The texture, geometry, and zone checks of PERSONA do not run on companions. PACK/202 accepts the companion folders `atomic_client_entities`, `animation_controllers`, `render_controllers`, `sounds`, and `particles` in a persona pack. ART/105, ART/109, ART/201, ART/202, and ART/213 check the companion art names, the GIFs in `Marketing Art/animations/`, and the 1632 by 1772 approval sheet. Before, a valid companion submission failed with 28 errors.
- COMPANION group with the limits the companion export enforces: COMPANION/101 animation-missing, COMPANION/201 texture-density-invalid, COMPANION/202 uv-stretched, COMPANION/301 texture-not-found, COMPANION/401 bone-count-over-limit, COMPANION/402 animation-count-over-limit, COMPANION/403 animation-too-long, COMPANION/404 keyframe-count-over-limit, and COMPANION/405 texture-size-over-limit. Runs for the persona content type on packs whose `piece_type` is `persona_coco`.
- PERSONA/702 piece-name-type-suffix-missing. An error when the `piece_name` of a top, bottom, back, outerwear, hand, feet, face accessory, head, arms, or legs piece does not end with `_` and its `piece_type`, such as `spright_hat_persona_head`.
- MARKETPLACE/401 pack-folder-name-too-long. An error when a behavior pack or resource pack folder name has 10 or more characters.
- `npm run words` script to export, import, and test the LANG/701 to 703 word lists against the vanilla `.lang` files.
- NOTICE file with the licenses of the word list sources, included in the npm package.

### Changed

- TEXTUREPACK/401 requires 90 percent vanilla texture coverage, down from 95, as the texture pack policy requires.
- WORLD/702 requires 90 percent vanilla texture coverage for the global resource pack of a mashup, up from 60, because the policy applies the texture pack rule to a texture pack in a mashup. A mashup with 60 to 89 percent coverage now fails.
- LANG/701 uses a new profanity list of about 6,800 entries in 31 languages, up from 767. The levels follow the ESRB E10+ rating, so mild language, mild insults, and crude humor such as `damn`, `stupid`, and `poop` are not reported. Each entry has a language. A `.lang` file is checked against the entries of its own language and the English entries, skipping English entries that are normal words in that language. Before, every entry was checked in every file, so `retard` was reported in French, where it means delay. Turkish files use Turkish case rules. Words that are often profanity moved to LANG/702, and sensitive topic words moved to LANG/703.
- Vanilla data built from samples tag `v1.26.70.3`. TEXTUREPACK/301 reports 39 more vanilla textures, from the new calcite, packed ice, snow brick, icicle, ice crystal, brittle ice, jukebox, and frostbite textures.
- DEFINITION/501 and DEFINITION/502 compare spawn rule files against `1.26.70`, the highest spawn rule `format_version` in the vanilla data. It was `1.17.0`.
- Reviewed format version constants, schemas, commands, script modules, and Marketplace limits against `v1.26.70.3`. No constant changed.
- WORLD/501, DEFINITION/501, and MANIFEST/502 use one rule: a version is older when it is lower than the previous release with patch 0. A lower patch of the current release is no longer reported.
- PACK/303 no longer reports item references, so recipes can use vanilla items such as `minecraft:stick`.
- PACK/303 no longer reports the enchantment glint textures `textures/misc/enchanted_item_glint` and `textures/misc/enchanted_actor_glint`, the render controllers `controller.render.default` and `controller.render.item_default`, or the particle texture `textures/particle/particles`. A pack uses these to get a standard game effect that it cannot provide itself.
- BLOCK/601 and ADDON/705 report a `blocks.json` key without a namespace that names a vanilla block, even when a behavior pack defines a block with the same name under its own namespace.
- PERSONA/105 no longer counts a `geometry_sources` entry without `body_size` as covering every body size. Only a missing `arm_size` or `side` covers every value.
- EMOTE/601 counts every key in `animations`, not only keys whose value is an object.
- TEXTUREPACK/301, TEXTUREPACK/401, and WORLD/702 count the vanilla color textures `textures/blocks/rail_normal`, `sandstone_normal`, `red_sandstone_normal`, `piston_top_normal`, `textures/items/minecart_normal`, `book_normal`, and `textures/entity/chest/double_normal`, because each has its own texture set. TEXTUREPACK/301 reports 7 more vanilla textures.
- The npm lookup for SCRIPT/501 is one request per module. When one request fails, the other modules are still checked.
- The PERSONA/210 doc states that textures with `animated` set to true are not checked. PERSONA/211 checks them. The TEXTURE/404 and TEXTURE/405 docs describe the block atlas and the item atlas as summed and rounded separately, which is what the code does. The PACK/302 and PACK/303 docs list every link kind they report. The MANIFEST/209 doc states that the old `javascript` module type is reported.

### Removed

- Vanilla texture coverage exemptions that could never match because they are outside `textures/blocks`, `textures/entity`, and `textures/items`: `colormap`, `particle`, `misc`, `persona_thumbnails`, `ui`, `gui`, `trims`, `map`, `models`, and `forcefield_atlas`. Also the redundant `entity/horse/armor`. Coverage results do not change.

### Fixed

- The world database reader applies the version of each key with the highest sequence number. Before, the oldest version in a table was kept, and a delete followed by an older version brought the key back.
- An NBT array with a negative length no longer makes the reader run without end. Int and long arrays longer than the remaining data are rejected before memory is allocated. An NBT tag named `__proto__` is read as a normal key.
- A malformed block entity in a chunk no longer drops the command blocks read before it in that chunk.
- Reading a world `.log` file joins the parts of a record split across blocks once, so large log files no longer slow down the run.
- Emote checks no longer run without end on a keyframe key such as `"-Infinity"`, and no longer create billions of samples for a key such as `"-1e8"`. Keys that are not finite numbers are not keyframes, and sampling starts at time 0.
- SCRIPT/501 compares only the version number before the first `-`, so a dependency on the current beta is no longer reported.
- LANG/701 no longer splits a word at an accented letter, so a word such as Japao written with an accented a is not reported as `jap`. A phrase that contains a Latin letter is matched only as whole words, so `Colored Tube` does not match `red tube`. Entries with no Latin letters are still matched anywhere in the value.
- MANIFEST/301 finds the header uuid of a pack whose manifest MANIFEST/201 reports, so a dependency on that pack is no longer reported.
- TEXTURE/304 compares a subpack texture with texture sets by its path inside the subpack, so a texture set in the base pack counts for the same texture in a subpack.
- A folder, file, manifest key, or setting type named like a built in object property, such as `constructor`, no longer ends the run with exit code 3 or changes classification. MANIFEST/201 reports a top level `constructor` key.
- ADDON/207 checks particle identifiers under the `particle_effect` root key.
- A texture named with `_normal`, `_mer`, `_mers`, or `_heightmap` is not a companion when a texture set in the pack lists it as `color` or vanilla has a texture set at its path. This changes TEXTURE/301, TEXTURE/304, and TEXTURE/601.
- A folder input lists files at any depth. Files under more than 15 folders were left out, so FILE/402 did not report them, and the same content in an archive gave a different result.
- LANG/104 reads only `texts/en_US.lang` at the pack root, not a `texts` folder inside a subpack. SKIN/102 no longer accepts `en_us.lang` in another case.
- PERSONA/103, EMOTE/102, EMOTE/103, and EMOTE/104 no longer report a missing `texts/en_US.lang` when the file exists but cannot be read. FILE/207 reports it. TEXTURE/305 no longer reports a layer file that exists but cannot be read as an image.
- An archive entry that inflates to more than its declared uncompressed size is not read and is reported by FILE/207.
- ART/109 and ART/202 read an emote GIF whose id ends with `_running`, `_walking`, `_swimming`, or `_crouching` as the emote preview, not as a walk cycle GIF.
- LANG/601 and the checks that read `.lang` keys keep a space before `=` as part of the key, as LANG/202 describes.
- TEXTURE/301 checks a pack whose `texture_list.json` is an empty list.
- The cross reference index reads only the file kinds it collects links from.
- The MARKETPLACE/209 message names the input root when the packs are directly in it. Before, the folder name was empty.
- PACK/302 reads a recipe item id without a namespace, such as `stick`, as `minecraft:stick`, as the game does. Before, it was reported as not defined.

## [0.5.0]

### Added

- EMOTE/105 edge-keyframe-missing, EMOTE/211 limited-channel-value-not-numeric, EMOTE/212 channel-value-not-numeric, EMOTE/213 chat-highlight-invalid, EMOTE/214 keyframe-not-on-frame, EMOTE/215 animation-length-not-on-frame, EMOTE/404 root-landing-offset, and EMOTE/702 scaled-child-of-scaled-parent.

### Changed

- EMOTE/701 severity is now error. This is a breaking change.
- The standard layout validates an emote from its `.bbmodel` file, with the EMOTE group only. The marketplace layout validates the exported pack. An exported emote pack under the standard layout is now a usage error. This is a breaking change.
- EMOTE/402 and EMOTE/403 also test values sampled at every 1/24 second between keyframes, with linear and catmullrom interpolation. EMOTE/402 reports the first failing time for each segment.
- EMOTE/207 and EMOTE/208 test position on every bone, not only on root.
- EMOTE/401 uses the larger of `animation_length` and the last keyframe time.
- EMOTE/206 ignores case.
- Emote checks read a numeric string such as `"1.5"` as a number.

## [0.4.0]

### Changed

- Vanilla data built from samples tag `v1.26.60.5`. The new vanilla textures are all under `textures/ui`, so TEXTUREPACK counts do not change.
- MANIFEST/201 accepts the optional multiselect setting field `selection_text` and reports it when it is not a string.
- ADDON/703 treats `editor-allowlist` as world impacting.
- Reviewed format version constants, schemas, script modules, and Marketplace limits against `v1.26.60.5`. No constant changed.

### Fixed

- A behavior pack `sounds/sound_definitions.json` contains server sound definitions, not the resource pack catalog. SOUND/201 and ADDON/210 no longer report it.
- SCRIPT/201 and CHUNK/201 no longer report the built in `packstack` and `editor-allowlist` commands as unknown.

## [0.3.0]

### Added

- Config key `ignore`. Each entry removes the findings of the selected checks that match an optional `path` and `pack` pattern and an optional `field`, with a required `reason`. The checks still run. Ignored findings do not count for `--fail-on`.
- JSON report field `ignored` with each ignored finding and its reason. `schema_version` stays 1.
- The summary line ends with the ignored count when a finding was ignored.
- A notice on stderr for an ignore entry that matched no finding in a check that ran.
- `check` command. `spyglass check addon` validates an add-on.
- Config keys `contentType`, `input`, `layout`, `output`, `format`, `verbosity`, and `noColor`. `input` and `output` are relative to the config file. Each setting comes from the command line, then the config, then the default, so `spyglass check` can take every setting from `spyglass.config.json`.
- JSON schema for the config file at `schema/spyglass.config.schema.json` in the package. The config accepts a `$schema` key that points to it.

### Changed

- The content type follows the `check` command. `spyglass addon` is a usage error that names `spyglass check addon`.
- `spyglass` with no command prints the help and exits `0`.
- `--list-rules` with a content type is `spyglass check <content type> --list-rules`.
- An unknown key in the config file is a usage error. Before, it was ignored.
- TEXTURE/304 checks every texture that supports a texture set, not only textures under `textures/blocks` and `textures/entity`. A texture is checked when it replaces a vanilla texture that has a texture set, is in a vanilla folder with texture sets, or is referred to by a texture file, client entity, attachable, or particle. Up to two add-on folders under `textures` are skipped when finding the folder. Textures in `colormap`, `environment`, `gui`, `map`, `misc`, `persona_thumbnails`, and `ui` are not checked.

## [0.2.1]

### Removed

- SKIN/208 skin-name-invalid. It reported a skin `localization_name` with a digit or underscore, a rule with no source. The ID is retired.

## [0.2.0]

### Changed

- Vanilla data built from samples tag `v1.26.50.4`. New vanilla textures raise TEXTUREPACK/301 counts for texture packs that do not override them.
- MANIFEST/104, MANIFEST/201, MANIFEST/215, MANIFEST/217, MANIFEST/401, and MANIFEST/606 accept and check the `multiselect` setting type with its `defaults` list.
- DEFINITION/201 accepts `minecraft:multipart_block_column_feature`.
- SOUND/201 accepts `allow_concurrent_streaming` in a sound definition.
- SCRIPT/201, CHUNK/201, and ADDON/703 know the `serveridentity` command. ADDON/703 treats it as world impacting.
- SCRIPT/501 fetches the beta version of `@minecraft/server-graphics`.
- DEFINITION/101, DEFINITION/501, and DEFINITION/502 check jigsaw structure, template pool, structure set, and processor list files under `worldgen`. The lowest version is `1.21.20`, the highest is the current release.
- Reviewed format version constants, schemas, and Marketplace limits against `v1.26.50.4`. No constant changed.

## [0.1.1]

### Fixed

- LANG/202 reports a key that contains a character other than a letter, digit, `.`, `_`, `:`, or `-`.
- LANG/202 reports a `#` after the value that is not a comment written as a tab followed by `##`.

## [0.1.0]

### Added

- First release. Checks for add-ons, world templates, skin packs, texture packs, persona pieces, and emotes.
- JSON report `schema_version` 1.
- Vanilla data built from samples tag `v1.26.40.05`.
