import { Button, Pills } from "@forgeron/ui";
import { useState } from "react";

// A ranked list: a bar behind each label, the value on the right, the share shown on hover. The
// pills switch what is ranked; the bars slide to their new lengths.

const LISTS = {
  pages: {
    head: "Page",
    rows: [
      ["/tasks", 4210],
      ["/tasks/board", 2890],
      ["/crm/companies", 2104],
      ["/helpdesk/inbox", 1630],
      ["/knowledge/onboarding", 980],
      ["/settings/members", 612],
      ["/crm/deals/new", 401],
      ["/helpdesk/reports", 233],
    ],
  },
  apps: {
    head: "App",
    rows: [
      ["Tasks", 7120],
      ["CRM", 3504],
      ["Helpdesk", 2210],
      ["Knowledge", 1290],
      ["People", 702],
      ["Requests", 344],
    ],
  },
  teams: {
    head: "Team",
    rows: [
      ["Product", 5230],
      ["Sales", 4180],
      ["Support", 3020],
      ["Finance", 1170],
      ["Operations", 840],
    ],
  },
} as const;
type List = keyof typeof LISTS;

const FIRST = 5;

export default function BarList() {
  const [list, setList] = useState<List>("pages");
  const [all, setAll] = useState(false);
  const l = LISTS[list];
  const total = l.rows.reduce((a, [, v]) => a + v, 0);
  const top = l.rows[0]![1];
  const rows = all ? l.rows : l.rows.slice(0, FIRST);

  return (
    <div className="fg-charts" style={{ maxWidth: 520 }}>
      <div className="fg-slab fg-plotcard">
        <div className="fg-chart-head">
          <span className="fg-b-h3">Most visited</span>
          <span className="fg-sp">
            <Pills
              label="Rank by"
              value={list}
              onChange={(v) => {
                setList(v);
                setAll(false);
              }}
              options={[
                { value: "pages", label: "Pages" },
                { value: "apps", label: "Apps" },
                { value: "teams", label: "Teams" },
              ]}
            />
          </span>
        </div>
        <div>
          <div className="fg-barlist-h">
            <span>{l.head}</span>
            <span>Visits</span>
          </div>
          <ol className="fg-barlist" aria-label={`Visits by ${l.head.toLowerCase()}`}>
            {rows.map(([name, v]) => (
              <li key={name}>
                <span className="fg-bar" style={{ width: `${((v / top) * 100).toFixed(2)}%` }} />
                <span className={list === "pages" ? "fg-mono" : undefined}>{name}</span>
                <span className="fg-v">{v.toLocaleString("en-US")}</span>
                <span className="fg-pct">{`${((v / total) * 100).toFixed(1)}%`}</span>
              </li>
            ))}
          </ol>
        </div>
        {l.rows.length > FIRST ? (
          <span>
            <Button size="sm" variant="ghost" onClick={() => setAll((a) => !a)}>
              {all ? "Show fewer" : `Show all ${l.rows.length}`}
            </Button>
          </span>
        ) : null}
      </div>
    </div>
  );
}
