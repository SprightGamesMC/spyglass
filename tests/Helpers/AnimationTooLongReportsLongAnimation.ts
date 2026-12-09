import type { Finding } from "../../src/Types/CheckTypes.js";
import type { AnimationTooLongReportsLongAnimationCase } from "../Types/AnimationTooLongReportsLongAnimationTypes.js";
import AnimationTooLong from "../../src/Checks/Companion/AnimationTooLong.js";
import PersonaFixture from "./Core/PersonaFixture.js";

export default abstract class AnimationTooLongReportsLongAnimation {
    static readonly ID = "COMPANION/403";
    static readonly CASES: readonly AnimationTooLongReportsLongAnimationCase[] = [
        {
            name: "idle at 2 seconds and hide and show at 0.25 seconds are within their limits",
            files: PersonaFixture.companionFiles(),
            expectedIds: [],
        },
        {
            name: "idle at 10 seconds is at the 10 second limit",
            files: PersonaFixture.companionFiles({ animations: AnimationTooLongReportsLongAnimation.withAnimation("idle", 10) }),
            expectedIds: [],
        },
        {
            name: "idle at 12 seconds is over the 10 second limit",
            files: PersonaFixture.companionFiles({ animations: AnimationTooLongReportsLongAnimation.withAnimation("idle", 12) }),
            expectedIds: ["COMPANION/403"],
            expectedPaths: [PersonaFixture.companionAnimationPath()],
        },
        {
            name: "hide at 0.75 seconds is over the 0.5 second limit for hide and show",
            files: PersonaFixture.companionFiles({ animations: AnimationTooLongReportsLongAnimation.withAnimation("hide", 0.75) }),
            expectedIds: ["COMPANION/403"],
        },
    ];

    static withAnimation(name: string, length: number): Record<string, unknown> {
        return { ...PersonaFixture.companionAnimations(), ["animation.spright_ghost." + name]: PersonaFixture.companionAnimation(length) };
    }

    static run(entry: AnimationTooLongReportsLongAnimationCase): Promise<Finding[]> {
        return PersonaFixture.run(new AnimationTooLong(), entry.files, entry.contentType ?? "persona");
    }
}
