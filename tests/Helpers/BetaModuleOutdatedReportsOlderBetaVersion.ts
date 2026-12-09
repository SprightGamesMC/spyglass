import type { Finding } from "../../src/Types/CheckTypes.js";
import type { FixtureFiles } from "../Types/Core/FixtureTypes.js";
import type { BetaModuleCase } from "../Types/BetaModuleOutdatedReportsOlderBetaVersionTypes.js";
import BetaModuleOutdated from "../../src/Checks/Script/BetaModuleOutdated.js";
import ModelFixture from "./Core/ModelFixture.js";

export default abstract class BetaModuleOutdatedReportsOlderBetaVersion {
    static readonly ID = "SCRIPT/501";
    static readonly SERVER_MODULE = "@minecraft/server";
    static readonly PACK_ROOT = "BP";
    static readonly NESTED_PACK_ROOT = "World/behavior_packs/BP";
    static readonly BETA_TAG = "2.1.0-beta.10.30.20-stable";
    static readonly CASES: readonly BetaModuleCase[] = [
        {
            name: "@minecraft/server 2.1.0-beta has the version number of the current beta 2.1.0-beta.10.30.20-stable",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: BetaModuleOutdatedReportsOlderBetaVersion.SERVER_MODULE,
            version: "2.1.0-beta",
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: false,
        },
        {
            name: "@minecraft/server 2.1.0-beta.10.30.20-stable equals the current beta",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: BetaModuleOutdatedReportsOlderBetaVersion.SERVER_MODULE,
            version: BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG,
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: false,
        },
        {
            name: "@minecraft/server 2.1.1-beta has a different version number than the current beta 2.1.10-beta.10.30.20-stable",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: BetaModuleOutdatedReportsOlderBetaVersion.SERVER_MODULE,
            version: "2.1.1-beta",
            betaModuleVersions: { "@minecraft/server": "2.1.10-beta.10.30.20-stable" },
            expectFinding: true,
        },
        {
            name: "constructor 1.0.0-beta is a module name with no known current beta",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: "constructor",
            version: "1.0.0-beta",
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: false,
        },
        {
            name: "@minecraft/server 1.8.0 has no -beta so it is not a beta dependency",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: BetaModuleOutdatedReportsOlderBetaVersion.SERVER_MODULE,
            version: "1.8.0",
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: false,
        },
        {
            name: "@minecraft/unknown 1.0.0-beta has no known current beta to compare against",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: "@minecraft/unknown",
            version: "1.0.0-beta",
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: false,
        },
        {
            name: "@minecraft/server 2.0.0-beta is older than the current beta 2.1.0-beta.10.30.20-stable",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.PACK_ROOT,
            moduleName: BetaModuleOutdatedReportsOlderBetaVersion.SERVER_MODULE,
            version: "2.0.0-beta",
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: true,
        },
        {
            name: "@minecraft/server 2.0.0-beta in a pack nested in a world is reported once",
            packRoot: BetaModuleOutdatedReportsOlderBetaVersion.NESTED_PACK_ROOT,
            moduleName: BetaModuleOutdatedReportsOlderBetaVersion.SERVER_MODULE,
            version: "2.0.0-beta",
            betaModuleVersions: { "@minecraft/server": BetaModuleOutdatedReportsOlderBetaVersion.BETA_TAG },
            expectFinding: true,
        },
    ];

    static async run(entry: BetaModuleCase): Promise<Finding[]> {
        const manifest = ModelFixture.behaviorManifest({
            dependencies: [{ module_name: entry.moduleName, version: entry.version }],
        });
        const files: Record<string, FixtureFiles[string]> = { [entry.packRoot + "/manifest.json"]: manifest };

        if (entry.packRoot === BetaModuleOutdatedReportsOlderBetaVersion.NESTED_PACK_ROOT) {
            files["World/manifest.json"] = ModelFixture.worldTemplateManifest();
        }

        return ModelFixture.findings(new BetaModuleOutdated(), files, { betaModuleVersions: entry.betaModuleVersions });
    }
}
