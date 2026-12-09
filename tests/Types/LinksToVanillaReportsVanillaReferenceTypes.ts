export interface LinksToVanillaReportsVanillaReferenceCase {
    readonly name: string;
    readonly geometry: string;
    readonly texture: string;
    readonly entity: string;
    readonly recipeItem?: string;
    readonly expectedFields: readonly string[];
}
