import assert from "node:assert/strict";
import { test } from "node:test";
import NbtReaderRejectsNegativeAndTruncatedLengths from "../Helpers/NbtReaderRejectsNegativeAndTruncatedLengths.js";

for (const entry of NbtReaderRejectsNegativeAndTruncatedLengths.CASES) {
    test(entry.name, () => {
        if (entry.expectedError !== undefined) {
            assert.throws(() => NbtReaderRejectsNegativeAndTruncatedLengths.run(entry), entry.expectedError);
            return;
        }

        assert.deepEqual(NbtReaderRejectsNegativeAndTruncatedLengths.run(entry), entry.expected);
    });
}
