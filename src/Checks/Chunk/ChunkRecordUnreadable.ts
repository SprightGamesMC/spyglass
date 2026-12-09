import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import WorldLoader from "../../Loaders/WorldLoader.js";
import Check from "../Check.js";
import ChunkChecks from "./ChunkChecks.js";

export default class ChunkRecordUnreadable extends Check {
    readonly definition: CheckDefinition = {
        group: ChunkChecks.GROUP,
        number: ChunkChecks.CHUNK_RECORD_UNREADABLE,
        slug: "chunk-record-unreadable",
        severity: "error",
        description: "A block entity or actor record cannot be parsed",
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const world of context.model.worlds) {
            const data = await WorldLoader.load(context, world);

            for (const failure of data.unreadableChunkRecords) {
                findings.push(this.finding(failure.record + " cannot be parsed: " + failure.message, failure.path));
            }
        }

        return findings;
    }
}
