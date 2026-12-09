import type { CheckDefinition } from "../../Types/CheckTypes.js";
import type { LinkKind, LinkResolution } from "../../Types/CrossReferenceTypes.js";
import CrossReferenceCheck from "../Common/CrossReferenceCheck.js";
import PackChecks from "./PackChecks.js";
import PackLimits from "./PackLimits.js";

export default class LinksToVanilla extends CrossReferenceCheck {
    readonly definition: CheckDefinition = {
        group: PackChecks.GROUP,
        number: PackChecks.LINKS_TO_VANILLA,
        slug: "links-to-vanilla",
        severity: "recommendation",
        description: "Definition references a vanilla id",
        excludedContentTypes: ["texture"],
    };

    protected readonly resolution: LinkResolution = "vanilla";
    protected override readonly exemptKinds: readonly LinkKind[] = PackLimits.VANILLA_LINK_EXEMPT_KINDS;
    protected override readonly exemptIds: readonly string[] = PackLimits.VANILLA_LINK_EXEMPT_IDS;

    protected message(kind: string, id: string): string {
        return "Referenced " + kind + " " + id + " is a vanilla id, avoid linking to vanilla content";
    }
}
