import assert from "node:assert/strict";
import { test } from "node:test";
import UnknownJsonReportsUnclassifiedJsonFile from "../Helpers/UnknownJsonReportsUnclassifiedJsonFile.js";

for (const entry of UnknownJsonReportsUnclassifiedJsonFile.CASES) {
    test(UnknownJsonReportsUnclassifiedJsonFile.ID + " " + entry.name, async () => {
        const findings = await UnknownJsonReportsUnclassifiedJsonFile.run(entry);

        assert.equal(findings.length, entry.expectFinding ? 1 : 0);

        if (entry.expectFinding) {
            assert.equal(findings[0].id, UnknownJsonReportsUnclassifiedJsonFile.ID);
            assert.equal(findings[0].path, UnknownJsonReportsUnclassifiedJsonFile.path(entry));
            assert.equal(findings[0].pack, UnknownJsonReportsUnclassifiedJsonFile.ROOTS[entry.packType ?? "behavior"]);
        }
    });
}
