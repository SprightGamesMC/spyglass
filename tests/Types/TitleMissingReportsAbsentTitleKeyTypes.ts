import type { PersonaCase } from "./Core/PersonaFixtureTypes.js";

export type TitleMissingReportsAbsentTitleKeyCase = PersonaCase & { readonly unreadable?: readonly string[] };
