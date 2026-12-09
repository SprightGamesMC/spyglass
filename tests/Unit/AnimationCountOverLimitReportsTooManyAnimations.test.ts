import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import AnimationCountOverLimitReportsTooManyAnimations from "../Helpers/AnimationCountOverLimitReportsTooManyAnimations.js";

for (const entry of AnimationCountOverLimitReportsTooManyAnimations.CASES) {
    test(AnimationCountOverLimitReportsTooManyAnimations.ID + " " + entry.name, async () => {
        const findings = await AnimationCountOverLimitReportsTooManyAnimations.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
