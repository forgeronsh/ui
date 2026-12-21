// Builds the shadcn registry of the kit: one JSON per item in `apps/ui-gallery/public/r/`, served on
// https://ui.forgeron.sh/r/<name>.json, so that `bunx shadcn add @forgeron/button` (or the URL) copies
// the source of a component into a project, next to the code that uses it.
//
//   bun scripts/registry.ts [out-dir]
//
// The layout of `packages/ui/src` is kept under `components/forgeron/` (relative imports stay valid):
// every component is an item with its own files, the local files it imports as `registryDependencies`,
// the npm packages as `dependencies`. `forgeron-styles` holds the CSS, the tokens and the fonts (inlined
// as data URIs: a registry file is text), `forgeron` is the whole kit in one install.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, relative, posix } from "node:path";

const root = join(import.meta.dirname, "..");
const src = join(root, "packages/ui/src");
const tokens = join(root, "packages/ui/tokens");
const SITE = process.env.REGISTRY_URL ?? "https://ui.forgeron.sh";
const TARGET = "components/forgeron";
const SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";

/** The kit's own packages are not on npm yet: their release tarballs install the same way. */
const KIT_PACKAGES: Record<string, string> = {
  "@forgeron/icons":
    "https://github.com/forgeronsh/icons/releases/download/v0.2.1/forgeron-icons-0.2.1.tgz",
  "@forgeron/font":
    "https://github.com/forgeronsh/font/releases/download/v0.4.0/forgeron-font-0.4.0.tgz",
  "@forgeron/shaders":
    "https://github.com/forgeronsh/ui/releases/download/shaders-v0.1.0/forgeron-shaders-0.1.0.tgz",
};

export interface RegistryFile {
  path: string;
  type: string;
  target: string;
  content?: string;
}

export interface RegistryItem {
  $schema?: string;
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: RegistryFile[];
  docs?: string;
  meta?: Record<string, unknown>;
}

const TEST = /\.test\.tsx?$/;
const IMPORT = /(?:import|export)\s+(?:type\s+)?(?:[^"';]*?\s+from\s+)?["']([^"']+)["']/g;

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

const slash = (path: string) => path.split("\\").join("/");

/** The package name of a bare specifier: `@base-ui/react/menu` is `@base-ui/react`. */
function packageOf(specifier: string): string {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : (parts[0] ?? specifier);
}

/** The item name: the file's name; a block keeps its folder's name only when another file has the same. */
function itemName(rel: string): string {
  const base = strip(rel).split("/").join("-");
  return base.startsWith("blocks-") ? base.slice("blocks-".length) : base;
}

const strip = (name: string) => name.replace(/\.(tsx?|css)$/, "");

interface Source {
  /** Path relative to src, e.g. `blocks/workspace.tsx`. */
  rel: string;
  /** Item name: the path without extension, `/` as `-`. */
  name: string;
  code: string;
  localImports: string[];
  packages: string[];
  exports: string[];
}

async function readSource(rel: string, deps: Record<string, string>): Promise<Source> {
  const code = await readFile(join(src, rel), "utf8");
  const localImports: string[] = [];
  const packages = new Set<string>();
  for (const match of code.matchAll(IMPORT)) {
    const specifier = match[1] ?? "";
    if (specifier.startsWith(".")) {
      const resolved = posix.normalize(posix.join(posix.dirname(rel), specifier));
      localImports.push(resolved);
    } else if (
      !["react", "react-dom"].includes(packageOf(specifier)) &&
      !specifier.startsWith("node:")
    ) {
      packages.add(packageOf(specifier));
    }
  }
  const exports = [
    ...code.matchAll(/^export\s+(?:declare\s+)?(?:function|const|class)\s+(\w+)/gm),
  ].map((m) => m[1] ?? "");
  return {
    rel,
    name: itemName(rel),
    code,
    localImports,
    packages: [...packages].map((pkg) => {
      const version = KIT_PACKAGES[pkg] ?? deps[pkg];
      if (!version)
        throw new Error(`${rel} imports ${pkg}, which has no version in packages/ui/package.json`);
      return `${pkg}@${version}`;
    }),
    exports,
  };
}

function titleOf(name: string): string {
  const words = name.split("-").join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** The gallery's one-line summary of the entry that imports one of the file's exports. */
function describe(
  source: Source,
  entries: ReadonlyArray<{ summary: string; imports: ReadonlyArray<string> }>,
): string {
  const entry = entries.find((candidate) =>
    candidate.imports.some((name) => source.exports.includes(name)),
  );
  if (entry) return entry.summary;
  const names = source.exports.filter((name) => /^[A-Z]/.test(name)).join(", ");
  return names
    ? `${titleOf(source.name)} of the Forgeron kit: ${names}.`
    : `${titleOf(source.name)} of the Forgeron kit.`;
}

/** The faces come from @forgeron/font: its stylesheet replaces `@import "@forgeron/font/fonts.css"`, with each file inlined. */
const FONT_IMPORT = '@import "@forgeron/font/fonts.css";';
const fontPackage = join(root, "packages/ui/node_modules/@forgeron/font");

async function fontDataUri(path: string): Promise<string> {
  const bytes = await readFile(path);
  const mime = path.endsWith(".woff2") ? "font/woff2" : "font/otf";
  const format = path.endsWith(".woff2") ? "woff2" : "opentype";
  return `url("data:${mime};base64,${bytes.toString("base64")}") format("${format}")`;
}

/** A stylesheet whose `url(...)` of a font points into a fonts folder: inline it. */
async function inlineFonts(css: string, base: string): Promise<string> {
  const pattern = /url\("([^"]*fonts\/[^"]+)"\)\s*format\("[^"]+"\)/g;
  let out = "";
  let last = 0;
  for (const match of css.matchAll(pattern)) {
    out += css.slice(last, match.index);
    out += await fontDataUri(join(base, match[1] ?? ""));
    last = (match.index ?? 0) + match[0].length;
  }
  return out + css.slice(last);
}

/** The font import of tokens.css, replaced by the @font-face rules of @forgeron/font with data URIs. */
async function withFontFaces(css: string): Promise<string> {
  const faces = await readFile(join(fontPackage, "fonts.css"), "utf8");
  const rules = (await inlineFonts(faces, fontPackage)).replace(/^\/\*[\s\S]*?\*\/\s*/, "").trim();
  return css.replace(FONT_IMPORT, rules);
}

export async function buildRegistry(): Promise<RegistryItem[]> {
  const pkg = JSON.parse(await readFile(join(root, "packages/ui/package.json"), "utf8")) as {
    dependencies: Record<string, string>;
  };
  const deps = pkg.dependencies;
  const files = (await walk(src)).map((path) => slash(relative(src, path)));
  const ts = files.filter((f) => /\.tsx?$/.test(f) && !TEST.test(f) && f !== "index.ts");
  const css = files.filter((f) => f.endsWith(".css")).sort();

  const sources = new Map<string, Source>();
  for (const rel of ts) sources.set(strip(rel), await readSource(rel, deps));
  const names = [...sources.values()].map((source) => source.name);
  const clash = names.find((name, i) => names.indexOf(name) !== i);
  if (clash) throw new Error(`two files give the registry item "${clash}"`);

  const { atoms, blocks } = await import("../apps/ui-gallery/src/registry");
  const entries = [...atoms, ...blocks];
  const url = (name: string) => `${SITE}/r/${name}.json`;
  const items: RegistryItem[] = [];

  // Styles: the tokens, the fonts and every sheet of the kit, with one entry file.
  const styleFiles: RegistryFile[] = [];
  const tokensCss = await readFile(join(tokens, "tokens.css"), "utf8");
  styleFiles.push({
    path: "packages/ui/tokens/tokens.css",
    type: "registry:file",
    target: `${TARGET}/tokens.css`,
    content: await withFontFaces(tokensCss),
  });
  for (const rel of css) {
    let content = await readFile(join(src, rel), "utf8");
    if (rel === "styles.css") content = content.replace('"../tokens/tokens.css"', '"./tokens.css"');
    content = await inlineFonts(content, src);
    styleFiles.push({
      path: `packages/ui/src/${rel}`,
      type: "registry:file",
      target: `${TARGET}/${rel}`,
      content,
    });
  }
  items.push({
    $schema: SCHEMA,
    name: "forgeron-styles",
    type: "registry:style",
    title: "Forgeron styles",
    description:
      "The Trame tokens (light and dark), the fonts and the stylesheets of every component. Import components/forgeron/styles.css once, at the root of the app.",
    files: styleFiles,
    docs: `Import "@/${TARGET}/styles.css" once (the entry of your app). Dark is the default theme; data-theme="light" on <html> gives the light one.`,
  });

  // Components, blocks and their helpers: one item per file.
  for (const [key, source] of sources) {
    const registryDependencies = [
      ...new Set(
        source.localImports
          .map((spec) =>
            sources.has(spec) ? spec : sources.has(`${spec}/index`) ? `${spec}/index` : undefined,
          )
          .filter((spec): spec is string => spec !== undefined && spec !== key)
          .map((spec) => url(sources.get(spec)?.name ?? spec)),
      ),
    ];
    const isBlock = source.rel.startsWith("blocks/");
    const isHelper =
      /^(cx|part|icon|format|dates|hooks\/|.*-model\.ts|glyph-motion\.ts|skeleton-shimmer\.ts|blueprint-scenes\.ts)/.test(
        source.rel,
      );
    items.push({
      $schema: SCHEMA,
      name: source.name,
      type: isBlock ? "registry:block" : isHelper ? "registry:lib" : "registry:ui",
      title: titleOf(source.name),
      description: describe(source, entries),
      dependencies: source.packages.length > 0 ? source.packages : undefined,
      registryDependencies: [url("forgeron-styles"), ...registryDependencies].filter(
        (dep, i, all) => all.indexOf(dep) === i,
      ),
      files: [
        {
          path: `packages/ui/src/${source.rel}`,
          type: isBlock ? "registry:block" : isHelper ? "registry:lib" : "registry:ui",
          target: `${TARGET}/${source.rel}`,
          content: source.code,
        },
      ],
      meta: { exports: source.exports, import: `${TARGET}/${strip(source.rel)}` },
    });
  }

  // The whole kit in one go.
  items.push({
    $schema: SCHEMA,
    name: "forgeron",
    type: "registry:block",
    title: "Forgeron kit",
    description: "Every component, block and stylesheet of the Forgeron kit.",
    registryDependencies: items
      .filter((item) => item.name !== "forgeron")
      .map((item) => url(item.name)),
    files: [],
  });
  return items;
}

/** The index shadcn reads: items without the content of their files. */
export function indexOf(items: RegistryItem[]): object {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "forgeron",
    homepage: SITE,
    items: items.map((item) => ({
      ...item,
      $schema: undefined,
      files: item.files.map(({ content: _content, ...file }) => file),
    })),
  };
}

export async function writeRegistry(out: string): Promise<number> {
  const items = await buildRegistry();
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  for (const item of items) await writeFile(join(out, `${item.name}.json`), JSON.stringify(item));
  await writeFile(join(out, "registry.json"), JSON.stringify(indexOf(items), null, 2));
  return items.length;
}

if (import.meta.main) {
  const out = process.argv[2] ?? join(root, "apps/ui-gallery/public/r");
  const count = await writeRegistry(out);
  console.log(`registry: ${count} items in ${out}`);
}
