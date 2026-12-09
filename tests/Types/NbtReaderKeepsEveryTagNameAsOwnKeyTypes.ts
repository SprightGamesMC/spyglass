import type { NbtCompound } from "../../src/Types/WorldTypes.js";

export interface NbtTagNameCase {
    readonly name: string;
    readonly bytes: Uint8Array;
    readonly expected: NbtCompound;
}
