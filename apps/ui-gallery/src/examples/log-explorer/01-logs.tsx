import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  FilterIcon,
  Search01Icon,
} from "@forgeron/icons";
import { Checkbox, Icon, IconButton } from "@forgeron/ui";
import { useState } from "react";

type Level = "info" | "warn" | "error";
interface Line {
  id: number;
  /** Minutes ago. */
  ago: number;
  level: Level;
  app: string;
  status: string;
  route: string;
  msg: string;
  ms: number;
}

const SPAN = 120;
const BUCKETS = 24;
const APPS = ["crm", "planning", "purchasing", "helpdesk"];
const ROUTES = ["GET /deals", "POST /requests", "GET /week", "POST /conversations/:id/reply"];
const WORDS: Record<Level, ReadonlyArray<string>> = {
  info: ["Request served", "Page rendered", "Mail queued", "Session renewed"],
  warn: ["Slow query on deals", "Retrying the mail provider", "Page above its size budget"],
  error: ["Permission mail.send refused", "Timeout calling the calendar", "Row not found"],
};

// The same sample on every render: a small seeded generator instead of Math.random.
function sample(): Line[] {
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 180 }, (_, id) => {
    const r = rnd();
    const burst = id > 120 && id < 140;
    const level: Level =
      r > (burst ? 0.55 : 0.93) ? (r > 0.97 || burst ? "error" : "warn") : "info";
    const pick = <T,>(xs: ReadonlyArray<T>) => xs[Math.floor(rnd() * xs.length)] as T;
    return {
      id,
      ago: Math.round((burst ? 40 + rnd() * 10 : rnd() * SPAN) * 10) / 10,
      level,
      app: burst ? "purchasing" : pick(APPS),
      status: level === "error" ? "5xx" : level === "warn" ? "4xx" : "2xx",
      route: pick(ROUTES),
      msg: pick(WORDS[level]),
      ms: Math.round(8 + rnd() * (level === "info" ? 120 : 900)),
    };
  }).sort((a, b) => a.ago - b.ago);
}

const ALL = sample();

const FACETS: ReadonlyArray<{ key: "level" | "app" | "status"; label: string }> = [
  { key: "level", label: "Level" },
  { key: "app", label: "App" },
  { key: "status", label: "Status" },
];
const LEVELS: ReadonlyArray<Level> = ["info", "warn", "error"];
const at = (ago: number) => {
  const m = 14 * 60 + 30 - Math.round(ago);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

export default function Logs() {
  const all = ALL;
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<ReadonlyArray<[keyof Line, string]>>([]);
  const [win, setWin] = useState<[number, number] | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);

  const has = (k: keyof Line, v: string) => filters.some(([a, b]) => a === k && b === v);
  const toggle = (k: keyof Line, v: string) =>
    setFilters((f) => (has(k, v) ? f.filter(([a, b]) => !(a === k && b === v)) : [...f, [k, v]]));
  // A facet counts what the other filters let through, so its own values stay choosable.
  const pass = (l: Line, skip?: keyof Line) =>
    FACETS.every(({ key }) => {
      const vs = filters.filter(([k]) => k === key && k !== skip).map(([, v]) => v);
      return vs.length === 0 || vs.includes(String(l[key]));
    }) &&
    (!q || `${l.msg} ${l.route} ${l.app}`.toLowerCase().includes(q.toLowerCase()));
  const shown = all.filter((l) => pass(l) && (!win || (l.ago <= win[0] && l.ago > win[1])));

  const step = SPAN / BUCKETS;
  const bars = Array.from({ length: BUCKETS }, (_, i) => {
    const hi = SPAN - i * step;
    const lo = hi - step;
    const n = { info: 0, warn: 0, error: 0 };
    for (const l of all) if (pass(l) && l.ago <= hi && l.ago > lo) n[l.level] += 1;
    return { hi, lo, n, total: n.info + n.warn + n.error };
  });
  const max = Math.max(1, ...bars.map((b) => b.total));

  return (
    <div className="fg-logs fg-frame">
      <aside className="fg-logs-side" aria-label="Fields">
        {FACETS.map((f) => {
          const counts = new Map<string, number>();
          for (const l of all)
            if (pass(l, f.key)) counts.set(l[f.key], (counts.get(l[f.key]) ?? 0) + 1);
          return (
            <section key={f.key}>
              <b>{f.label}</b>
              {[...counts]
                .sort((a, b) => b[1] - a[1])
                .map(([v, n]) => (
                  <span key={v} className="fg-logs-val">
                    <Checkbox label={v} checked={has(f.key, v)} onChange={() => toggle(f.key, v)} />
                    <span className="fg-mono fg-faint">{n}</span>
                  </span>
                ))}
            </section>
          );
        })}
      </aside>

      <div className="fg-logs-main">
        <div className="fg-logs-q">
          <Icon icon={Search01Icon} size={12} variant="mono" />
          {filters.map(([k, v]) => (
            <span key={k + v} className="fg-logs-chip">
              <span className="fg-faint">{k}</span>=<b>{v}</b>
              <button type="button" aria-label={`Remove ${k} ${v}`} onClick={() => toggle(k, v)}>
                <Icon icon={Cancel01Icon} size={10} variant="mono" />
              </button>
            </span>
          ))}
          {win ? (
            <span className="fg-logs-chip">
              <span className="fg-faint">time</span>=
              <b>
                {at(win[0])} to {at(win[1])}
              </b>
              <button
                type="button"
                aria-label="Remove the time window"
                onClick={() => setWin(null)}
              >
                <Icon icon={Cancel01Icon} size={10} variant="mono" />
              </button>
            </span>
          ) : null}
          <input
            aria-label="Search the logs"
            placeholder={filters.length || win ? "Add words" : "Search messages, routes, apps"}
            value={q}
            onChange={(e) => setQ(e.currentTarget.value)}
          />
        </div>

        <div className="fg-logs-hist">
          <span className="fg-b-row">
            <b className="fg-mono">{shown.length}</b>
            <span className="fg-faint">lines, last 2 hours</span>
            <span className="fg-sp fg-logs-legend">
              {LEVELS.map((l) => (
                <span key={l} data-level={l}>
                  <i />
                  {l}
                </span>
              ))}
            </span>
          </span>
          <div className="fg-logs-bars" onMouseLeave={() => setHover(null)}>
            {bars.map((b, i) => {
              const inside = win !== null && b.hi <= win[0] && b.lo >= win[1];
              return (
                <button
                  key={i}
                  type="button"
                  data-dim={(win !== null && !inside) || undefined}
                  aria-label={`${at(b.hi)} to ${at(b.lo)}: ${b.total} lines`}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onClick={() => setWin(inside ? null : [b.hi, b.lo])}
                >
                  <span style={{ height: `${(b.total / max) * 100}%` }}>
                    {LEVELS.map((l) =>
                      b.n[l] ? <i key={l} data-level={l} style={{ flexGrow: b.n[l] }} /> : null,
                    )}
                  </span>
                </button>
              );
            })}
            {hover !== null && bars[hover] ? (
              <span className="fg-logs-tip" style={{ left: `${((hover + 0.5) / BUCKETS) * 100}%` }}>
                <b>
                  {at(bars[hover].hi)} to {at(bars[hover].lo)}
                </b>
                {LEVELS.map((l) => (
                  <span key={l} data-level={l}>
                    <i />
                    {l}
                    <span className="fg-mono">{bars[hover]?.n[l]}</span>
                  </span>
                ))}
                <span className="fg-faint">Click to zoom in</span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="fg-logs-rows" role="list">
          {shown.slice(0, 40).map((l) => (
            <div key={l.id} role="listitem" className="fg-logs-row" data-level={l.level}>
              <button
                type="button"
                className="fg-logs-line"
                aria-expanded={open === l.id}
                onClick={() => setOpen(open === l.id ? null : l.id)}
              >
                <Icon
                  icon={open === l.id ? ArrowDown01Icon : ArrowRight01Icon}
                  size={10}
                  variant="mono"
                />
                <span className="fg-mono fg-faint">{at(l.ago)}</span>
                <span className="fg-logs-lv">{l.level}</span>
                <span className="fg-mono">{l.app}</span>
                <span className="fg-grow">{l.msg}</span>
                <span className="fg-mono fg-faint">{l.ms} ms</span>
              </button>
              {open === l.id ? (
                <dl className="fg-logs-kv">
                  {(
                    [
                      ["level", l.level, true],
                      ["app", l.app, true],
                      ["status", l.status, true],
                      ["route", l.route, false],
                      ["duration", `${l.ms} ms`, false],
                    ] as const
                  ).map(([k, v, facet]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="fg-mono">{v}</dd>
                      {facet ? (
                        <IconButton
                          icon={FilterIcon}
                          size="sm"
                          label={`Filter on ${k} ${v}`}
                          onClick={() => has(k, v) || toggle(k, v)}
                        />
                      ) : (
                        <span />
                      )}
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          ))}
          {shown.length === 0 ? <p className="fg-faint fg-logs-none">No line matches.</p> : null}
        </div>
      </div>
    </div>
  );
}
