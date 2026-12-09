import assert from "node:assert/strict";
import { test } from "node:test";
import ChunkRecordUnreadableReportsMalformedNbtRecord from "../Helpers/ChunkRecordUnreadableReportsMalformedNbtRecord.js";

for (const entry of ChunkRecordUnreadableReportsMalformedNbtRecord.CASES) {
    test(ChunkRecordUnreadableReportsMalformedNbtRecord.ID + " " + entry.name, async () => {
        const findings = await ChunkRecordUnreadableReportsMalformedNbtRecord.run(entry);

        if (entry.expectedMessage === undefined) {
            assert.deepEqual(findings, []);
            return;
        }

        assert.equal(findings.length, 1);
        assert.equal(findings[0].id, ChunkRecordUnreadableReportsMalformedNbtRecord.ID);
        assert.equal(findings[0].path, ChunkRecordUnreadableReportsMalformedNbtRecord.LOG_PATH);
        assert.ok(findings[0].message.startsWith(entry.expectedMessage));
    });
}
