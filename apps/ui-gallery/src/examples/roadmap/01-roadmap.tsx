import { BoxIcon, PlusIcon } from "@forgeron/icons";
import { Avatar, Badge, Button, Icon, Segmented, type AvatarHue } from "@forgeron/ui";
import { useState, type CSSProperties } from "react";

interface Project {
  name: string;
  owner?: [string, AvatarHue];
  /** Start and end, in percent of the half year. */
  s: number;
  e: number;
  /** Done, in percent. */
  p: number;
  label: string;
  planned?: boolean;
}

const PROJECTS: ReadonlyArray<Project> = [
  { name: "Command palette v2", owner: ["Inès Morel", "vio"], s: 2, e: 30, p: 72, label: "72 %" },
  {
    name: "CSV import and export",
    owner: ["Sacha Lemaire", "blue"],
    s: 14,
    e: 44,
    p: 35,
    label: "35 %",
  },
  {
    name: "Automatic dark theme",
    owner: ["Théo Garnier", "green"],
    s: 22,
    e: 38,
    p: 100,
    label: "Done",
  },
  { name: "Automations", owner: ["Camille Roux", "amber"], s: 36, e: 78, p: 8, label: "8 %" },
  { name: "Mobile app", s: 58, e: 88, p: 0, label: "Planned", planned: true },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export default function Roadmap() {
  const [zoom, setZoom] = useState<"1" | "2">("1");
  return (
    <div className="fg-frame fg-road" style={{ "--fg-z": zoom } as CSSProperties}>
      <div className="fg-tb">
        <span className="fg-b-h3">Roadmap</span>
        <Badge variant="plain">{zoom === "2" ? "Q1 2027" : "H1 2027"}</Badge>
        <span className="fg-tb-end">
          <Segmented
            size="sm"
            label="Time scale"
            value={zoom}
            onChange={(v) => setZoom(v as "1" | "2")}
            options={[
              { value: "1", label: "Half year" },
              { value: "2", label: "Quarter" },
            ]}
          />
          <Button size="sm">
            <Icon icon={PlusIcon} size={12} variant="mono" />
            Project
          </Button>
        </span>
      </div>
      <div className="fg-road-b">
        <div className="fg-road-r fg-road-h">
          <div className="fg-road-l fg-faint">Project</div>
          <div className="fg-road-t">
            <div className="fg-road-m">
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>
        {PROJECTS.map((p) => (
          <div key={p.name} className="fg-road-r">
            <div className="fg-road-l">
              <Icon icon={BoxIcon} size={12} variant="mono" />
              <span className="fg-trunc">{p.name}</span>
              {p.owner ? (
                <Avatar name={p.owner[0]} hue={p.owner[1]} />
              ) : (
                <Avatar name="Nobody" variant="empty" />
              )}
            </div>
            <div className="fg-road-t">
              <span
                className={p.planned ? "fg-road-bar fg-ghost" : "fg-road-bar"}
                style={{ "--s": p.s, "--e": p.e, "--p": `${p.p}%` } as CSSProperties}
                role="img"
                aria-label={`${p.name}: ${p.label}`}
              >
                <b>{p.label}</b>
              </span>
            </div>
          </div>
        ))}
        <div className="fg-road-now" aria-hidden="true">
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
