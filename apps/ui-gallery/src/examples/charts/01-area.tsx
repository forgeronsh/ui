import { Badge, PixelLoader, Segmented, Switch } from "@forgeron/ui";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";

// An area over time. The headline figure follows the crosshair; the tooltip compares the hovered
// period with the one before it. Changing the range waits on a pixel loader, as a fetch would.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const END = Date.UTC(2026, 11, 17, 18);
const hour = (d: Date) => `${String(d.getUTCHours()).padStart(2, "0")}:00`;
const day = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;

const RANGES = {
  h24: { n: 24, ms: 3_600_000, name: "Last 24 hours", label: hour, tip: hour },
  d7: {
    n: 28,
    ms: 21_600_000,
    name: "Last 7 days",
    label: day,
    tip: (d: Date) => `${day(d)}, ${hour(d)}`,
  },
  d30: { n: 30, ms: 86_400_000, name: "Last 30 days", label: day, tip: day },
} as const;
type Range = keyof typeof RANGES;

function series(n: number, base: number, seed: number): number[] {
  let s = seed;
  const next = () => ((s = (s * 16_807) % 2_147_483_647) - 1) / 2_147_483_646;
  return Array.from({ length: n }, (_, i) =>
    Math.round(Math.max(0, base + Math.sin(i / 2.6) * base * 0.3 + (next() - 0.5) * base * 0.5)),
  );
}
const DATA: Record<Range, { now: number[]; before: number[] }> = {
  h24: { now: series(24, 1800, 3), before: series(24, 1650, 8) },
  d7: { now: series(28, 7400, 5), before: series(28, 6900, 12) },
  d30: { now: series(30, 42_000, 7), before: series(30, 39_000, 15) },
};

const num = (v: number) =>
  v >= 10_000
    ? `${(v / 1000).toFixed(v >= 100_000 ? 0 : 1)}k`
    : Math.round(v).toLocaleString("en-US");
/** A top for the scale that splits in four round steps. */
function niceTop(v: number) {
  const q = v / 4;
  const p = 10 ** Math.floor(Math.log10(q));
  return ([1, 2, 2.5, 5, 10].find((k) => k * p >= q) ?? 10) * p * 4;
}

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

const H = 200;

export default function Area() {
  const id = useId();
  const [ref, w] = useWidth<HTMLDivElement>();
  const [range, setRange] = useState<Range>("d7");
  const [shown, setShown] = useState<Range>("d7");
  const [compare, setCompare] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const waiting = range !== shown;

  // The fetch of a new range, faked: the old data stays under the loader until the new one lands.
  useEffect(() => {
    if (range === shown) return;
    const t = window.setTimeout(() => setShown(range), 650);
    return () => window.clearTimeout(t);
  }, [range, shown]);

  const r = RANGES[shown];
  const { now, before } = DATA[shown];
  const n = now.length;
  const at = (i: number) => new Date(END - (n - 1 - i) * r.ms);
  const top = niceTop(Math.max(...now, ...(compare ? before : [])) * 1.1);
  const step = w / (n - 1);
  const x = (i: number) => i * step;
  const y = (v: number) => H - (v / top) * H;
  const path = (v: number[]) => v.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p)}`).join("");
  const sum = now.reduce((a, b) => a + b, 0);
  const sumBefore = before.reduce((a, b) => a + b, 0);
  const change = (sum - sumBefore) / sumBefore;
  const ticks = [1, 0.75, 0.5, 0.25, 0];
  const xs = [0, Math.round((n - 1) / 3), Math.round(((n - 1) * 2) / 3), n - 1];

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (waiting) return;
    const b = e.currentTarget.getBoundingClientRect();
    setHover(Math.min(n - 1, Math.max(0, Math.round((e.clientX - b.left) / step))));
  };
  const h = hover !== null && hover < n ? hover : null;
  const flip = h !== null && x(h) > w / 2;

  return (
    <div className="fg-charts">
      <div className="fg-slab fg-plotcard">
        <div className="fg-chart-head">
          <span className="fg-b-col" style={{ gap: 6 }}>
            <span className="fg-muted">Requests</span>
            <span className="fg-b-row">
              <span className="fg-chart-big">
                {(h === null ? sum : now[h]!).toLocaleString("en-US")}
              </span>
              {h === null ? (
                <Badge tone={change >= 0 ? "success" : "danger"}>
                  {`${change >= 0 ? "+" : ""}${(change * 100).toFixed(1)}%`}
                </Badge>
              ) : null}
            </span>
            <span className="fg-stat-when" data-live={h !== null || undefined}>
              {h === null ? r.name : r.tip(at(h))}
            </span>
          </span>
          <span className="fg-sp fg-b-row" style={{ gap: 12 }}>
            <Switch
              label="Compare"
              checked={compare}
              onChange={(e) => setCompare(e.target.checked)}
            />
            <Segmented
              label="Range"
              value={range}
              onChange={(v) => {
                setRange(v as Range);
                setHover(null);
              }}
              options={[
                { value: "h24", label: "24h" },
                { value: "d7", label: "7d" },
                { value: "d30", label: "30d" },
              ]}
            />
          </span>
        </div>
        <div className="fg-plot">
          <div className="fg-plot-y" style={{ height: H }}>
            {ticks.map((t) => (
              <span key={t} style={{ top: `${(1 - t) * 100}%` }}>
                {num(top * t)}
              </span>
            ))}
          </div>
          <div
            ref={ref}
            className="fg-plot-area"
            onPointerMove={move}
            onPointerLeave={() => setHover(null)}
            role="img"
            aria-label={`Requests, ${r.name.toLowerCase()}: ${sum.toLocaleString("en-US")} in all`}
            aria-busy={waiting}
          >
            <svg width={w} height={H} aria-hidden="true">
              <defs>
                <pattern id={`${id}d`} width="2" height="2" patternUnits="userSpaceOnUse">
                  <rect width="1" height="1" fill="var(--ink-3)" />
                </pattern>
              </defs>
              {ticks.slice(0, -1).map((t) => (
                <line
                  key={t}
                  className="fg-plot-grid"
                  x1="0"
                  x2={w}
                  y1={Math.round(y(top * t)) + 0.5}
                  y2={Math.round(y(top * t)) + 0.5}
                />
              ))}
              <path d={`${path(now)}L${w},${H}L0,${H}Z`} fill={`url(#${id}d)`} opacity="0.7" />
              {compare ? <path d={path(before)} className="fg-plot-line-b" /> : null}
              <path d={path(now)} className="fg-plot-line" />
              <line className="fg-plot-base" x1="0" x2={w} y1={H - 0.5} y2={H - 0.5} />
              {h !== null ? (
                <g>
                  <line
                    className="fg-plot-cross"
                    x1={Math.round(x(h)) + 0.5}
                    x2={Math.round(x(h)) + 0.5}
                    y1="0"
                    y2={H}
                  />
                  {compare ? (
                    <rect
                      className="fg-plot-pt-b"
                      x={x(h) - 3}
                      y={y(before[h]!) - 3}
                      width="6"
                      height="6"
                    />
                  ) : null}
                  <rect
                    className="fg-plot-pt"
                    x={x(h) - 3.5}
                    y={y(now[h]!) - 3.5}
                    width="7"
                    height="7"
                  />
                </g>
              ) : null}
            </svg>
            {h !== null ? (
              <div className="fg-tip" style={flip ? { right: w - x(h) + 12 } : { left: x(h) + 12 }}>
                <div className="fg-tip-h">{r.tip(at(h))}</div>
                <div className="fg-tip-r">
                  <i className="fg-key fg-key-line" />
                  This period <b>{now[h]!.toLocaleString("en-US")}</b>
                </div>
                {compare ? (
                  <>
                    <div className="fg-tip-r">
                      <i className="fg-key fg-key-dash" />
                      Period before <b>{before[h]!.toLocaleString("en-US")}</b>
                    </div>
                    <div className="fg-tip-r fg-tip-sum">
                      Change
                      <b
                        className={now[h]! >= before[h]! ? "fg-c-green" : "fg-c-red"}
                        style={{ color: "var(--c)" }}
                      >
                        {`${now[h]! >= before[h]! ? "+" : ""}${Math.round(((now[h]! - before[h]!) / before[h]!) * 100)}%`}
                      </b>
                    </div>
                  </>
                ) : null}
              </div>
            ) : null}
            {waiting ? (
              <div className="fg-plot-wait">
                <PixelLoader pattern="sweep" label="Loading the range" />
              </div>
            ) : null}
          </div>
          <div className="fg-plot-x">
            {xs.map((i) => (
              <span key={i}>{r.label(at(i))}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
