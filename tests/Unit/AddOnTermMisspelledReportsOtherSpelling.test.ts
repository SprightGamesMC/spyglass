import assert from "node:assert/strict";
import { test } from "node:test";
import AddOnTermMisspelledReportsOtherSpelling from "../Helpers/AddOnTermMisspelledReportsOtherSpelling.js";

for (const entry of AddOnTermMisspelledReportsOtherSpelling.CASES) {
    test(AddOnTermMisspelledReportsOtherSpelling.ID + " " + entry.name, async () => {
        const result = await AddOnTermMisspelledReportsOtherSpelling.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
