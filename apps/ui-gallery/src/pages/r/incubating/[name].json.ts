import type { APIRoute, GetStaticPaths } from "astro";
import { entries, registryFor } from "../../../lib/shadcn/registry";

// The incubating blocks (UI-37): outside semver, so served apart from the stable items:
// `npx shadcn add https://ui.forgeron.sh/r/incubating/<name>.json`.
export const getStaticPaths: GetStaticPaths = () =>
  entries.filter((e) => e.status === "incubating").map((e) => ({ params: { name: e.slug } }));

export const GET: APIRoute = ({ params, site }) => {
  const item = registryFor(site).items.get(String(params.name));
  if (!item || item.meta?.status !== "incubating") {
    return new Response("Not found", { status: 404 });
  }
  return new Response(JSON.stringify(item, null, 2), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
