import assert from "node:assert/strict";
import { test } from "node:test";
import PossibleProfanityInTextReportsOftenProfaneWord from "../Helpers/PossibleProfanityInTextReportsOftenProfaneWord.js";

for (const entry of PossibleProfanityInTextReportsOftenProfaneWord.CASES) {
    test(PossibleProfanityInTextReportsOftenProfaneWord.ID + " " + entry.name, async () => {
        const result = await PossibleProfanityInTextReportsOftenProfaneWord.run(entry);

        assert.deepEqual(result.ids, [...entry.expectedIds]);
        assert.deepEqual(result.paths, [...entry.expectedPaths]);
    });
}
