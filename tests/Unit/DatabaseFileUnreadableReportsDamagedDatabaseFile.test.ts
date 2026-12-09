import assert from "node:assert/strict";
import { test } from "node:test";
import DatabaseFileUnreadableReportsDamagedDatabaseFile from "../Helpers/DatabaseFileUnreadableReportsDamagedDatabaseFile.js";

for (const entry of DatabaseFileUnreadableReportsDamagedDatabaseFile.CASES) {
    test(DatabaseFileUnreadableReportsDamagedDatabaseFile.ID + " " + entry.name, async () => {
        const findings = await DatabaseFileUnreadableReportsDamagedDatabaseFile.run(entry);

        if (entry.damagedFile === undefined) {
            assert.deepEqual(findings, []);
            return;
        }

        assert.equal(findings.length, 1);
        assert.equal(findings[0].id, DatabaseFileUnreadableReportsDamagedDatabaseFile.ID);
        assert.equal(findings[0].path, entry.damagedFile);
    });
}
