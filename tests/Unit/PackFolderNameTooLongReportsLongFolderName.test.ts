import assert from "node:assert/strict";
import { test } from "node:test";
import PackFolderNameTooLongReportsLongFolderName from "../Helpers/PackFolderNameTooLongReportsLongFolderName.js";

for (const entry of PackFolderNameTooLongReportsLongFolderName.CASES) {
    test(PackFolderNameTooLongReportsLongFolderName.ID + " " + entry.name, async () => {
        const result = await PackFolderNameTooLongReportsLongFolderName.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
