import { ChartUpIcon, ImportIcon } from "@forgeron/icons";
import { Badge, Button, Icon, Progress, Segmented } from "@forgeron/ui";
import { useState } from "react";

// Fictional series, one per range: created then resolved, per period.
const RANGES = {
  w6: {
    title: "Product, last 6 weeks",
    kpi: ["134", "141"],
    y: [32, 24, 16, 8, 0],
    x: ["W9", "W10", "W11", "W12", "W13", "W14"],
    d: [
      [18, 14],
      [24, 20],
      [21, 23],
      [30, 25],
      [26, 28],
      [22, 24],
    ],
  },
  m3: {
    title: "Product, last 3 months",
    kpi: ["269", "298"],
    y: [64, 48, 32, 16, 0],
    x: ["W3-4", "W5-6", "W7-8", "W9-10", "W11-12", "W13-14"],
    d: [
      [52, 41],
      [47, 45],
      [58, 49],
      [42, 34],
      [51, 48],
      [48, 52],
    ],
  },
  m12: {
    title: "Product, last 12 months",
    kpi: ["1,048", "1,102"],
    y: [240, 180, 120, 60, 0],
    x: ["May", "Jul", "Sep", "Nov", "Jan", "Mar"],
    d: [
      [142, 120],
      [168, 151],
      [190, 176],
      [201, 188],
      [214, 204],
      [187, 209],
    ],
  },
} as const;
type Range = keyof typeof RANGES;

export default function Dashboard() {
  const [range, setRange] = useState<Range>("w6");
  const r = RANGES[range];
  const top = r.y[0];
  return (
    <div className="fg-dash">
      <div className="fg-b-row">
        <h4 className="fg-b-h2">{r.title}</h4>
        <span className="fg-sp fg-b-row" style={{ gap: 6 }}>
          <Segmented
            label="Range"
            size="sm"
            value={range}
            onChange={(v) => setRange(v as Range)}
            options={[
              { value: "w6", label: "6 weeks" },
              { value: "m3", label: "3 months" },
              { value: "m12", label: "12 months" },
            ]}
          />
          <Button size="sm" variant="ghost">
            <Icon icon={ImportIcon} size={12} variant="mono" />
            Export
          </Button>
        </span>
      </div>
      <div className="fg-kpis">
        <div className="fg-slab fg-kpi">
          <span className="fg-muted">Issues resolved</span>
          <span className="fg-kpi-v">{r.kpi[0]}</span>
          <span>
            <Badge variant="plain" tone="success" icon={ChartUpIcon}>
              24 this week
            </Badge>
          </span>
        </div>
        <div className="fg-slab fg-kpi">
          <span className="fg-muted">Issues created</span>
          <span className="fg-kpi-v">{r.kpi[1]}</span>
          <span>
            <Badge variant="plain">22 this week</Badge>
          </span>
        </div>
        <div className="fg-slab fg-kpi">
          <span className="fg-muted">Cycle 14 progress</span>
          <span className="fg-kpi-v">64%</span>
          <span className="fg-b-row">
            <Progress value={64} aria-label="Cycle 14 progress" className="fg-grow" />
            <span className="fg-faint fg-mono" style={{ fontSize: 12 }}>
              16 / 25
            </span>
          </span>
        </div>
      </div>
      <div className="fg-slab fg-chart-card">
        <div className="fg-b-row">
          <span className="fg-b-h3">Issues created and resolved per week</span>
          <span className="fg-legend fg-sp">
            <span>
              <i />
              Resolved
            </span>
            <span>
              <i className="fg-b" />
              Created
            </span>
          </span>
        </div>
        <div className="fg-chart">
          <div className="fg-chart-y">
            {r.y.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
          <div
            className="fg-chart-p"
            role="img"
            aria-label={`Issues created then resolved: ${r.d.map(([c, s], i) => `${r.x[i]} ${c} and ${s}`).join(", ")}`}
          >
            {r.d.map(([created, resolved], i) => (
              <div key={i}>
                <i className="fg-b" style={{ height: `${(created / top) * 100}%` }} />
                <i style={{ height: `${(resolved / top) * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="fg-chart-x">
            {r.x.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
