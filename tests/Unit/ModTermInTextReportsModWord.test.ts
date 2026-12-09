import assert from "node:assert/strict";
import { test } from "node:test";
import ModTermInTextReportsModWord from "../Helpers/ModTermInTextReportsModWord.js";

for (const entry of ModTermInTextReportsModWord.CASES) {
    test(ModTermInTextReportsModWord.ID + " " + entry.name, async () => {
        const result = await ModTermInTextReportsModWord.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
