import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import KeyframeCountOverLimitReportsTooManyKeyframes from "../Helpers/KeyframeCountOverLimitReportsTooManyKeyframes.js";

for (const entry of KeyframeCountOverLimitReportsTooManyKeyframes.CASES) {
    test(KeyframeCountOverLimitReportsTooManyKeyframes.ID + " " + entry.name, async () => {
        const findings = await KeyframeCountOverLimitReportsTooManyKeyframes.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
