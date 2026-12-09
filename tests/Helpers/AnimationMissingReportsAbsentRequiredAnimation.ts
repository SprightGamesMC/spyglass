import type { Finding } from "../../src/Types/CheckTypes.js";
import type { AnimationMissingReportsAbsentRequiredAnimationCase } from "../Types/AnimationMissingReportsAbsentRequiredAnimationTypes.js";
import AnimationMissing from "../../src/Checks/Companion/AnimationMissing.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class AnimationMissingReportsAbsentRequiredAnimation {
    static readonly ID = "COMPANION/101";
    static readonly CASES: readonly AnimationMissingReportsAbsentRequiredAnimationCase[] = [
        {
            name: "companion with default idle hide and show animations has every required animation",
            files: PersonaFixture.companionFiles(),
            expectedIds: [],
        },
        {
            name: "companion without a hide animation lacks a required animation",
            files: PersonaFixture.companionFiles({ animations: PersonaFixture.companionAnimations(["default", "idle", "show"]) }),
            expectedIds: ["COMPANION/101"],
            expectedPaths: [PersonaFixture.companionAnimationPath()],
        },
        {
            name: "persona piece is not a companion so its animations are not checked",
            files: PersonaFixture.pieceFiles({}),
            expectedIds: [],
        },
    ];

    static run(entry: AnimationMissingReportsAbsentRequiredAnimationCase): Promise<Finding[]> {
        return PersonaFixture.run(new AnimationMissing(), entry.files, entry.contentType ?? "persona");
    }
}
