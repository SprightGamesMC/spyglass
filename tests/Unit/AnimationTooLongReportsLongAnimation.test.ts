import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import AnimationTooLongReportsLongAnimation from "../Helpers/AnimationTooLongReportsLongAnimation.js";

for (const entry of AnimationTooLongReportsLongAnimation.CASES) {
    test(AnimationTooLongReportsLongAnimation.ID + " " + entry.name, async () => {
        const findings = await AnimationTooLongReportsLongAnimation.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
