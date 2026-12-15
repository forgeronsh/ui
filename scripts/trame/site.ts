// The Trame sites (apps/trame-gallery, apps/trame-tickets) are plain HTML, CSS and JS: no bundler.
// A site is its own folder laid over the kit of `@forgeron/trame` (packages/trame/src), so its
// pages load `kit.css`, `fx.js`... by a relative path, as the kit was delivered.
//   bun scripts/trame/site.ts build <site dir>   writes <site dir>/dist
//   bun scripts/trame/site.ts dev <site dir>     serves the folder over the kit, no build
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const kit = resolve(import.meta.dirname, "..", "..", "packages", "trame", "src");
// What a site folder holds that is not part of the site.
const skip = new Set(["dist", "node_modules", "moon.yml", "package.json", "README.md"]);

const [mode, dir] = process.argv.slice(2);
if ((mode !== "build" && mode !== "dev") || !dir) {
  console.error("usage: bun scripts/trame/site.ts build|dev <site dir>");
  process.exit(2);
}
const site = resolve(dir);

if (mode === "build") {
  const dist = join(site, "dist");
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
  await cp(kit, dist, { recursive: true });
  for (const name of await readdir(site)) {
    if (!skip.has(name)) await cp(join(site, name), join(dist, name), { recursive: true });
  }
  console.log(`trame: ${dist}`);
} else {
  const types: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".otf": "font/otf",
  };
  const port = Number(process.env.PORT ?? 5181);
  Bun.serve({
    port,
    async fetch(request) {
      const path = normalize(decodeURIComponent(new URL(request.url).pathname)).replace(/^\/+/, "");
      const name = path === "" ? "index.html" : path;
      if (name.startsWith("..")) return new Response("Not found", { status: 404 });
      for (const root of [site, kit]) {
        const file = Bun.file(join(root, name));
        if (await file.exists()) {
          const type = types[extname(name)] ?? "application/octet-stream";
          return new Response(file, { headers: { "content-type": type } });
        }
      }
      return new Response("Not found", { status: 404 });
    },
  });
  console.log(`trame: http://localhost:${port}`);
}
