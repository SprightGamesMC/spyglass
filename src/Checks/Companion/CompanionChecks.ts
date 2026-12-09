import type Check from "../Check.js";
import type { CheckGroup } from "../../Types/CheckTypes.js";
import AnimationCountOverLimit from "./AnimationCountOverLimit.js";
import AnimationMissing from "./AnimationMissing.js";
import AnimationTooLong from "./AnimationTooLong.js";
import BoneCountOverLimit from "./BoneCountOverLimit.js";
import KeyframeCountOverLimit from "./KeyframeCountOverLimit.js";
import TextureDensityInvalid from "./TextureDensityInvalid.js";
import TextureNotFound from "./TextureNotFound.js";
import TextureSizeOverLimit from "./TextureSizeOverLimit.js";
import UvStretched from "./UvStretched.js";

export default abstract class CompanionChecks {
    static readonly GROUP: CheckGroup = "COMPANION";
    static readonly ANIMATION_MISSING = 101;
    static readonly TEXTURE_DENSITY_INVALID = 201;
    static readonly UV_STRETCHED = 202;
    static readonly TEXTURE_NOT_FOUND = 301;
    static readonly BONE_COUNT_OVER_LIMIT = 401;
    static readonly ANIMATION_COUNT_OVER_LIMIT = 402;
    static readonly ANIMATION_TOO_LONG = 403;
    static readonly KEYFRAME_COUNT_OVER_LIMIT = 404;
    static readonly TEXTURE_SIZE_OVER_LIMIT = 405;

    static create(): Check[] {
        return [
            new AnimationMissing(),
            new TextureDensityInvalid(),
            new UvStretched(),
            new TextureNotFound(),
            new BoneCountOverLimit(),
            new AnimationCountOverLimit(),
            new AnimationTooLong(),
            new KeyframeCountOverLimit(),
            new TextureSizeOverLimit(),
        ];
    }
}
