import { Segmented } from "@forgeron/ui";
import { useState } from "react";

// Stacked columns: what each app spent, per day or per week. A series is ink, dither, hatching or
// outline. Click a key of the legend to hide its series; hover a column for its breakdown.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const END = Date.UTC(2026, 11, 17);
const short = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;

const SERIES = [
  { id: "tasks", name: "Tasks", fill: "fg-seg-a", key: "" },
  { id: "crm", name: "CRM", fill: "fg-seg-b", key: "fg-key-b" },
  { id: "helpdesk", name: "Helpdesk", fill: "fg-seg-c", key: "fg-key-c" },
  { id: "knowledge", name: "Knowledge", fill: "fg-seg-d", key: "fg-key-d" },
] as const;
type SeriesId = (typeof SERIES)[number]["id"];

function make(n: number, scale: number, seed: number): Record<SeriesId, number>[] {
  let s = seed;
  const next = () => ((s = (s * 16_807) % 2_147_483_647) - 1) / 2_147_483_646;
  return Array.from({ length: n }, (_, i) => {
    const wave = 1 + Math.sin(i / 2) * 0.25;
    return {
      tasks: scale * (0.42 + next() * 0.2) * wave,
      crm: scale * (0.28 + next() * 0.16) * wave,
      helpdesk: scale * (0.18 + next() * 0.14),
      knowledge: scale * (0.06 + next() * 0.06),
    };
  });
}

const VIEWS = {
  day: { n: 21, unit: 1, data: make(21, 1.6, 4), name: "per day" },
  week: { n: 12, unit: 7, data: make(12, 11, 9), name: "per week" },
} as const;
type View = keyof typeof VIEWS;

const euro = (v: number) => `€${v.toFixed(2)}`;
const H = 190;

export default function Stacked() {
  const [view, setView] = useState<View>("day");
  const [hidden, setHidden] = useState<ReadonlySet<SeriesId>>(new Set());
  const [hover, setHover] = useState<number | null>(null);
  const v = VIEWS[view];
  const visible = SERIES.filter((s) => !hidden.has(s.id));
  const totals = v.data.map((d) => visible.reduce((a, s) => a + d[s.id], 0));
  const top = Math.max(0.01, ...totals) * 1.1;
  const label = (i: number) => {
    const d = new Date(END - (v.n - 1 - i) * v.unit * 86_400_000);
    return v.unit === 1 ? short(d) : `Week of ${short(d)}`;
  };
  const sum = totals.reduce((a, b) => a + b, 0);
  const flip = hover !== null && hover > v.n / 2;

  const toggle = (id: SeriesId) =>
    setHidden((h) => {
      const next = new Set(h);
      if (next.has(id)) next.delete(id);
      else if (next.size < SERIES.length - 1) next.add(id);
      return next;
    });

  return (
    <div className="fg-charts">
      <div className="fg-slab fg-plotcard">
        <div className="fg-chart-head">
          <span className="fg-b-col" style={{ gap: 6 }}>
            <span className="fg-muted">Consumption by app</span>
            <span className="fg-chart-big">{euro(hover === null ? sum : totals[hover]!)}</span>
            <span className="fg-stat-when" data-live={hover !== null || undefined}>
              {hover === null
                ? `${v.n} ${view === "day" ? "days" : "weeks"}, ${v.name}`
                : label(hover)}
            </span>
          </span>
          <span className="fg-sp">
            <Segmented
              label="Group by"
              value={view}
              onChange={(x) => {
                setView(x as View);
                setHover(null);
              }}
              options={[
                { value: "day", label: "Daily" },
                { value: "week", label: "Weekly" },
              ]}
            />
          </span>
        </div>
        <div className="fg-legend-keys" role="group" aria-label="Series shown">
          {SERIES.map((s) => (
            <button
              key={s.id}
              type="button"
              className="fg-legend-key"
              aria-pressed={!hidden.has(s.id)}
              onClick={() => toggle(s.id)}
            >
              <i className={`fg-key ${s.key}`} />
              {s.name}
            </button>
          ))}
        </div>
        <div className="fg-plot">
          <div className="fg-plot-y" style={{ height: H }}>
            {[1, 0.5, 0].map((t) => (
              <span key={t} style={{ top: `${(1 - t) * 100}%` }}>
                {euro(top * t).replace(/\.\d+$/, "")}
              </span>
            ))}
          </div>
          <div
            className="fg-plot-area"
            style={{ height: H, borderBottom: "1px solid var(--line-2)" }}
            onPointerLeave={() => setHover(null)}
          >
            <div
              className="fg-cols"
              data-hover={hover !== null || undefined}
              role="img"
              aria-label={`Consumption by app ${v.name}, ${euro(sum)} in all`}
            >
              {v.data.map((d, i) => (
                <div key={i} data-on={hover === i || undefined} onPointerEnter={() => setHover(i)}>
                  {SERIES.map((s) => (
                    <i
                      key={s.id}
                      className={s.fill}
                      style={{
                        height: hidden.has(s.id) ? 0 : `${((d[s.id] / top) * 100).toFixed(2)}%`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            {hover !== null ? (
              <div
                className="fg-tip"
                style={
                  flip
                    ? { right: `calc(${((v.n - hover) / v.n) * 100}% + 8px)` }
                    : { left: `calc(${((hover + 1) / v.n) * 100}% + 8px)` }
                }
              >
                <div className="fg-tip-h">{label(hover)}</div>
                {visible.map((s) => (
                  <div key={s.id} className="fg-tip-r">
                    <i className={`fg-key ${s.key}`} />
                    {s.name} <b>{euro(v.data[hover]![s.id])}</b>
                  </div>
                ))}
                <div className="fg-tip-r fg-tip-sum">
                  Total <b>{euro(totals[hover]!)}</b>
                </div>
              </div>
            ) : null}
          </div>
          <div className="fg-plot-x">
            <span>{label(0)}</span>
            <span>{label(Math.floor(v.n / 2))}</span>
            <span>{label(v.n - 1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
