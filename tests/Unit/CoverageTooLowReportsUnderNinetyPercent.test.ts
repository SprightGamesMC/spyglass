import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import CoverageTooLowReportsUnderNinetyPercent from "../Helpers/CoverageTooLowReportsUnderNinetyPercent.js";

for (const entry of CoverageTooLowReportsUnderNinetyPercent.CASES) {
    test(CoverageTooLowReportsUnderNinetyPercent.ID + " " + entry.name, async () => {
        const findings = await CoverageTooLowReportsUnderNinetyPercent.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);
    });
}
