// Stages one package for publication (UI-16, UI-18, UI-19): copies it to a folder, writes the
// version, replaces the fields npm does not apply by itself and checks what must hold. Run as
// `bun scripts/stage-package.ts <package> <version> <out-dir>` where <package> is the folder of
// `packages/` (ui, icons, font, shaders). `npm publish <out-dir>` then publishes that folder as it is.
//
// - `publishConfig` fields (exports, main, types...) replace the workspace ones: npm does not
//   do it, bun and pnpm do (StackForge DEC-0122 saw it).
// - `workspace:*` on another package of the kit becomes the exact version of that package's last
//   release (tag `<package>-vX.Y.Z`): a package that was never released stops the staging.
// - The version is written here: the repository keeps 0.0.0, a release is a tag, not a commit.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const KIT = ["ui", "icons", "font", "shaders"];
const SEMVER = /^\d+\.\d+\.\d+$/;

export function lastVersion(pkg: string, tags: string[]): string | undefined {
  const prefix = `${pkg}-v`;
  return tags
    .filter((tag) => tag.startsWith(prefix) && SEMVER.test(tag.slice(prefix.length)))
    .map((tag) => tag.slice(prefix.length))
    .sort((a, b) => {
      const [x, y] = [a, b].map((v) => v.split(".").map(Number));
      return (
        (x?.[0] ?? 0) - (y?.[0] ?? 0) ||
        (x?.[1] ?? 0) - (y?.[1] ?? 0) ||
        (x?.[2] ?? 0) - (y?.[2] ?? 0)
      );
    })
    .at(-1);
}

type Manifest = Record<string, unknown> & {
  name: string;
  publishConfig?: Record<string, unknown>;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
};

export function stageManifest(
  manifest: Manifest,
  version: string,
  released: (pkg: string) => string | undefined,
): Manifest {
  if (!SEMVER.test(version)) throw new Error(`the version is X.Y.Z, without the v: ${version}`);
  const out: Manifest = { ...manifest, version };
  delete out.private;
  Object.assign(out, manifest.publishConfig);
  delete out.publishConfig;
  out.publishConfig = { access: "public" };
  delete out.devDependencies;
  for (const field of ["dependencies", "peerDependencies"] as const) {
    const deps = manifest[field];
    if (!deps) continue;
    out[field] = Object.fromEntries(
      Object.entries(deps).map(([name, range]) => {
        if (!range.startsWith("workspace:")) return [name, range];
        const short = name.replace(/^@forgeron\//, "");
        if (!name.startsWith("@forgeron/") || !KIT.includes(short)) {
          throw new Error(`${manifest.name} depends on ${name} (${range}), which is not published`);
        }
        const v = released(short);
        if (!v) {
          throw new Error(
            `${manifest.name} needs ${name}, which has no release yet: release ${short} first (tag ${short}-vX.Y.Z)`,
          );
        }
        return [name, v];
      }),
    );
  }
  return out;
}

if (import.meta.main) {
  const [pkg, version, outDir] = process.argv.slice(2);
  if (!pkg || !version || !outDir || !KIT.includes(pkg)) {
    console.error(`usage: bun scripts/stage-package.ts <${KIT.join("|")}> <X.Y.Z> <out-dir>`);
    process.exit(2);
  }
  const src = join(root, "packages", pkg);
  const manifest = JSON.parse(await readFile(join(src, "package.json"), "utf8")) as Manifest;
  const tags = Bun.spawnSync(["git", "tag", "--list", "*-v*"], { cwd: root })
    .stdout.toString()
    .split("\n");
  const staged = stageManifest(manifest, version, (p) => lastVersion(p, tags));
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await cp(src, outDir, {
    recursive: true,
    filter: (path) => !path.includes("node_modules"),
  });
  await cp(join(root, "LICENSE"), join(outDir, "LICENSE"));
  await writeFile(join(outDir, "package.json"), `${JSON.stringify(staged, null, 2)}\n`);
  console.log(`staged ${manifest.name}@${version} in ${outDir}`);
}
