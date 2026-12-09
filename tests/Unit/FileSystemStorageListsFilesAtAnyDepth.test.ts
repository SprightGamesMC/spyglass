import assert from "node:assert/strict";
import { test } from "node:test";
import FileSystemStorageListsFilesAtAnyDepth from "../Helpers/FileSystemStorageListsFilesAtAnyDepth.js";

test("file inside 3 nested folders is listed", () => {
    const listing = FileSystemStorageListsFilesAtAnyDepth.list(3);

    assert.deepEqual(listing.listedPaths, [listing.expectedPath]);
});

test("file inside 20 nested folders is listed so the path depth check can report it", () => {
    const listing = FileSystemStorageListsFilesAtAnyDepth.list(20);

    assert.deepEqual(listing.listedPaths, [listing.expectedPath]);
});
