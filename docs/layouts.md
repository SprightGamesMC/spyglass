# Layouts

What Spyglass expects to find for each content type under each `--layout`.

- `standard` is any folder or packaged file. No folder name rules.
- `marketplace` is a submission zip with fixed folder names and art folders.

Packs are found by searching for `manifest.json` in both layouts. The marketplace layout finds the pack first, then reports a wrong name or place through the [MARKETPLACE](checks/marketplace.md) group.

Names in angle brackets vary. `<Acr>` is the content acronym: letters, digits, underscore, hyphen, at most 6 characters so `BP_<Acr>` and `RP_<Acr>` stay under 10 characters. `<Name>` is the content name in PascalCase with non alphanumeric characters removed. `<name>` is the same in lower case.

## Add-on

Standard. Two packs anywhere under the input, or a `.mcaddon` containing both.

```
<input>/
  <behavior pack>/
    manifest.json
    pack_icon.png
    entities/  items/  blocks/  scripts/  functions/  ...
  <resource pack>/
    manifest.json
    pack_icon.png
    textures/  models/  animations/  sounds/  texts/  ...
```

Marketplace.

```
<Name>.zip
  Content/
    behavior_packs/
      BP_<Acr>/
        manifest.json
        ...
    resource_packs/
      RP_<Acr>/
        manifest.json
        ...
  Marketing Art/
    <Name>_MarketingKeyArt.jpg
    <Name>_PartnerArt.jpg
    <Name>_MarketingScreenshot_0.jpg  to  _4.jpg or more
  Store Art/
    <name>_Thumbnail_0.jpg
    <name>_panorama_0.jpg
    <name>_packicon_0.jpg
    <name>_screenshot_0.jpg  to  _4.jpg
```

The [ADDON](checks/addon.md) group runs in every layout: creator folder layout, namespaced identifiers, size and file limits.

The [MARKETPLACE](checks/marketplace.md) group runs in the marketplace layout only. The behavior pack manifest must not declare `pack_scope` (MARKETPLACE/204). Both manifests must have `metadata.product_type` `addon` (MARKETPLACE/107). The resource pack manifest must declare `pack_scope` `world`.

## World

Standard. A world folder with `level.dat`, or a `.mctemplate` or `.mcworld`. Packs may be inside the world folder or beside it.

```
<input>/
  level.dat
  levelname.txt
  world_icon.jpeg
  world_behavior_packs.json
  world_resource_packs.json
  manifest.json                 template only
  db/
  behavior_packs/
    <pack>/
      manifest.json
  resource_packs/
    <pack>/
      manifest.json
```

Marketplace.

```
<Name>.zip
  Content/
    world_template/
      manifest.json
      level.dat
      world_icon.jpeg
      world_behavior_packs.json
      world_resource_packs.json
      db/
      behavior_packs/
        BP_<Acr>/
          manifest.json
      resource_packs/
        RP_<Acr>/
          manifest.json
    resource_packs/
      RP_<Acr>/                 standalone full conversion only, instead of the one above
    skin_pack/
      manifest.json
      skins.json
      ...                       optional
  Marketing Art/
    same as add-on
  Store Art/
    same as add-on
```

The resource pack is in exactly one of the two places. Inside `world_template` when the world needs it. Under `Content/resource_packs` when it is a full texture conversion that players can apply without a world template.

`world_behavior_packs.json` and `world_resource_packs.json` are arrays of `pack_id` and `version` pairs. Each must match the manifest header of the pack it points to.

## Skin pack

Standard. One pack, or a `.mcpack`.

```
<input>/
  manifest.json
  skins.json
  texts/
    languages.json
    en_US.lang
  <skin>.png
  <cape>.png
```

Marketplace.

```
<Name>.zip
  Content/
    skin_pack/
      manifest.json
      skins.json
      texts/
      *.png
  Marketing Art/
    <Name>_MarketingKeyArt.jpg
    <Name>_PartnerArt.jpg
  Store Art/
    <name>_Thumbnail_0.jpg
```

Skin packs need no screenshots, panorama, or pack icon in the art folders, and `MANIFEST/105` does not require `pack_icon.png` in the pack.

## Texture pack

Standard. One resource pack, or a `.mcpack`.

```
<input>/
  manifest.json
  pack_icon.png
  textures/
    blocks/  items/  entity/  ...
    terrain_texture.json
    item_texture.json
  ...
```

Marketplace.

```
<Name>.zip
  Content/
    resource_packs/
      RP_<Acr>/
        manifest.json
        ...
  Marketing Art/
    same as add-on
  Store Art/
    same as add-on
```

No behavior pack. A texture pack is expected to override at least 90 percent of vanilla block, item, and entity textures.

## Persona piece

Standard. One pack with one piece, or a `.mcpersona`. All files are directly in the root folder. `<id>` is the piece identifier: letters, digits, underscore, period, hyphen, not ending in a period.

```
<input>/
  manifest.json                 format_version 1, module type persona_piece
  <id>.meta.json                piece definition, piece_name equals <id>
  <id>.geometry.json            only when the piece has custom cubes, <id>.geo.json is also accepted
  <texture>.png or .tga         body, head, and geometry textures, lower case names
  <tintmap>.png or .tga         optional tint maps
  texts/
    languages.json
    en_US.lang                  persona.<id>.title
```

Exactly one meta file per pack. Every texture, tint map, and geometry listed in the meta must exist in the pack. The Marketplace form adds `contents.json` and `signatures.json` at the root.

Marketplace.

```
<id>.zip
  Content/
    persona/
      same files as standard
  Marketing Art/
    <id>_ApprovalSheet.png
    <id>_Walking.gif
    <id>_Running.gif
    <id>_Swimming.gif
    <id>_Crouching.gif
    <id>_SideLoad.mcpack
    <id>_BlockbenchProject.bbmodel
  Store Art/
    <id>_Thumbnail_0.png
```

The whole zip is produced by the persona export in Blockbench. Manual packaging is not allowed.

## Emote

Validated with the `persona` content type. `<id>` is lower case letters, digits, underscore, starts with `em_`, and contains a second underscore. Only these bones may be animated: `root`, `hip`, `body`, `head`, `rightArm`, `leftArm`, `rightLeg`, `leftLeg`, `rightItem`, `leftItem`.

Standard validates the Blockbench project file. The input is one `.bbmodel` file with `meta.model_format` `bedrock_emote`.

```
spyglass check persona --input <id>.bbmodel
```

Spyglass converts the project in memory to the files the emote export writes, and runs only the EMOTE group. It reads the first animation, as the export does. Findings have the `.bbmodel` file as their path. An exported emote pack under this layout is a usage error.

| Project value | Exported as |
|---|---|
| `model_identifier` | `piece_name`, with `em_` added when it is absent |
| `persona_emote_display_name` | `persona.offer.title` |
| `persona_emote_chat_message` | `persona.emote.chat_message` |
| `persona_emote_chat_easter_egg` | `persona.emote.easter_egg` |
| `animations[0]` animators of type `bone` | `bones` in the animation file |

The export removes `loop` and every bone outside the allowed set. The conversion keeps them, so EMOTE/204, EMOTE/205, and EMOTE/701 can report them in the project.

Marketplace validates the exported pack in the submission zip. The `.bbmodel` file in `Marketing Art` is checked only as an art file.

```
<id>.zip
  Content/
    persona/
      manifest.json             format_version 1, module type persona_piece
      <id>.meta.json            piece_type persona_emote, animation_sources
      <id>.animation.json       format_version 1.8.0, key animation.<id>
      texts/
        languages.json
        en_US.lang              persona.offer.title, persona.emote.chat_message, persona.emote.easter_egg
  Marketing Art/
    <id>.gif
    <id>_SideLoad.mcpack
    <id>_BlockbenchProject.bbmodel
  Store Art/
    <id>_thumbnail_0.png
```

Produced by the emote export in Blockbench. No approval sheet and one GIF, since emotes have no body size variants. The animation file name must be `<id>.animation.json`, not `<id>.json`.

## Companion

Validated with the `persona` content type and the marketplace layout. `<namespace>:<name>` is the identifier, with lower case letters, digits, and underscore only. Art names use `<name>`, without the namespace.

```
<name>.zip
  Content/
    persona/
      manifest.json                         format_version 1, module type persona_piece
      <name>.meta.json                      piece_name <namespace>:<name>, piece_type persona_coco
      models/entity/<name>.geo.json
      animations/<name>.animation.json
      animation_controllers/<name>.animation_controllers.json
      atomic_client_entities/<name>.ace.json
      render_controllers/<name>.render_controllers.json
      sounds/sound_definitions.json         optional, with the sound files
      particles/                            optional
      textures/
      texts/
        languages.json
        en_US.lang                          persona.offer.title
  Marketing Art/
    <name>_ApprovalSheet.png                1632 by 1772
    <name>_SideLoad.mcpack
    <name>_BlockbenchProject.bbmodel
    animations/
      <animation>.gif                       one per animation, at least default, idle, hide, and show
  Store Art/
    <name>_thumbnail_0.png
```

Produced by the companion export in Blockbench. PERSONA checks the meta file and identifier, and [COMPANION](checks/companion.md) checks the animations, geometry, and texture.

## Art

Checked by the [ART](checks/art.md) group under the marketplace layout.

| Folder | Role | Size | Format | DPI | Count |
|---|---|---|---|---|---|
| Store Art | Thumbnail | 800 by 450 | JPEG | 72 | 1 |
| Store Art | Screenshot | 800 by 450 | JPEG | 72 | exactly 5 |
| Store Art | Panorama | 1000 to 4000 by 450 | JPEG | 72 | 1 |
| Store Art | Pack icon | 256 by 256 | JPEG | 72 | 1 |
| Marketing Art | Key art | 1920 by 1080 | JPEG or PSD | 300 | 1 |
| Marketing Art | Screenshot | 1920 by 1080 | JPEG or PSD | 300 | 5 or more |
| Marketing Art | Partner art | 1920 by 1080 | JPEG or PSD | 300 | 1 |
| Marketing Art | Approval sheet | 5120 by 1600, 1632 by 1772 for a companion | PNG | | 1, persona piece and companion only |
| Marketing Art | Preview GIFs | | GIF | | 4 walk cycles for persona piece, 1 for emote, 1 per animation for companion |
| Store Art | Persona thumbnail | | PNG, transparent | | 1, rendered by Blockbench |

The Store Art prefix is the lower case form of the Marketing Art prefix. Marketing Art keeps its source extension, so `.psd` stays `.psd`.

## Game files

Each content type is also packaged as a file the game opens directly. Spyglass accepts all of these as `--input` under the `standard` layout.

| Content type | Extension | Root contents |
|---|---|---|
| addon | `.mcaddon` | `behavior_packs/BP_<Acr>`, `resource_packs/RP_<Acr>` |
| world | `.mctemplate` | world files at root, `behavior_packs/BP_<Acr>`, `resource_packs/RP_<Acr>` |
| world | `.mcworld` | an exported world, same root contents as `.mctemplate` |
| skin | `.mcpack` | skin pack files at root |
| texture | `.mcpack` | resource pack files at root |
| persona | `.mcpersona` | piece files at root. An emote is validated from its `.bbmodel` file or its submission zip, see [Emote](#emote) |
| any | `.zip` | the same root contents as the game file for that content type, or a Marketplace submission with `--layout marketplace` |
