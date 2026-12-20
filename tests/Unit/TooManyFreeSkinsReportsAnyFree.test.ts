import assert from "node:assert/strict";
import { test } from "node:test";
import TooManyFreeSkinsReportsAnyFree from "../Helpers/TooManyFreeSkinsReportsAnyFree.js";

for (const entry of TooManyFreeSkinsReportsAnyFree.CASES) {
    test(TooManyFreeSkinsReportsAnyFree.ID + " " + entry.name, async () => {
        const result = await TooManyFreeSkinsReportsAnyFree.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
