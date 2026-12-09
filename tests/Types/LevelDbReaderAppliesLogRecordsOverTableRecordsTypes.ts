import type { LogEntry, TableEntry } from "./World/WorldFixtureTypes.js";

export interface LevelDbReaderCase {
    readonly name: string;
    readonly compression: number;
    readonly splitLog: boolean;
    readonly tableEntries: readonly TableEntry[];
    readonly logEntries: readonly LogEntry[];
    readonly expected: Readonly<Record<string, string>>;
}
