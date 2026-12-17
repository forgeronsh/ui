import { Segmented } from "@forgeron/ui";
import { useState } from "react";

// A year of activity: one square per day, five levels from an empty socket to solid ink, read
// without colour. Hover a day: the line under the grid says what happened.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY = 86_400_000;
const TODAY = Date.UTC(2026, 11, 17);

interface Cell {
  t: number;
  n: number;
  off?: boolean;
}

function year(y: number): { cells: Cell[]; months: number[] } {
  let s = y * 7 + 1;
  const next = () => ((s = (s * 16_807) % 2_147_483_647) - 1) / 2_147_483_646;
  const start = Date.UTC(y, 0, 1);
  const lead = new Date(start).getUTCDay();
  const cells: Cell[] = Array.from({ length: lead }, (_, i) => ({
    t: start - (lead - i) * DAY,
    n: 0,
    off: true,
  }));
  const months: number[] = [];
  for (let t = start; new Date(t).getUTCFullYear() === y; t += DAY) {
    const d = new Date(t);
    if (d.getUTCDate() === 1) months.push(Math.floor(cells.length / 7));
    const weekend = d.getUTCDay() === 0 || d.getUTCDay() === 6;
    const busy = Math.sin(t / (DAY * 23)) * 0.4 + 0.6;
    const n =
      t > TODAY ? 0 : Math.max(0, Math.round((weekend ? 0.6 : 5) * busy * next() * 2.2 - 0.6));
    cells.push({ t, n, off: t > TODAY });
  }
  return { cells, months };
}

const level = (n: number) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 7 ? 3 : 4);
const longDate = (t: number) => {
  const d = new Date(t);
  return `${WEEKDAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
};

export default function Heatmap() {
  const [y, setY] = useState("2026");
  const [on, setOn] = useState<number | null>(null);
  const { cells, months } = year(Number(y));
  const total = cells.reduce((a, c) => a + c.n, 0);
  const days = cells.filter((c) => c.n > 0).length;
  const cell = on === null ? null : cells[on];
  const weeks = Math.ceil(cells.length / 7);

  return (
    <div className="fg-charts">
      <div className="fg-slab fg-plotcard">
        <div className="fg-chart-head">
          <span className="fg-b-col" style={{ gap: 6 }}>
            <span className="fg-muted">Deployments</span>
            <span className="fg-chart-big">{total.toLocaleString("en-US")}</span>
            <span className="fg-stat-when">{`${days} active days in ${y}`}</span>
          </span>
          <span className="fg-sp">
            <Segmented
              label="Year"
              value={y}
              onChange={(v) => {
                setY(v);
                setOn(null);
              }}
              options={[
                { value: "2025", label: "2025" },
                { value: "2026", label: "2026" },
              ]}
            />
          </span>
        </div>
        <div className="fg-heat">
          <div
            className="fg-heat-months"
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          >
            {months.map((col, m) => (
              <span key={m} style={{ gridColumn: col + 1 }}>
                {MONTHS[m]}
              </span>
            ))}
          </div>
          <div className="fg-heat-days">
            {WEEKDAYS.map((d, i) => (
              <span key={d}>{i % 2 ? d : ""}</span>
            ))}
          </div>
          <div
            className="fg-heat-grid"
            role="img"
            aria-label={`${total} deployments over ${days} active days in ${y}`}
            onPointerLeave={() => setOn(null)}
          >
            {cells.map((c, i) => (
              <i
                key={c.t}
                data-l={level(c.n)}
                data-off={c.off || undefined}
                data-on={on === i || undefined}
                onPointerEnter={() => setOn(c.off ? null : i)}
              />
            ))}
          </div>
        </div>
        <div className="fg-heat-foot">
          <span>
            {cell
              ? `${cell.n === 0 ? "No" : cell.n} deployment${cell.n === 1 ? "" : "s"} on ${longDate(cell.t)}`
              : "Hover a day to see its deployments."}
          </span>
          <span className="fg-sp fg-heat-scale" aria-hidden="true">
            Less
            <span
              className="fg-heat-grid"
              style={{ gridTemplateRows: "auto", gridAutoColumns: "10px" }}
            >
              {[0, 1, 2, 3, 4].map((l) => (
                <i key={l} data-l={l} />
              ))}
            </span>
            More
          </span>
        </div>
      </div>
    </div>
  );
}
