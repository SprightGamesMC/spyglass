export interface ChunkRecordUnreadableCase {
    readonly name: string;
    readonly key: Uint8Array;
    readonly value: Uint8Array;
    readonly expectedMessage?: string;
}
