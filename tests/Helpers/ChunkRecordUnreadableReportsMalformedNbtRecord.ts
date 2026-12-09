import type { Finding } from "../../src/Types/CheckTypes.js";
import type { ChunkRecordUnreadableCase } from "../Types/ChunkRecordUnreadableReportsMalformedNbtRecordTypes.js";
import ChunkRecordUnreadable from "../../src/Checks/Chunk/ChunkRecordUnreadable.js";
import NbtReader from "../../src/Loaders/NbtReader.js";
import WorldLoader from "../../src/Loaders/WorldLoader.js";
import ByteUtilities from "./Core/ByteUtilities.js";
import ModelFixture from "./Core/ModelFixture.js";
import ChunkKeys from "./World/ChunkKeys.js";
import DimensionWorld from "./World/DimensionWorld.js";
import NbtWriter from "./World/NbtWriter.js";

export default abstract class ChunkRecordUnreadableReportsMalformedNbtRecord {
    static readonly ID = "CHUNK/203";
    static readonly LOG_PATH = DimensionWorld.ROOT + "/db/000003.log";
    static readonly COMMAND_BLOCK = NbtWriter.root([NbtWriter.string("id", WorldLoader.COMMAND_BLOCK_ID), NbtWriter.int("x", 3)]);
    static readonly ROOT_WITHOUT_NAME = new Uint8Array([NbtReader.TAG_COMPOUND]);
    static readonly BLOCK_ENTITY_KEY = ChunkKeys.build({ x: 2, z: -3, dimension: 1, tag: WorldLoader.CHUNK_TAG_BLOCK_ENTITY });
    static readonly ACTOR_KEY = ByteUtilities.concat([
        new TextEncoder().encode(WorldLoader.ACTOR_KEY_PREFIX),
        new Uint8Array([0, 0, 0, 0, 0, 0, 0, 7]),
    ]);
    static readonly CASES: readonly ChunkRecordUnreadableCase[] = [
        {
            name: "block entity record with one complete command block root can be parsed",
            key: ChunkRecordUnreadableReportsMalformedNbtRecord.BLOCK_ENTITY_KEY,
            value: ChunkRecordUnreadableReportsMalformedNbtRecord.COMMAND_BLOCK,
        },
        {
            name: "block entity record whose second root ends after the tag type cannot be parsed",
            key: ChunkRecordUnreadableReportsMalformedNbtRecord.BLOCK_ENTITY_KEY,
            value: ByteUtilities.concat([
                ChunkRecordUnreadableReportsMalformedNbtRecord.COMMAND_BLOCK,
                ChunkRecordUnreadableReportsMalformedNbtRecord.ROOT_WITHOUT_NAME,
            ]),
            expectedMessage: "Block entity record of chunk 2, -3 in dimension 1 cannot be parsed",
        },
        {
            name: "actor record whose root ends after the tag type cannot be parsed",
            key: ChunkRecordUnreadableReportsMalformedNbtRecord.ACTOR_KEY,
            value: ChunkRecordUnreadableReportsMalformedNbtRecord.ROOT_WITHOUT_NAME,
            expectedMessage: "Actor record 0000000000000007 cannot be parsed",
        },
    ];

    static async run(entry: ChunkRecordUnreadableCase): Promise<Finding[]> {
        const files = DimensionWorld.worldFiles([{ key: entry.key, value: entry.value }]);

        return ModelFixture.findings(new ChunkRecordUnreadable(), files, { contentType: "world" });
    }
}
