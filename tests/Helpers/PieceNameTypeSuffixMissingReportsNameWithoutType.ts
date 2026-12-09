import type { Finding } from "../../src/Types/CheckTypes.js";
import type { PieceNameTypeSuffixMissingReportsNameWithoutTypeCase } from "../Types/PieceNameTypeSuffixMissingReportsNameWithoutTypeTypes.js";
import PieceNameTypeSuffixMissing from "../../src/Checks/Persona/PieceNameTypeSuffixMissing.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class PieceNameTypeSuffixMissingReportsNameWithoutType {
    static readonly ID = "PERSONA/702";
    static readonly CASES: readonly PieceNameTypeSuffixMissingReportsNameWithoutTypeCase[] = [
        {
            name: "spright_hat_persona_head ends with an underscore and its piece_type persona_head",
            files: PersonaFixture.pieceFiles({ metaOverrides: { piece_name: "spright_hat_persona_head" } }),
            expectedIds: [],
        },
        {
            name: "spright_hat does not end with _persona_head",
            files: PersonaFixture.pieceFiles({}),
            expectedIds: ["PERSONA/702"],
            expectedPaths: [PersonaFixture.metaPath()],
        },
        {
            name: "spright_hat_persona_top does not end with its piece_type persona_head",
            files: PersonaFixture.pieceFiles({ metaOverrides: { piece_name: "spright_hat_persona_top" } }),
            expectedIds: ["PERSONA/702"],
        },
        {
            name: "persona_dress has no naming rule in the policy list so spright_hat is accepted",
            files: PersonaFixture.pieceFiles({ metaOverrides: { piece_type: "persona_dress" } }),
            expectedIds: [],
        },
        {
            name: "emote em_spright_wave is not a clothing piece so it has no type suffix",
            files: PersonaFixture.emoteFiles({}),
            expectedIds: [],
        },
        {
            name: "companion spright:ghost is not a clothing piece so it has no type suffix",
            files: PersonaFixture.companionFiles(),
            expectedIds: [],
        },
    ];

    static run(entry: PieceNameTypeSuffixMissingReportsNameWithoutTypeCase): Promise<Finding[]> {
        return PersonaFixture.run(new PieceNameTypeSuffixMissing(), entry.files, entry.contentType ?? "persona");
    }
}
