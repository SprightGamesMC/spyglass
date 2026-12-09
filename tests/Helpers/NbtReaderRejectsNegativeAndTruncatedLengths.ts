import type { NbtCompound } from "../../src/Types/WorldTypes.js";
import type { NbtReaderCase } from "../Types/NbtReaderRejectsNegativeAndTruncatedLengthsTypes.js";
import NbtReader from "../../src/Loaders/NbtReader.js";
import NbtWriter from "./World/NbtWriter.js";

export default abstract class NbtReaderRejectsNegativeAndTruncatedLengths {
    static readonly SMALL_COMPOUND = NbtWriter.root([NbtWriter.byte("Count", 3), NbtWriter.string("id", "CommandBlock")]);
    static readonly CASES: readonly NbtReaderCase[] = [
        {
            name: "compound with a byte and a string is read with both values",
            bytes: NbtReaderRejectsNegativeAndTruncatedLengths.SMALL_COMPOUND,
            expected: { Count: 3, id: "CommandBlock" },
        },
        {
            name: "byte array with length -7 is rejected because the length is negative",
            bytes: new Uint8Array([0x0a, 0x00, 0x00, 0x07, 0x00, 0x00, 0xf9, 0xff, 0xff, 0xff, 0x00]),
            expectedError: /Negative NBT array length/,
        },
        {
            name: "int array with length -1 is rejected because the length is negative",
            bytes: new Uint8Array([0x0a, 0x00, 0x00, 0x0b, 0x00, 0x00, 0xff, 0xff, 0xff, 0xff, 0x00]),
            expectedError: /Negative NBT array length/,
        },
        {
            name: "long array with length 1000 and no values is rejected because the data ends early",
            bytes: new Uint8Array([0x0a, 0x00, 0x00, 0x0c, 0x00, 0x00, 0xe8, 0x03, 0x00, 0x00, 0x00]),
            expectedError: /NBT data ends early/,
        },
        {
            name: "compound without its last three bytes is rejected because the data ends early",
            bytes: NbtReaderRejectsNegativeAndTruncatedLengths.SMALL_COMPOUND.subarray(
                0,
                NbtReaderRejectsNegativeAndTruncatedLengths.SMALL_COMPOUND.length - 3
            ),
            expectedError: /NBT data ends early/,
        },
    ];

    static run(entry: NbtReaderCase): NbtCompound {
        return NbtReader.readFirstRoot(entry.bytes);
    }
}
