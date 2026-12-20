import assert from "node:assert/strict";
import { test } from "node:test";
import TooManySkinsReportsOverTwenty from "../Helpers/TooManySkinsReportsOverTwenty.js";

for (const entry of TooManySkinsReportsOverTwenty.CASES) {
    test(TooManySkinsReportsOverTwenty.ID + " " + entry.name, async () => {
        const result = await TooManySkinsReportsOverTwenty.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
