export type UnknownJsonPackType = "behavior" | "resource" | "persona";

export interface UnknownJsonReportsUnclassifiedJsonFileCase {
    readonly name: string;
    readonly packPath: string;
    readonly expectFinding: boolean;
    readonly packType?: UnknownJsonPackType;
}
