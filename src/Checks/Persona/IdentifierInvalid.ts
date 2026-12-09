import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import PersonaChecks from "./PersonaChecks.js";
import PersonaLimits from "./PersonaLimits.js";

export default class IdentifierInvalid extends Check {
    readonly definition: CheckDefinition = {
        group: PersonaChecks.GROUP,
        number: PersonaChecks.IDENTIFIER_INVALID,
        slug: "identifier-invalid",
        severity: "error",
        description: "Piece identifier has characters outside letters, digits, underscore, period, hyphen, or ends in a period",
    };

    private static pieceProblem(pieceName: string): string | undefined {
        if (!PersonaLimits.IDENTIFIER_PATTERN.test(pieceName)) {
            return "has characters outside letters, digits, underscore, period, and hyphen";
        }

        return pieceName.endsWith(PersonaLimits.IDENTIFIER_FORBIDDEN_ENDING) ? "ends in a period" : undefined;
    }

    private static companionProblem(pieceName: string): string | undefined {
        if (PersonaLimits.COMPANION_IDENTIFIER_PATTERN.test(pieceName)) {
            return undefined;
        }

        return "is not a namespace and a name separated by a colon, with only lower case letters, digits, and underscore";
    }

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.packs(context)) {
            const pieceName = PersonaLoader.string(data.meta, "piece_name");

            if (pieceName === undefined || data.metaPath === undefined) {
                continue;
            }

            const problem = data.isCompanion ? IdentifierInvalid.companionProblem(pieceName) : IdentifierInvalid.pieceProblem(pieceName);

            if (problem !== undefined) {
                findings.push(
                    this.finding("piece_name " + pieceName + " " + problem, data.metaPath, data.pack.root, { field: "piece_name" })
                );
            }
        }

        return findings;
    }
}
