import { ChartDownIcon, ChartUpIcon, InformationCircleIcon } from "@forgeron/icons";
import { Badge, Icon, Segmented, Tooltip } from "@forgeron/ui";
import { useState } from "react";

// Four tiles, each with a sparkline of pixel columns. Hover a column, or focus the sparkline and
// use the arrows: the tile shows that period and its figure, then the total again when you leave.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const END = Date.UTC(2026, 11, 17);
const dayAt = (daysAgo: number) => new Date(END - daysAgo * 86_400_000);
const short = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;

function series(n: number, base: number, swing: number, trend: number, seed: number): number[] {
  let s = seed;
  const next = () => ((s = (s * 16_807) % 2_147_483_647) - 1) / 2_147_483_646;
  return Array.from({ length: n }, (_, i) =>
    Math.max(0, base + Math.sin(i / 2.3) * swing + trend * i + (next() - 0.5) * swing * 1.6),
  );
}

interface Kpi {
  label: string;
  help: string;
  sum: boolean;
  lowerIsBetter?: boolean;
  format: (v: number) => string;
  make: (n: number, seed: number) => number[];
}

const KPIS: ReadonlyArray<Kpi> = [
  {
    label: "Revenue",
    help: "Paid invoices, before tax.",
    sum: true,
    format: (v) => `€${Math.round(v).toLocaleString("en-US")}`,
    make: (n, k) => series(n, 2400, 600, k ? 8 : 22, 3 + k),
  },
  {
    label: "New members",
    help: "Accounts that signed in for the first time.",
    sum: true,
    format: (v) => Math.round(v).toLocaleString("en-US"),
    make: (n, k) => series(n, 34, 10, 0.3, 7 + k),
  },
  {
    label: "Open requests",
    help: "Requests waiting for an answer at the end of the day.",
    sum: false,
    lowerIsBetter: true,
    format: (v) => Math.round(v).toLocaleString("en-US"),
    make: (n, k) => series(n, 58, 12, -0.5, 13 + k),
  },
  {
    label: "First reply",
    help: "Median time before a request gets its first answer.",
    sum: false,
    lowerIsBetter: true,
    format: (v) => `${Math.floor(v / 60)}h ${String(Math.round(v % 60)).padStart(2, "0")}m`,
    make: (n, k) => series(n, 160, 40, -1.2, 19 + k),
  },
];

const PERIODS = {
  d30: { n: 30, unit: 1, name: "Last 30 days" },
  w12: { n: 12, unit: 7, name: "Last 12 weeks" },
} as const;
type Period = keyof typeof PERIODS;

const total = (k: Kpi, v: number[]) => {
  const s = v.reduce((a, b) => a + b, 0);
  return k.sum ? s : s / v.length;
};

function Tile({ kpi, period }: { kpi: Kpi; period: Period }) {
  const p = PERIODS[period];
  const now = kpi.make(p.n, 0).map((v) => (kpi.sum ? v * p.unit : v));
  const before = kpi.make(p.n, 4).map((v) => (kpi.sum ? v * p.unit : v));
  const [on, setOn] = useState<number | null>(null);
  const top = Math.max(...now);
  const change = (total(kpi, now) - total(kpi, before)) / total(kpi, before);
  const good = kpi.lowerIsBetter ? change <= 0 : change >= 0;
  const when =
    on === null
      ? p.name
      : p.unit === 1
        ? short(dayAt(p.n - 1 - on))
        : `Week of ${short(dayAt((p.n - 1 - on) * 7 + 6))}`;

  return (
    <div className="fg-slab fg-tile-s">
      <div className="fg-b-row">
        <span className="fg-muted">{kpi.label}</span>
        <Tooltip content={kpi.help}>
          <button type="button" className="fg-help" aria-label={`About ${kpi.label}`}>
            <Icon icon={InformationCircleIcon} size={12} variant="mono" />
          </button>
        </Tooltip>
      </div>
      <div className="fg-b-row">
        <span className="fg-stat-v">
          {kpi.format(on === null ? total(kpi, now) : (now[on] ?? 0))}
        </span>
        {on === null ? (
          <Badge
            tone={good ? "success" : "danger"}
            icon={change >= 0 ? ChartUpIcon : ChartDownIcon}
          >{`${change >= 0 ? "+" : ""}${Math.round(change * 100)}%`}</Badge>
        ) : null}
      </div>
      <div
        className="fg-spark"
        role="slider"
        tabIndex={0}
        aria-label={`${kpi.label}, ${p.name.toLowerCase()}`}
        aria-valuemin={0}
        aria-valuemax={p.n - 1}
        aria-valuenow={on ?? p.n - 1}
        aria-valuetext={`${when}: ${kpi.format(now[on ?? p.n - 1] ?? 0)}`}
        onPointerLeave={() => setOn(null)}
        onBlur={() => setOn(null)}
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          setOn((i) => Math.min(p.n - 1, Math.max(0, (i ?? p.n - 1) + d)));
        }}
      >
        {now.map((v, i) => (
          <i
            key={i}
            data-on={on === i || undefined}
            style={{ height: `${Math.max(6, (v / top) * 100).toFixed(2)}%` }}
            onPointerEnter={() => setOn(i)}
          />
        ))}
      </div>
      <span className="fg-stat-when" data-live={on !== null || undefined}>
        {when}
      </span>
    </div>
  );
}

export default function Tiles() {
  const [period, setPeriod] = useState<Period>("d30");
  return (
    <div className="fg-stats">
      <div className="fg-b-row">
        <h4 className="fg-b-h2">This month</h4>
        <span className="fg-sp">
          <Segmented
            size="sm"
            label="Period"
            value={period}
            onChange={(v) => setPeriod(v as Period)}
            options={[
              { value: "d30", label: "Days" },
              { value: "w12", label: "Weeks" },
            ]}
          />
        </span>
      </div>
      <div className="fg-tiles">
        {KPIS.map((k) => (
          <Tile key={`${k.label}-${period}`} kpi={k} period={period} />
        ))}
      </div>
    </div>
  );
}
