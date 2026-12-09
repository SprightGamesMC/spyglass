import type { CheckContext, CheckDefinition, Finding } from "../../Types/CheckTypes.js";
import type { JsonObject, JsonValue } from "../../Types/LoaderTypes.js";
import CompanionLoader from "../../Loaders/CompanionLoader.js";
import JsonLoader from "../../Loaders/JsonLoader.js";
import PersonaLoader from "../../Loaders/PersonaLoader.js";
import Check from "../Check.js";
import CompanionChecks from "./CompanionChecks.js";
import CompanionLimits from "./CompanionLimits.js";

export default class UvStretched extends Check {
    readonly definition: CheckDefinition = {
        group: CompanionChecks.GROUP,
        number: CompanionChecks.UV_STRETCHED,
        slug: "uv-stretched",
        severity: "error",
        description: "Companion cube face UV is more than 1.8 times larger or smaller than the face",
        contentTypes: ["persona"],
    };

    private static numbers(value: JsonValue | undefined, length: number): number[] | undefined {
        if (!JsonLoader.isArray(value) || value.length < length || value.some((entry) => typeof entry !== "number")) {
            return undefined;
        }

        return value.filter((entry): entry is number => typeof entry === "number");
    }

    private static isStretched(faceSize: number, uvSize: number): boolean {
        const face = Math.abs(faceSize);
        const uv = Math.abs(uvSize);

        return face / uv > CompanionLimits.MAX_UV_STRETCH || uv / face > CompanionLimits.MAX_UV_STRETCH;
    }

    private static stretchedFaces(cube: JsonObject): string[] {
        const size = UvStretched.numbers(cube.size, 3);
        const uv = cube.uv;

        if (size === undefined || !JsonLoader.isObject(uv)) {
            return [];
        }

        const faces: string[] = [];

        for (const [face, axes] of Object.entries(CompanionLimits.FACE_AXES)) {
            const uvSize = UvStretched.numbers(JsonLoader.get(uv, face, "uv_size"), 2);

            if (
                uvSize === undefined ||
                Math.abs(size[axes[0]]) < CompanionLimits.MIN_FACE_SIZE ||
                Math.abs(size[axes[1]]) < CompanionLimits.MIN_FACE_SIZE
            ) {
                continue;
            }

            if (UvStretched.isStretched(size[axes[0]], uvSize[0]) || UvStretched.isStretched(size[axes[1]], uvSize[1])) {
                faces.push(face);
            }
        }

        return faces;
    }

    async run(context: CheckContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const data of await PersonaLoader.companions(context)) {
            for (const geometry of await CompanionLoader.geometry(context, data)) {
                geometry.bones.forEach((bone, boneIndex) => {
                    const cubes = JsonLoader.isArray(bone.cubes) ? bone.cubes : [];

                    cubes.forEach((cube, cubeIndex) => {
                        if (!JsonLoader.isObject(cube)) {
                            return;
                        }

                        for (const face of UvStretched.stretchedFaces(cube)) {
                            const field = geometry.field + ".bones[" + boneIndex + "].cubes[" + cubeIndex + "].uv." + face;

                            findings.push(
                                this.finding(
                                    "Cube face " + face + " UV is stretched more than " + CompanionLimits.MAX_UV_STRETCH + " times",
                                    geometry.path,
                                    data.pack.root,
                                    { field }
                                )
                            );
                        }
                    });
                });
            }
        }

        return findings;
    }
}
