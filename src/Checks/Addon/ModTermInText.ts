import type { CheckDefinition } from "../../Types/CheckTypes.js";
import LangLimits from "../Lang/LangLimits.js";
import AddonChecks from "./AddonChecks.js";
import AddonEnglishTextCheck from "./AddonEnglishTextCheck.js";
import AddonLimits from "./AddonLimits.js";

export default class ModTermInText extends AddonEnglishTextCheck {
    readonly definition: CheckDefinition = {
        group: AddonChecks.GROUP,
        number: AddonChecks.MOD_TERM_IN_TEXT,
        slug: "mod-term-in-text",
        severity: "warning",
        description: "English .lang value uses the word mod, modded, or modification",
    };

    protected match(value: string): string | undefined {
        return value.split(LangLimits.TOKEN_SEPARATOR).find((word) => AddonLimits.MOD_TERMS.includes(word.toLowerCase()));
    }

    protected message(key: string, word: string): string {
        return "Value of " + key + " uses the word " + word + ", which an add-on may not use";
    }
}
