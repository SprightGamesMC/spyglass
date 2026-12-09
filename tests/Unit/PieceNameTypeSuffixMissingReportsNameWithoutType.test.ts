import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import PieceNameTypeSuffixMissingReportsNameWithoutType from "../Helpers/PieceNameTypeSuffixMissingReportsNameWithoutType.js";

for (const entry of PieceNameTypeSuffixMissingReportsNameWithoutType.CASES) {
    test(PieceNameTypeSuffixMissingReportsNameWithoutType.ID + " " + entry.name, async () => {
        const findings = await PieceNameTypeSuffixMissingReportsNameWithoutType.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
