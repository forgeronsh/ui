// The shape of a tool's manifest, as far as the architecture diagram reads it. The manifest
// package of StackForge derives it from its schema; `ui` does not depend on that package, so the
// type is written here, key for key, as it was at forgeronsh/stackforge@0614c040.
export type Interface = "mcp" | "api" | "cli" | "web";

type JsonObject = { type: "object"; [key: string]: unknown };

interface Action {
  description: string;
  access: string;
  input: JsonObject;
  output?: Record<string, unknown>;
  confirm: boolean;
  cli: { args: string[] };
  http: { method: "GET" | "POST" };
  interfaces: Interface[];
  rateLimit?: { per: "user" | "tool"; max: number; window: string };
}

interface View {
  title: string;
  path: string;
  access: string;
  params?: JsonObject;
  entry?: string;
}

interface Job {
  cron: string;
  timezone?: string;
  description?: string;
}

interface EventHandler {
  event: string;
  mode: "sync" | "queue";
}

interface Profile {
  label?: string;
  grants: string[];
  default?: boolean;
}

interface Connector {
  type: string;
  mode: "delegated" | "application";
  scopes: string[];
  why: string;
}

interface Resources {
  db?: { engine: "d1"; why?: string };
  files?: { maxSize: string; types: string[]; why?: string };
  cache?: { why?: string };
  queue?: { why?: string };
  secrets?: Record<string, { why?: string }>;
  userSecrets?: Record<string, { label: string; help?: string; why: string; kind?: string }>;
  connectors?: Record<string, Connector>;
  network?: { allow: string[]; why: string };
  directory?: { why: string; members?: boolean; avatars?: boolean; teams?: boolean };
}

type SetupField =
  | { type: "text"; label: string; help?: string; required: boolean; maxLength?: number }
  | { type: "choice"; label: string; help?: string; required: boolean; options: string[] };

interface Setup {
  fields: Record<string, SetupField>;
  check?: string;
}

interface DocFile {
  size: number;
  hash: string;
}

interface Docs {
  readme?: DocFile;
  guide?: DocFile;
  assets: { path: string; type: string; size: number; hash: string }[];
}

interface Realtime {
  channels: Record<
    string,
    {
      access: string;
      send?: string;
      presence?: boolean;
      authorize?: string;
      description?: string;
    }
  >;
}

export interface Manifest {
  name: string;
  version: string;
  forgeron?: { contract: number; sdk?: string };
  title?: string;
  description?: string;
  summary?: string;
  icon?: string;
  docs?: Docs;
  interfaces: Record<Interface, boolean>;
  profiles: Record<string, Profile>;
  actions: Record<string, Action>;
  views: Record<string, View>;
  realtime?: Realtime;
  jobs: Record<string, Job>;
  events: Record<string, EventHandler>;
  resources: Resources;
  setup?: Setup;
  uses: Record<string, string>;
  preview: { data: "seed" | "empty" | "snapshot" };
}
