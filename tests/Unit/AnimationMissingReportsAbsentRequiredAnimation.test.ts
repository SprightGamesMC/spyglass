import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import AnimationMissingReportsAbsentRequiredAnimation from "../Helpers/AnimationMissingReportsAbsentRequiredAnimation.js";

for (const entry of AnimationMissingReportsAbsentRequiredAnimation.CASES) {
    test(AnimationMissingReportsAbsentRequiredAnimation.ID + " " + entry.name, async () => {
        const findings = await AnimationMissingReportsAbsentRequiredAnimation.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
