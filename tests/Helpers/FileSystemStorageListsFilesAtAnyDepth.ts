import type { NestedFolderListing } from "../Types/FileSystemStorageListsFilesAtAnyDepthTypes.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import FileSystemStorage from "../../src/Storage/FileSystemStorage.js";

export default abstract class FileSystemStorageListsFilesAtAnyDepth {
    private static readonly FOLDER_NAME = "d";
    private static readonly FILE_NAME = "deep.png";

    static list(folderCount: number): NestedFolderListing {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), "spyglass-nested-folders-"));
        const folders = Array.from({ length: folderCount }, () => FileSystemStorageListsFilesAtAnyDepth.FOLDER_NAME);

        fs.mkdirSync(path.join(root, ...folders), { recursive: true });
        fs.writeFileSync(path.join(root, ...folders, FileSystemStorageListsFilesAtAnyDepth.FILE_NAME), "png");

        try {
            return {
                expectedPath: [...folders, FileSystemStorageListsFilesAtAnyDepth.FILE_NAME].join("/"),
                listedPaths: new FileSystemStorage(root).listFiles().map((entry) => entry.path),
            };
        } finally {
            fs.rmSync(root, { recursive: true, force: true });
        }
    }
}
