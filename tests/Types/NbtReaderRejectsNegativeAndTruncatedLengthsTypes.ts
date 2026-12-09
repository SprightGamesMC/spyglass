import type { NbtCompound } from "../../src/Types/WorldTypes.js";

export interface NbtReaderCase {
    readonly name: string;
    readonly bytes: Uint8Array;
    readonly expected?: NbtCompound;
    readonly expectedError?: RegExp;
}
