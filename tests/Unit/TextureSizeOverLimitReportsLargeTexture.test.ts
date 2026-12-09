import assert from "node:assert/strict";
import { test } from "node:test";
import ModelFixture from "../Helpers/Core/ModelFixture.js";
import TextureSizeOverLimitReportsLargeTexture from "../Helpers/TextureSizeOverLimitReportsLargeTexture.js";

for (const entry of TextureSizeOverLimitReportsLargeTexture.CASES) {
    test(TextureSizeOverLimitReportsLargeTexture.ID + " " + entry.name, async () => {
        const findings = await TextureSizeOverLimitReportsLargeTexture.run(entry);

        assert.deepEqual(ModelFixture.ids(findings), entry.expectedIds);

        if (entry.expectedPaths !== undefined) {
            assert.deepEqual(ModelFixture.paths(findings), entry.expectedPaths);
        }
    });
}
