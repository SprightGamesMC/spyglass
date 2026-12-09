import type { Finding } from "../../src/Types/CheckTypes.js";
import type { DatabaseFileUnreadableCase } from "../Types/DatabaseFileUnreadableReportsDamagedDatabaseFileTypes.js";
import DatabaseFileUnreadable from "../../src/Checks/Chunk/DatabaseFileUnreadable.js";
import ModelFixture from "./Core/ModelFixture.js";
import DimensionWorld from "./World/DimensionWorld.js";

export default abstract class DatabaseFileUnreadableReportsDamagedDatabaseFile {
    static readonly ID = "CHUNK/202";
    static readonly CASES: readonly DatabaseFileUnreadableCase[] = [
        { name: "log file with one complete write batch can be parsed" },
        {
            name: "table file of 12 bytes without the table signature cannot be parsed",
            damagedFile: DimensionWorld.ROOT + "/db/000005.ldb",
            damagedBytes: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
        },
        {
            name: "log file whose record length goes past the end of the file cannot be parsed",
            damagedFile: DimensionWorld.ROOT + "/db/000006.log",
            damagedBytes: new Uint8Array([0, 0, 0, 0, 100, 0, 1, 0]),
        },
    ];

    static async run(entry: DatabaseFileUnreadableCase): Promise<Finding[]> {
        const files = DimensionWorld.worldFiles([{ key: "scoreboard", value: new Uint8Array([0]) }]);
        const damaged =
            entry.damagedFile === undefined || entry.damagedBytes === undefined ? {} : { [entry.damagedFile]: entry.damagedBytes };

        return ModelFixture.findings(new DatabaseFileUnreadable(), { ...files, ...damaged }, { contentType: "world" });
    }
}
