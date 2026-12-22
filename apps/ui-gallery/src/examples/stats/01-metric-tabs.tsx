import { ChartDownIcon, ChartUpIcon } from "@forgeron/icons";
import { Badge, Segmented } from "@forgeron/ui";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";

// The figures are the tabs of the chart under them. Pick one: the chart draws it, the previous
// period dotted behind. Hover the chart: every figure shows that day instead of the total.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const END = Date.UTC(2026, 11, 17);
const dayAt = (daysAgo: number) => new Date(END - daysAgo * 86_400_000);
const short = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
const long = (d: Date) => `${WEEKDAYS[d.getUTCDay()]}, ${short(d)}`;

// A fictional series: a weekly swing, a slow trend and some noise, the same on every render.
function series(n: number, base: number, swing: number, trend: number, seed: number): number[] {
  let s = seed;
  const next = () => ((s = (s * 16_807) % 2_147_483_647) - 1) / 2_147_483_646;
  return Array.from({ length: n }, (_, i) => {
    const weekly = Math.sin(((i % 7) / 7) * Math.PI * 2) * swing;
    return Math.max(0, base + weekly + trend * i + (next() - 0.5) * swing * 1.4);
  });
}

interface Metric {
  id: string;
  label: string;
  /** How the total of the period is made: a sum, or the mean of a rate. */
  sum: boolean;
  format: (v: number) => string;
  /** A fall is good news for this one (a bounce rate, a duration of wait). */
  lowerIsBetter?: boolean;
  make: (n: number, seed: number) => number[];
}

const count = (v: number) => Math.round(v).toLocaleString("en-US");
const METRICS: ReadonlyArray<Metric> = [
  {
    id: "visitors",
    label: "Visitors",
    sum: true,
    format: count,
    make: (n, k) => series(n, k ? 380 : 420, 120, 3, 11 + k),
  },
  {
    id: "views",
    label: "Page views",
    sum: true,
    format: count,
    make: (n, k) => series(n, k ? 1090 : 1180, 320, 9, 23 + k),
  },
  {
    id: "bounce",
    label: "Bounce rate",
    sum: false,
    lowerIsBetter: true,
    format: (v) => `${Math.round(v)}%`,
    make: (n, k) => series(n, 46, 6, -0.12, 37 + k),
  },
  {
    id: "duration",
    label: "Visit duration",
    sum: false,
    format: (v) => `${Math.floor(v / 60)}m ${String(Math.round(v % 60)).padStart(2, "0")}s`,
    make: (n, k) => series(n, 154, 30, 0.6, 41 + k),
  },
];

const RANGES = { "7": 7, "30": 30, "90": 90 } as const;
type Range = keyof typeof RANGES;

const total = (m: Metric, v: number[]) => {
  const s = v.reduce((a, b) => a + b, 0);
  return m.sum ? s : s / v.length;
};

/** A top for the scale that splits in four round steps. */
function niceTop(v: number) {
  const q = v / 4;
  const p = 10 ** Math.floor(Math.log10(q));
  return ([1, 2, 2.5, 5, 10].find((k) => k * p >= q) ?? 10) * p * 4;
}

/** The width an element is drawn at, so the SVG is drawn in real pixels. */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(600);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e && setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

const H = 180;

function AreaPlot({
  now,
  before,
  hover,
  onHover,
  format,
  label,
}: {
  now: number[];
  before: number[];
  hover: number | null;
  onHover: (i: number | null) => void;
  format: (v: number) => string;
  label: string;
}) {
  const id = useId();
  const [ref, w] = useWidth<HTMLDivElement>();
  const top = niceTop(Math.max(...now, ...before) * 1.08);
  const step = w / (now.length - 1);
  const x = (i: number) => i * step;
  const y = (v: number) => H - (v / top) * H;
  const line = (v: number[]) => v.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p)}`).join("");
  const area = `${line(now)}L${w},${H}L0,${H}Z`;
  const ticks = [1, 0.75, 0.5, 0.25, 0];
  const n = now.length;
  const xs = [0, Math.round((n - 1) / 3), Math.round(((n - 1) * 2) / 3), n - 1];

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onHover(Math.min(n - 1, Math.max(0, Math.round((e.clientX - r.left) / step))));
  };

  return (
    <div className="fg-plot">
      <div className="fg-plot-y" style={{ height: H }}>
        {ticks.map((t) => (
          <span key={t} style={{ top: `${(1 - t) * 100}%` }}>
            {format(top * t)}
          </span>
        ))}
      </div>
      <div
        ref={ref}
        className="fg-plot-area"
        onPointerMove={move}
        onPointerLeave={() => onHover(null)}
        role="img"
        aria-label={label}
      >
        <svg width={w} height={H} aria-hidden="true">
          <defs>
            <pattern id={`${id}d`} width="2" height="2" patternUnits="userSpaceOnUse">
              <rect width="1" height="1" fill="var(--ink-3)" />
            </pattern>
          </defs>
          {ticks.slice(0, -1).map((t) => (
            <line key={t} className="fg-plot-grid" x1="0" x2={w} y1={y(top * t)} y2={y(top * t)} />
          ))}
          <path d={area} fill={`url(#${id}d)`} opacity="0.7" />
          <path d={line(before)} className="fg-plot-line-b" />
          <path d={line(now)} className="fg-plot-line" />
          <line className="fg-plot-base" x1="0" x2={w} y1={H - 0.5} y2={H - 0.5} />
          {hover !== null ? (
            <g>
              <line
                className="fg-plot-cross"
                x1={Math.round(x(hover)) + 0.5}
                x2={Math.round(x(hover)) + 0.5}
                y1="0"
                y2={H}
              />
              <rect
                className="fg-plot-pt-b"
                x={x(hover) - 3}
                y={y(before[hover] ?? 0) - 3}
                width="6"
                height="6"
              />
              <rect
                className="fg-plot-pt"
                x={x(hover) - 3.5}
                y={y(now[hover] ?? 0) - 3.5}
                width="7"
                height="7"
              />
            </g>
          ) : null}
        </svg>
      </div>
      <div className="fg-plot-x">
        {xs.map((i) => (
          <span key={i}>{short(dayAt(n - 1 - i))}</span>
        ))}
      </div>
    </div>
  );
}

export default function MetricTabs() {
  const [range, setRange] = useState<Range>("30");
  const [picked, setPicked] = useState(METRICS[0]!.id);
  const [hover, setHover] = useState<number | null>(null);
  const n = RANGES[range];
  const data = METRICS.map((m) => ({ m, now: m.make(n, 0), before: m.make(n, 5) }));
  const active = data.find((d) => d.m.id === picked) ?? data[0]!;
  const when = hover === null ? `Last ${n} days` : long(dayAt(n - 1 - hover));

  return (
    <div className="fg-stats">
      <div className="fg-b-row">
        <h4 className="fg-b-h2">Traffic</h4>
        <span className="fg-sp">
          <Segmented
            size="sm"
            label="Range"
            value={range}
            onChange={(v) => {
              setRange(v as Range);
              setHover(null);
            }}
            options={[
              { value: "7", label: "7 days" },
              { value: "30", label: "30 days" },
              { value: "90", label: "90 days" },
            ]}
          />
        </span>
      </div>
      <div className="fg-slab">
        <div className="fg-mtabs" role="tablist" aria-label="Metrics">
          {data.map(({ m, now, before }) => {
            const value = hover === null ? total(m, now) : (now[hover] ?? 0);
            const change = (total(m, now) - total(m, before)) / total(m, before);
            const good = m.lowerIsBetter ? change <= 0 : change >= 0;
            const on = m.id === picked;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                className="fg-mtab"
                onClick={() => setPicked(m.id)}
                onKeyDown={(e) => {
                  const i = METRICS.findIndex((x) => x.id === m.id);
                  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  const next = METRICS[(i + d + METRICS.length) % METRICS.length]!;
                  setPicked(next.id);
                  const tabs = e.currentTarget.parentElement?.children;
                  (tabs?.[METRICS.indexOf(next)] as HTMLElement | undefined)?.focus();
                }}
              >
                <span>{m.label}</span>
                <span className="fg-mtab-row">
                  <span className="fg-stat-v">{m.format(value)}</span>
                  {hover === null ? (
                    <Badge
                      tone={good ? "success" : "danger"}
                      icon={change >= 0 ? ChartUpIcon : ChartDownIcon}
                    >
                      {`${change >= 0 ? "+" : ""}${Math.round(change * 100)}%`}
                    </Badge>
                  ) : null}
                </span>
                <span className="fg-stat-when" data-live={hover !== null || undefined}>
                  {when}
                </span>
              </button>
            );
          })}
        </div>
        <div className="fg-mtabs-body" role="tabpanel" aria-label={active.m.label}>
          <AreaPlot
            now={active.now}
            before={active.before}
            hover={hover}
            onHover={setHover}
            format={active.m.format}
            label={`${active.m.label} per day over the last ${n} days`}
          />
          <div className="fg-keys" style={{ marginTop: 12 }}>
            <span>
              <i className="fg-key fg-key-line" />
              This period
            </span>
            <span>
              <i className="fg-key fg-key-dash" />
              Previous period
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
