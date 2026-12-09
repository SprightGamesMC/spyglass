import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import UvStretchedReportsStretchedFace from "../Helpers/UvStretchedReportsStretchedFace.js";

for (const entry of UvStretchedReportsStretchedFace.CASES) {
    test(UvStretchedReportsStretchedFace.ID + " " + entry.name, async () => {
        const findings = await UvStretchedReportsStretchedFace.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
