import { Badge, PixelBar, Progress, ProgressRing, Segmented } from "@forgeron/ui";
import { useState } from "react";

// Usage against what the plan includes: the credit first, then one line per resource with its
// sparkline, its share of the allowance and its charge. Hover a sparkline column: the line shows
// that day's use.

interface Resource {
  name: string;
  unit: string;
  included: number;
  /** Price of a unit past the allowance, in euros. */
  over: number;
  days: number[];
}

function days(base: number, swing: number, seed: number): number[] {
  let s = seed;
  const next = () => ((s = (s * 16_807) % 2_147_483_647) - 1) / 2_147_483_646;
  return Array.from({ length: 30 }, (_, i) =>
    Math.max(0, base + Math.sin(i / 3) * swing + (next() - 0.5) * swing),
  );
}

const CYCLES = {
  now: { name: "Dec 1 – Dec 31", elapsed: 17, scale: 1 },
  last: { name: "Nov 1 – Nov 30", elapsed: 30, scale: 0.86 },
} as const;
type Cycle = keyof typeof CYCLES;

const GROUPS: ReadonlyArray<{ name: string; items: ReadonlyArray<Resource> }> = [
  {
    name: "Apps",
    items: [
      { name: "Requests", unit: "M", included: 6, over: 0.6, days: days(0.38, 0.12, 5) },
      { name: "Compute", unit: "GB-h", included: 1000, over: 0.02, days: days(52, 20, 9) },
    ],
  },
  {
    name: "Data",
    items: [
      { name: "Database reads", unit: "M", included: 50, over: 0.2, days: days(1.9, 0.6, 13) },
      { name: "File transfer", unit: "GB", included: 100, over: 0.02, days: days(3.1, 1.2, 17) },
    ],
  },
  {
    name: "Mail",
    items: [{ name: "Emails sent", unit: "k", included: 3, over: 0.4, days: days(0.12, 0.08, 21) }],
  },
];

const fmt = (v: number) =>
  v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(v >= 10 ? 1 : 2);
const euro = (v: number) => `€${v.toFixed(2)}`;

function Line({ r, cycle }: { r: Resource; cycle: Cycle }) {
  const c = CYCLES[cycle];
  const shown = r.days.slice(0, c.elapsed).map((v) => v * c.scale);
  const used = shown.reduce((a, b) => a + b, 0);
  const [on, setOn] = useState<number | null>(null);
  const top = Math.max(...shown);
  const share = used / r.included;
  const charge = Math.max(0, used - r.included) * r.over;
  return (
    <tr>
      <td>{r.name}</td>
      <td style={{ width: 140 }}>
        <div className="fg-spark fg-spark-sm" aria-hidden="true" onPointerLeave={() => setOn(null)}>
          {shown.map((v, i) => (
            <i
              key={i}
              data-on={on === i || undefined}
              style={{ height: `${Math.max(10, (v / top) * 100).toFixed(2)}%` }}
              onPointerEnter={() => setOn(i)}
            />
          ))}
        </div>
      </td>
      <td className="fg-usage-n">
        {on === null ? (
          <>
            {fmt(used)}{" "}
            <span className="fg-faint">
              / {fmt(r.included)} {r.unit}
            </span>
          </>
        ) : (
          <>
            {fmt(shown[on] ?? 0)} {r.unit} <span className="fg-stat-when">Dec {on + 1}</span>
          </>
        )}
      </td>
      <td style={{ width: 120 }}>
        <span className="fg-b-row">
          <PixelBar
            value={Math.min(10, Math.round(share * 10))}
            max={10}
            tone={share > 1 ? "danger" : share > 0.8 ? "warning" : "ink"}
            label={`${r.name}: ${Math.round(share * 100)}% of the allowance`}
          />
        </span>
      </td>
      <td className="fg-usage-n">
        {charge > 0 ? <Badge tone="danger">{euro(charge)}</Badge> : euro(0)}
      </td>
    </tr>
  );
}

export default function Usage() {
  const [cycle, setCycle] = useState<Cycle>("now");
  const c = CYCLES[cycle];
  const all = GROUPS.flatMap((g) => g.items);
  const charges = all.reduce((sum, r) => {
    const used = r.days.slice(0, c.elapsed).reduce((a, b) => a + b * c.scale, 0);
    return sum + Math.max(0, used - r.included) * r.over;
  }, 0);
  const credit = 20;
  const spent = Math.min(credit, 9.4 * c.scale + charges);

  return (
    <div className="fg-stats">
      <div className="fg-b-row">
        <h4 className="fg-b-h2">Usage</h4>
        <span className="fg-sp">
          <Segmented
            size="sm"
            label="Billing cycle"
            value={cycle}
            onChange={(v) => setCycle(v as Cycle)}
            options={[
              { value: "now", label: "This cycle" },
              { value: "last", label: "Last cycle" },
            ]}
          />
        </span>
      </div>
      <div className="fg-slab">
        <div className="fg-usage-h">
          <div className="fg-b-row">
            <ProgressRing value={c.elapsed} max={31} label="Days of the cycle elapsed" />
            <span className="fg-b-col">
              <b>Included credit</b>
              <span className="fg-stat-when">{c.name}</span>
            </span>
            <span className="fg-sp fg-stat-v" style={{ fontSize: 18 }}>
              {euro(spent)} <span className="fg-faint">/ {euro(credit)}</span>
            </span>
          </div>
          <Progress value={(spent / credit) * 100} aria-label="Credit used" />
        </div>
        <table className="fg-usage">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Per day</th>
              <th style={{ textAlign: "right" }}>Used</th>
              <th>Allowance</th>
              <th style={{ textAlign: "right" }}>Charge</th>
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((g) => [
              <tr key={g.name} className="fg-usage-group">
                <td colSpan={5}>{g.name}</td>
              </tr>,
              ...g.items.map((r) => <Line key={`${r.name}-${cycle}`} r={r} cycle={cycle} />),
            ])}
          </tbody>
        </table>
        <div className="fg-usage-total">
          <span>
            Charges past the allowance <b>{euro(charges)}</b>
          </span>
          <span>
            Total this cycle <b>{euro(spent)}</b>
          </span>
        </div>
      </div>
    </div>
  );
}
