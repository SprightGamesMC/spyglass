import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import WorldLoader from "../../Loaders/WorldLoader.js";
import Check from "../Check.js";
import ChunkChecks from "./ChunkChecks.js";

export default class DatabaseFileUnreadable extends Check {
    readonly definition: CheckDefinition = {
        group: ChunkChecks.GROUP,
        number: ChunkChecks.DATABASE_FILE_UNREADABLE,
        slug: "database-file-unreadable",
        severity: "error",
        description: "A db folder file cannot be parsed",
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const world of context.model.worlds) {
            const data = await WorldLoader.load(context, world);

            for (const failure of data.unreadableDatabaseFiles) {
                findings.push(this.finding("World database file cannot be parsed: " + failure.message, failure.path));
            }
        }

        return findings;
    }
}
