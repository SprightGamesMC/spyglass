import assert from "node:assert/strict";
import { test } from "node:test";
import SensitiveTopicInTextReportsTopicWord from "../Helpers/SensitiveTopicInTextReportsTopicWord.js";

for (const entry of SensitiveTopicInTextReportsTopicWord.CASES) {
    test(SensitiveTopicInTextReportsTopicWord.ID + " " + entry.name, async () => {
        const result = await SensitiveTopicInTextReportsTopicWord.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
