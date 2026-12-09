import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import TextureDensityInvalidReportsWrongPixelsPerBlock from "../Helpers/TextureDensityInvalidReportsWrongPixelsPerBlock.js";

for (const entry of TextureDensityInvalidReportsWrongPixelsPerBlock.CASES) {
    test(TextureDensityInvalidReportsWrongPixelsPerBlock.ID + " " + entry.name, async () => {
        const findings = await TextureDensityInvalidReportsWrongPixelsPerBlock.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
