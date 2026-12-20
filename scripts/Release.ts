import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export default abstract class Release {
    private static readonly SYNC_OPTION = "--sync";
    private static readonly CHECK_OPTION = "--check";
    private static readonly USAGE = "Usage: npm run release | npm run release -- --check <tag> | npm run release -- --sync";
    private static readonly ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
    private static readonly PACKAGE_FILE = "package.json";
    private static readonly LOCK_FILE = "package-lock.json";
    private static readonly MAIN_FILE = path.join("src", "Main.ts");
    private static readonly README_FILE = "README.md";
    private static readonly CHANGELOG_FILE = "CHANGELOG.md";
    private static readonly MAIN_VERSION = /(TOOL_VERSION = ")([^"]+)(")/;
    private static readonly README_VERSION = /(@sprightgames\/spyglass@)([^/]+)(\/schema\/)/;
    private static readonly CHANGELOG_VERSION = /^## \[([^\]]+)\]/m;
    private static readonly TAG_PREFIX = "v";
    private static readonly REMOTE = "origin";
    private static readonly BRANCH = "main";

    static async main(): Promise<void> {
        const [option, target] = process.argv.slice(2);

        if (option === undefined) {
            Release.tag();
            return;
        }

        if (option === Release.SYNC_OPTION) {
            Release.sync();
            return;
        }

        if (option === Release.CHECK_OPTION && target !== undefined) {
            Release.check(target);
            process.stdout.write(target + " matches every version in the repository\n");
            return;
        }

        throw new Error(Release.USAGE);
    }

    private static sync(): void {
        const version = Release.packageVersion();

        Release.replaceVersion(Release.MAIN_FILE, Release.MAIN_VERSION, version);
        Release.replaceVersion(Release.README_FILE, Release.README_VERSION, version);
    }

    private static check(tag: string): void {
        const expected = tag.startsWith(Release.TAG_PREFIX) ? tag.slice(Release.TAG_PREFIX.length) : tag;
        const lock = JSON.parse(Release.read(Release.LOCK_FILE)) as { version?: string; packages?: Record<string, { version?: string }> };
        const found: readonly [string, string | undefined][] = [
            [Release.PACKAGE_FILE, Release.packageVersion()],
            [Release.LOCK_FILE, lock.version],
            [Release.LOCK_FILE + ' packages[""]', lock.packages?.[""]?.version],
            [Release.MAIN_FILE, Release.MAIN_VERSION.exec(Release.read(Release.MAIN_FILE))?.[2]],
            [Release.README_FILE, Release.README_VERSION.exec(Release.read(Release.README_FILE))?.[2]],
            [Release.CHANGELOG_FILE + " top heading", Release.CHANGELOG_VERSION.exec(Release.read(Release.CHANGELOG_FILE))?.[1]],
        ];
        const problems = found.filter(([, version]) => version !== expected).map(([file, version]) => file + " has " + String(version));

        if (problems.length > 0) {
            throw new Error("Tag " + tag + " expects version " + expected + ", but " + problems.join(", "));
        }
    }

    private static tag(): void {
        const tag = Release.TAG_PREFIX + Release.packageVersion();

        Release.git("fetch", Release.REMOTE, Release.BRANCH, "--tags");

        if (Release.git("status", "--porcelain") !== "") {
            throw new Error("The working tree has uncommitted changes");
        }

        if (Release.git("rev-parse", "HEAD") !== Release.git("rev-parse", Release.REMOTE + "/" + Release.BRANCH)) {
            throw new Error(
                "HEAD is not " + Release.REMOTE + "/" + Release.BRANCH + ". Merge the release and pull " + Release.BRANCH + " first"
            );
        }

        Release.check(tag);

        if (Release.git("tag", "--list", tag) !== "" || Release.git("ls-remote", "--tags", Release.REMOTE, tag) !== "") {
            throw new Error("Tag " + tag + " already exists");
        }

        Release.git("tag", tag);
        Release.git("push", Release.REMOTE, tag);
        process.stdout.write("Pushed " + tag + ". The Publish workflow publishes it to npm\n");
    }

    private static packageVersion(): string {
        const version = (JSON.parse(Release.read(Release.PACKAGE_FILE)) as { version?: unknown }).version;

        if (typeof version !== "string") {
            throw new Error(Release.PACKAGE_FILE + " has no version");
        }

        return version;
    }

    private static replaceVersion(file: string, pattern: RegExp, version: string): void {
        const text = Release.read(file);

        if (!pattern.test(text)) {
            throw new Error(file + " has no version to replace");
        }

        fs.writeFileSync(path.join(Release.ROOT, file), text.replace(pattern, "$1" + version + "$3"));
    }

    private static read(file: string): string {
        return fs.readFileSync(path.join(Release.ROOT, file), "utf8");
    }

    private static git(...args: string[]): string {
        return execFileSync("git", args, { cwd: Release.ROOT, encoding: "utf8" }).trim();
    }
}

await Release.main();
