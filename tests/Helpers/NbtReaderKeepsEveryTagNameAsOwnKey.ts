import type { NbtCompound } from "../../src/Types/WorldTypes.js";
import type { NbtTagNameCase } from "../Types/NbtReaderKeepsEveryTagNameAsOwnKeyTypes.js";
import NbtReader from "../../src/Loaders/NbtReader.js";
import NbtWriter from "./World/NbtWriter.js";

export default abstract class NbtReaderKeepsEveryTagNameAsOwnKey {
    static readonly CASES: readonly NbtTagNameCase[] = [
        {
            name: "tag named Count is read as the key Count",
            bytes: NbtWriter.root([NbtWriter.byte("Count", 3)]),
            expected: { Count: 3 },
        },
        {
            name: "tag named __proto__ is read as an own key and does not change the object prototype",
            bytes: NbtWriter.root([NbtWriter.byte("__proto__", 3)]),
            expected: Object.fromEntries([["__proto__", 3]]),
        },
    ];

    static run(entry: NbtTagNameCase): NbtCompound {
        return NbtReader.readFirstRoot(entry.bytes);
    }
}
