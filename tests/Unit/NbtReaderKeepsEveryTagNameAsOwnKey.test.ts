import assert from "node:assert/strict";
import { test } from "node:test";
import NbtReaderKeepsEveryTagNameAsOwnKey from "../Helpers/NbtReaderKeepsEveryTagNameAsOwnKey.js";

for (const entry of NbtReaderKeepsEveryTagNameAsOwnKey.CASES) {
    test(entry.name, () => {
        assert.deepEqual(NbtReaderKeepsEveryTagNameAsOwnKey.run(entry), entry.expected);
    });
}
