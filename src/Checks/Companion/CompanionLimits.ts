export default abstract class CompanionLimits {
    static readonly REQUIRED_ANIMATIONS: readonly string[] = ["default", "idle", "hide", "show"];
    static readonly TOGGLE_ANIMATIONS: readonly string[] = ["hide", "show"];
    static readonly MAX_BONES = 40;
    static readonly MAX_ANIMATIONS = 15;
    static readonly MAX_KEYFRAMES = 1024;
    static readonly MAX_TEXTURE_SIZE = 256;
    static readonly MAX_ANIMATION_SECONDS = 10;
    static readonly MAX_TOGGLE_ANIMATION_SECONDS = 0.5;
    static readonly TEXTURE_PIXELS_PER_UV_UNIT = 2;
    static readonly MAX_UV_STRETCH = 1.8;
    static readonly MIN_FACE_SIZE = 0.01;
    static readonly FACE_AXES: Readonly<Record<string, readonly [number, number]>> = {
        north: [0, 1],
        south: [0, 1],
        east: [2, 1],
        west: [2, 1],
        up: [0, 2],
        down: [0, 2],
    };
}
