import type { LevelDbReaderCase } from "../Types/LevelDbReaderAppliesLogRecordsOverTableRecordsTypes.js";
import type { LogEntry, TableEntry, TableOptions } from "../Types/World/WorldFixtureTypes.js";
import zlib from "node:zlib";
import LevelDbReader from "../../src/Loaders/LevelDbReader.js";
import ByteUtilities from "./Core/ByteUtilities.js";
import LogWriter from "./World/LogWriter.js";

export default abstract class LevelDbReaderAppliesLogRecordsOverTableRecords {
    static readonly LOG_FIRST_SEQUENCE = 100;
    static readonly TABLE_ENTRIES: readonly TableEntry[] = [
        { key: "a", value: new TextEncoder().encode("table-a"), sequence: 1 },
        { key: "b", value: new TextEncoder().encode("table-b"), sequence: 2 },
        { key: "c", value: new TextEncoder().encode("table-c"), sequence: 3 },
        { key: "x", sequence: 5 },
        { key: "x", value: new TextEncoder().encode("table-x"), sequence: 4 },
    ];
    static readonly LOG_ENTRIES: readonly LogEntry[] = [
        { key: "a" },
        { key: "b", value: new TextEncoder().encode("log-b") },
        { key: "d", value: new TextEncoder().encode("log-d") },
    ];
    static readonly CASES: readonly LevelDbReaderCase[] = [
        {
            name: "raw zlib table records are overridden by log records with higher sequence numbers",
            compression: LevelDbReader.COMPRESSION_ZLIB_RAW,
            splitLog: false,
            tableEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.TABLE_ENTRIES,
            logEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.LOG_ENTRIES,
            expected: { b: "log-b", c: "table-c", d: "log-d" },
        },
        {
            name: "zlib table records are overridden by log records with higher sequence numbers",
            compression: LevelDbReader.COMPRESSION_ZLIB,
            splitLog: false,
            tableEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.TABLE_ENTRIES,
            logEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.LOG_ENTRIES,
            expected: { b: "log-b", c: "table-c", d: "log-d" },
        },
        {
            name: "uncompressed table records are overridden by log records with higher sequence numbers",
            compression: LevelDbReader.COMPRESSION_NONE,
            splitLog: false,
            tableEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.TABLE_ENTRIES,
            logEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.LOG_ENTRIES,
            expected: { b: "log-b", c: "table-c", d: "log-d" },
        },
        {
            name: "log record split across blocks is reassembled and overrides the table",
            compression: LevelDbReader.COMPRESSION_NONE,
            splitLog: true,
            tableEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.TABLE_ENTRIES,
            logEntries: LevelDbReaderAppliesLogRecordsOverTableRecords.LOG_ENTRIES,
            expected: { b: "log-b", c: "table-c", d: "log-d" },
        },
        {
            name: "table put with sequence 5 is kept over the put with sequence 4 that follows it",
            compression: LevelDbReader.COMPRESSION_NONE,
            splitLog: false,
            tableEntries: [
                { key: "k", value: new TextEncoder().encode("new"), sequence: 5 },
                { key: "k", value: new TextEncoder().encode("old"), sequence: 4 },
            ],
            logEntries: [],
            expected: { k: "new" },
        },
        {
            name: "table delete with sequence 5 removes the key although a put with sequence 4 follows it",
            compression: LevelDbReader.COMPRESSION_NONE,
            splitLog: false,
            tableEntries: [
                { key: "k", sequence: 5 },
                { key: "k", value: new TextEncoder().encode("old"), sequence: 4 },
            ],
            logEntries: [],
            expected: {},
        },
        {
            name: "table keys that share their first bytes with the previous key are rebuilt from that key",
            compression: LevelDbReader.COMPRESSION_NONE,
            splitLog: false,
            tableEntries: [
                { key: "chunk-1", value: new TextEncoder().encode("first"), sequence: 1 },
                { key: "chunk-12", value: new TextEncoder().encode("second"), sequence: 2 },
                { key: "chunk-2", value: new TextEncoder().encode("third"), sequence: 3 },
            ],
            logEntries: [],
            expected: { "chunk-1": "first", "chunk-12": "second", "chunk-2": "third" },
        },
    ];

    static run(entry: LevelDbReaderCase): Record<string, string> {
        const state = LevelDbReader.createState();
        const table = LevelDbReaderAppliesLogRecordsOverTableRecords.writeTable(entry.tableEntries, { compression: entry.compression });
        const firstSequence = LevelDbReaderAppliesLogRecordsOverTableRecords.LOG_FIRST_SEQUENCE;
        const log = entry.splitLog
            ? LogWriter.writeSplit(entry.logEntries, firstSequence)
            : LogWriter.write([entry.logEntries], firstSequence);

        LevelDbReader.readTable(table, state);
        LevelDbReader.readLog(log, state);

        const result: Record<string, string> = {};

        for (const [key, value] of state.records) {
            result[key] = new TextDecoder().decode(value);
        }

        return result;
    }

    private static writeTable(
        entries: readonly TableEntry[],
        options: TableOptions = { compression: LevelDbReader.COMPRESSION_ZLIB_RAW }
    ): Uint8Array {
        const dataBlock = LevelDbReaderAppliesLogRecordsOverTableRecords.block(
            entries.map((entry) => ({
                key: LevelDbReaderAppliesLogRecordsOverTableRecords.internalKey(entry),
                value: entry.value ?? new Uint8Array(0),
            }))
        );
        const parts: Uint8Array[] = [];
        let offset = 0;

        const dataStored = LevelDbReaderAppliesLogRecordsOverTableRecords.store(dataBlock, options.compression);
        const dataHandle = LevelDbReaderAppliesLogRecordsOverTableRecords.handle(
            offset,
            dataStored.length - LevelDbReader.TABLE_BLOCK_TRAILER_LENGTH
        );

        parts.push(dataStored);
        offset += dataStored.length;

        const lastKey =
            entries.length === 0
                ? new Uint8Array(0)
                : LevelDbReaderAppliesLogRecordsOverTableRecords.internalKey(entries[entries.length - 1]);
        const indexStored = LevelDbReaderAppliesLogRecordsOverTableRecords.store(
            LevelDbReaderAppliesLogRecordsOverTableRecords.block([{ key: lastKey, value: dataHandle }]),
            LevelDbReader.COMPRESSION_NONE
        );
        const indexHandle = LevelDbReaderAppliesLogRecordsOverTableRecords.handle(
            offset,
            indexStored.length - LevelDbReader.TABLE_BLOCK_TRAILER_LENGTH
        );

        parts.push(indexStored);
        offset += indexStored.length;

        const metaStored = LevelDbReaderAppliesLogRecordsOverTableRecords.store(
            LevelDbReaderAppliesLogRecordsOverTableRecords.block([]),
            LevelDbReader.COMPRESSION_NONE
        );
        const metaHandle = LevelDbReaderAppliesLogRecordsOverTableRecords.handle(
            offset,
            metaStored.length - LevelDbReader.TABLE_BLOCK_TRAILER_LENGTH
        );

        parts.push(metaStored);
        parts.push(LevelDbReaderAppliesLogRecordsOverTableRecords.footer(metaHandle, indexHandle));

        return ByteUtilities.concat(parts);
    }

    private static internalKey(entry: TableEntry): Uint8Array {
        const key = LogWriter.keyBytes(entry.key);
        const suffix = new Uint8Array(LevelDbReader.INTERNAL_KEY_SUFFIX_LENGTH);
        const view = new DataView(suffix.buffer);

        view.setBigUint64(
            0,
            (BigInt(entry.sequence) << 8n) | BigInt(entry.value === undefined ? LevelDbReader.ENTRY_DELETE : LevelDbReader.ENTRY_PUT),
            true
        );

        return ByteUtilities.concat([key, suffix]);
    }

    private static block(entries: readonly { key: Uint8Array; value: Uint8Array }[]): Uint8Array {
        const parts: Uint8Array[] = [];
        let previousKey: Uint8Array = new Uint8Array(0);

        for (const entry of entries) {
            const shared = LevelDbReaderAppliesLogRecordsOverTableRecords.sharedLength(previousKey, entry.key);

            parts.push(
                ByteUtilities.concat([
                    LogWriter.varint(shared),
                    LogWriter.varint(entry.key.length - shared),
                    LogWriter.varint(entry.value.length),
                    entry.key.subarray(shared),
                    entry.value,
                ])
            );
            previousKey = entry.key;
        }

        const restarts = new Uint8Array(8);
        const view = new DataView(restarts.buffer);

        view.setUint32(0, 0, true);
        view.setUint32(4, 1, true);

        return ByteUtilities.concat([...parts, restarts]);
    }

    private static sharedLength(left: Uint8Array, right: Uint8Array): number {
        let length = 0;

        while (length < left.length && length < right.length && left[length] === right[length]) {
            length += 1;
        }

        return length;
    }

    private static store(block: Uint8Array, compression: number): Uint8Array {
        const content = LevelDbReaderAppliesLogRecordsOverTableRecords.compress(block, compression);
        const trailer = new Uint8Array(LevelDbReader.TABLE_BLOCK_TRAILER_LENGTH);

        trailer[0] = compression;

        return ByteUtilities.concat([content, trailer]);
    }

    private static compress(block: Uint8Array, compression: number): Uint8Array {
        if (compression === LevelDbReader.COMPRESSION_ZLIB_RAW) {
            return new Uint8Array(zlib.deflateRawSync(block));
        }

        if (compression === LevelDbReader.COMPRESSION_ZLIB) {
            return new Uint8Array(zlib.deflateSync(block));
        }

        return block;
    }

    private static handle(offset: number, size: number): Uint8Array {
        return ByteUtilities.concat([LogWriter.varint(offset), LogWriter.varint(size)]);
    }

    private static footer(metaHandle: Uint8Array, indexHandle: Uint8Array): Uint8Array {
        const footer = new Uint8Array(LevelDbReader.TABLE_FOOTER_LENGTH);

        footer.set(metaHandle, 0);
        footer.set(indexHandle, metaHandle.length);
        footer.set(LevelDbReader.TABLE_SIGNATURE, LevelDbReader.TABLE_FOOTER_LENGTH - LevelDbReader.TABLE_SIGNATURE.length);

        return footer;
    }
}
