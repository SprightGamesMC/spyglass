export interface DatabaseFileUnreadableCase {
    readonly name: string;
    readonly damagedFile?: string;
    readonly damagedBytes?: Uint8Array;
}
