import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import BoneCountOverLimitReportsTooManyBones from "../Helpers/BoneCountOverLimitReportsTooManyBones.js";

for (const entry of BoneCountOverLimitReportsTooManyBones.CASES) {
    test(BoneCountOverLimitReportsTooManyBones.ID + " " + entry.name, async () => {
        const findings = await BoneCountOverLimitReportsTooManyBones.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
