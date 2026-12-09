import type { ArtNameKind, ClassifiedArtFile } from "../../Types/ArtTypes.js";
import type { CheckContext, Finding } from "../../Types/CheckTypes.js";
import type { ImageMetadata } from "../../Types/LoaderTypes.js";
import PersonaIdentifierLoader from "../../Loaders/PersonaIdentifierLoader.js";
import Check from "../Check.js";
import ArtFileRoles from "./ArtFileRoles.js";
import ArtImages from "./ArtImages.js";

export default abstract class ArtImageSizeCheck extends Check {
    async run(context: CheckContext): Promise<Finding[]> {
        const kind = ArtFileRoles.nameKind(await PersonaIdentifierLoader.load(context));
        const findings: Finding[] = [];

        for (const entry of ArtFileRoles.classifyAll(context.model)) {
            if (!this.selects(entry)) {
                continue;
            }

            const metadata = await ArtImages.read(context.loaders, entry.file);

            if (metadata === undefined || this.sizeIsValid(metadata, kind)) {
                continue;
            }

            findings.push(
                this.finding("Size is " + ArtImages.describeSize(metadata) + ", expected " + this.expectedSize(kind), entry.file.path)
            );
        }

        return findings;
    }

    protected abstract selects(entry: ClassifiedArtFile): boolean;

    protected abstract sizeIsValid(metadata: ImageMetadata, kind: ArtNameKind): boolean;

    protected abstract expectedSize(kind: ArtNameKind): string;
}
