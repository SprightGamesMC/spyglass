import type { ArtNameKind, ClassifiedArtFile } from "../../Types/ArtTypes.js";
import type { CheckDefinition } from "../../Types/CheckTypes.js";
import type { ImageMetadata } from "../../Types/LoaderTypes.js";
import ArtChecks from "./ArtChecks.js";
import ArtImageSizeCheck from "./ArtImageSizeCheck.js";
import ArtLimits from "./ArtLimits.js";

export default class ApprovalSheetSizeInvalid extends ArtImageSizeCheck {
    readonly definition: CheckDefinition = {
        group: ArtChecks.GROUP,
        number: ArtChecks.APPROVAL_SHEET_SIZE_INVALID,
        slug: "approval-sheet-size-invalid",
        severity: "error",
        description:
            "Approval sheet is not " +
            ArtLimits.APPROVAL_SHEET_WIDTH +
            " by " +
            ArtLimits.APPROVAL_SHEET_HEIGHT +
            ", or " +
            ArtLimits.COMPANION_APPROVAL_SHEET_WIDTH +
            " by " +
            ArtLimits.COMPANION_APPROVAL_SHEET_HEIGHT +
            " for a companion",
        contentTypes: ["persona"],
    };

    protected selects(entry: ClassifiedArtFile): boolean {
        return entry.role === "approval_sheet";
    }

    private static size(kind: ArtNameKind): readonly [number, number] {
        if (kind === "companion") {
            return [ArtLimits.COMPANION_APPROVAL_SHEET_WIDTH, ArtLimits.COMPANION_APPROVAL_SHEET_HEIGHT];
        }

        return [ArtLimits.APPROVAL_SHEET_WIDTH, ArtLimits.APPROVAL_SHEET_HEIGHT];
    }

    protected sizeIsValid(metadata: ImageMetadata, kind: ArtNameKind): boolean {
        const [width, height] = ApprovalSheetSizeInvalid.size(kind);

        return metadata.width === width && metadata.height === height;
    }

    protected expectedSize(kind: ArtNameKind): string {
        const [width, height] = ApprovalSheetSizeInvalid.size(kind);

        return width + " by " + height;
    }
}
