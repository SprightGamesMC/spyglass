import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import PersonaChecks from "./PersonaChecks.js";
import PersonaLimits from "./PersonaLimits.js";

export default class PieceNameTypeSuffixMissing extends Check {
    readonly definition: CheckDefinition = {
        group: PersonaChecks.GROUP,
        number: PersonaChecks.PIECE_NAME_TYPE_SUFFIX_MISSING,
        slug: "piece-name-type-suffix-missing",
        severity: "error",
        description: "piece_name does not end with an underscore and the piece_type",
    };

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.pieces(context)) {
            const pieceName = PersonaLoader.string(data.meta, "piece_name");
            const pieceType = PersonaLoader.string(data.meta, "piece_type");

            if (pieceName === undefined || pieceType === undefined || data.metaPath === undefined) {
                continue;
            }

            const suffix = PersonaLimits.NAME_SUFFIX_SEPARATOR + pieceType;

            if (!PersonaLimits.NAME_SUFFIX_PIECE_TYPES.includes(pieceType) || pieceName.endsWith(suffix)) {
                continue;
            }

            findings.push(
                this.finding("piece_name " + pieceName + " does not end with " + suffix, data.metaPath, data.pack.root, {
                    field: "piece_name",
                })
            );
        }

        return findings;
    }
}
