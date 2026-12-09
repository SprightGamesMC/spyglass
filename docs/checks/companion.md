# COMPANION

A companion pack, meaning a persona pack whose meta `piece_type` is `persona_coco`: the animation file, the geometry, the client entity in `atomic_client_entities`, and its texture. Rules about the meta file and identifier are in [PERSONA](persona.md). The limits are the ones the companion export in Blockbench enforces before it writes a submission.

Runs for: persona. Only packs whose meta `piece_type` is `persona_coco`. See [Layouts](../layouts.md#companion).

## Summary

| ID | Slug | Severity | Description |
|---|---|---|---|
| COMPANION/101 | animation-missing | error | Companion has no default, idle, hide, or show animation |
| COMPANION/201 | texture-density-invalid | error | Companion texture is not twice the geometry texture_width, which is 32 pixels per block |
| COMPANION/202 | uv-stretched | error | Companion cube face UV is more than 1.8 times larger or smaller than the face |
| COMPANION/301 | texture-not-found | error | Companion client entity default texture is not an image in the pack |
| COMPANION/401 | bone-count-over-limit | error | Companion geometry has more than 40 bones |
| COMPANION/402 | animation-count-over-limit | error | Companion has more than 15 animations |
| COMPANION/403 | animation-too-long | error | Companion animation is longer than 10 seconds, or hide or show is longer than 0.5 seconds |
| COMPANION/404 | keyframe-count-over-limit | error | Companion animation has more than 1024 keyframes |
| COMPANION/405 | texture-size-over-limit | error | Companion texture is wider or taller than 256 pixels |

## COMPANION/101 animation-missing

The animation files have no `default`, `idle`, `hide`, or `show` animation. The name of an animation is its key without the `animation.<namespace>_<name>.` prefix. One finding per missing animation.

Fix: add the missing animation in Blockbench and export again.

## COMPANION/201 texture-density-invalid

The width of the default texture is not twice the `texture_width` of the geometry. Companions are authored at 32 pixels per block, which is two texture pixels for each geometry UV unit.

Fix: author the texture at 32 pixels per block. Halve the UV size of the project, or double the texture resolution.

## COMPANION/202 uv-stretched

A cube face with per face UV has a `uv_size` more than 1.8 times larger or smaller than the face along one axis. Faces thinner than 0.01 and cubes with box UV are not checked. One finding per face.

Fix: change the UV of the face so it matches the face size.

## COMPANION/301 texture-not-found

The `textures.default` value of the client entity in `atomic_client_entities` is missing, or no `.png` or `.tga` file in the pack has that path.

Fix: export the companion again, or add the texture at the path the client entity names.

## COMPANION/401 bone-count-over-limit

The geometry has more than 40 bones.

Fix: merge or remove bones until there are 40 or fewer.

## COMPANION/402 animation-count-over-limit

The animation files have more than 15 animations in total.

Fix: remove animations until there are 15 or fewer.

## COMPANION/403 animation-too-long

An animation is longer than 10 seconds, or the `hide` or `show` animation is longer than 0.5 seconds. The length is the larger of `animation_length` and the last bone keyframe time.

Fix: shorten the animation.

## COMPANION/404 keyframe-count-over-limit

An animation has more than 1024 keyframes. Each key of a bone channel object is one keyframe, a channel with a single value is one keyframe, and each key of `sound_effects`, `particle_effects`, and `timeline` is one keyframe.

Fix: remove keyframes from the animation.

## COMPANION/405 texture-size-over-limit

The default texture is wider or taller than 256 pixels.

Fix: reduce the texture to 256 by 256 pixels or smaller.

## Notes

Not checked: the 6 by 6 by 6 main body zone and the 8 by 8 by 8 zone for small parts, because the guideline gives them as approximate. Light emission, Molang use, animated textures, and the animation controllers are also not checked.
