import type { CheckDefinition } from "../../Types/CheckTypes.js";
import AddonChecks from "./AddonChecks.js";
import AddonEnglishTextCheck from "./AddonEnglishTextCheck.js";
import AddonLimits from "./AddonLimits.js";

export default class AddOnTermMisspelled extends AddonEnglishTextCheck {
    readonly definition: CheckDefinition = {
        group: AddonChecks.GROUP,
        number: AddonChecks.ADD_ON_TERM_MISSPELLED,
        slug: "add-on-term-misspelled",
        severity: "error",
        description: "English .lang value writes Add-On in another form",
    };

    protected match(value: string): string | undefined {
        return [...value.matchAll(AddonLimits.ADD_ON_TERM)]
            .map((found) => found[0])
            .find((word) => !AddonLimits.ADD_ON_ALLOWED_FORMS.includes(word));
    }

    protected message(key: string, word: string): string {
        return "Value of " + key + " writes " + word + ", expected Add-On or Add-Ons";
    }
}
