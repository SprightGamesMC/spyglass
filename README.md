# Spyglass

[![npm](https://img.shields.io/npm/v/@sprightgames/spyglass)](https://www.npmjs.com/package/@sprightgames/spyglass)
[![Node](https://img.shields.io/node/v/@sprightgames/spyglass)](https://nodejs.org)
[![License](https://img.shields.io/npm/l/@sprightgames/spyglass)](https://github.com/SprightGamesMC/spyglass/blob/main/LICENSE)

A command line validator for Minecraft Bedrock content. Spyglass reads add-ons, world templates, skin packs, texture packs, persona pieces, and emotes, and reports each problem with a stable check ID.

```
$ spyglass check addon --input ./MyAddon
error MANIFEST/601 uuid-duplicate [RP_MyPack/manifest.json header.uuid]: uuid 1234... is used more than once in header, modules, or dependencies
```

## Installation

Requires Node 22 or later.

```
npm install --global @sprightgames/spyglass
```

## Usage

```
spyglass check <content type> --input <path> [options]
```

| Content type | Validates |
|---|---|
| `addon` | Behavior packs and resource packs |
| `world` | World templates and worlds |
| `skin` | Skin packs |
| `texture` | Texture packs |
| `persona` | Persona pieces and emotes |

`--input` accepts a folder or a `.mcaddon`, `.mctemplate`, `.mcworld`, `.mcpack`, `.mcpersona`, or `.zip` file.

```
spyglass check world --input ./MyWorld.mctemplate
spyglass check skin --input ./MySkins.zip --layout marketplace --fail-on warning
spyglass --list-rules
```

## Configuration

Settings can be stored in `spyglass.config.json` in the current folder. Command line options take priority.

```json
{
    "$schema": "https://unpkg.com/@sprightgames/spyglass@0.6.0/schema/spyglass.config.schema.json",
    "contentType": "addon",
    "input": "build/validate",
    "failOn": "warning"
}
```

With this file, `spyglass check` runs with no arguments.

## Exit codes

| Code | Meaning |
|---|---|
| `0` | No finding at or above `--fail-on` |
| `1` | At least one finding at or above `--fail-on` |
| `2` | Usage error |
| `3` | Tool error |

## Documentation

| Page | Contents |
|---|---|
| [Getting started](https://github.com/SprightGamesMC/spyglass/blob/main/docs/getting-started.md) | First run, reading the report, CI setup |
| [Command line](https://github.com/SprightGamesMC/spyglass/blob/main/docs/cli.md) | Options, config file, output formats |
| [Checks](https://github.com/SprightGamesMC/spyglass/blob/main/docs/checks/README.md) | Every check, with the cause and the fix |
| [Layouts](https://github.com/SprightGamesMC/spyglass/blob/main/docs/layouts.md) | Folder structure for each content type |
| [Contributing](https://github.com/SprightGamesMC/spyglass/blob/main/docs/contributing.md) | Architecture and adding a check |

## License

[MIT](https://github.com/SprightGamesMC/spyglass/blob/main/LICENSE)
