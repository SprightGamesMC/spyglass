import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import TextureNotFoundReportsMissingDefaultTexture from "../Helpers/TextureNotFoundReportsMissingDefaultTexture.js";

for (const entry of TextureNotFoundReportsMissingDefaultTexture.CASES) {
    test(TextureNotFoundReportsMissingDefaultTexture.ID + " " + entry.name, async () => {
        const findings = await TextureNotFoundReportsMissingDefaultTexture.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
