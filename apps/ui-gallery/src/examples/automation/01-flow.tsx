import {
  AuthorizedIcon,
  BanIcon,
  CircleCheckIcon,
  CursorPointer01Icon,
  HandIcon,
  ListFilterIcon,
  Message01Icon,
  PlayIcon,
  Search01Icon,
  ArrowDown01Icon,
  ZapIcon,
  type IconDefinition,
} from "@forgeron/icons";
import { Badge, Button, Icon, IconButton, PriorityGlyph, Switch } from "@forgeron/ui";
import { useRef, useState, type ReactNode } from "react";

interface Step {
  icon: IconDefinition;
  color: string;
  name: string;
  kind: string;
  detail: ReactNode;
}

const steps: ReadonlyArray<Step> = [
  {
    icon: ZapIcon,
    color: "var(--info)",
    name: "Issue created",
    kind: "Trigger",
    detail: "In the Product team",
  },
  {
    icon: ListFilterIcon,
    color: "var(--bad)",
    name: "Filter",
    kind: "Condition",
    detail: (
      <span className="fg-fchip" style={{ height: 22, fontSize: 12, color: "var(--ink)" }}>
        <span>Priority</span>
        <span className="fg-op">is</span>
        <span>
          <PriorityGlyph level={1} size={12} />
          Urgent
        </span>
      </span>
    ),
  },
  {
    icon: AuthorizedIcon,
    color: "var(--vio)",
    name: "Assign",
    kind: "Action",
    detail: "To the person on call this week",
  },
  {
    icon: Message01Icon,
    color: "var(--ok)",
    name: "Send a message",
    kind: "Action",
    detail: "Channel #product-urgent",
  },
];

interface Run {
  n: number;
  when: string;
  canceled?: boolean;
  isNew?: boolean;
}

export default function Flow() {
  const [on, setOn] = useState(2);
  const [ok, setOk] = useState(2);
  const [running, setRunning] = useState(false);
  const [live, setLive] = useState(true);
  const [runs, setRuns] = useState<Run[]>([
    { n: 61, when: "3 days ago" },
    { n: 60, when: "3 days ago" },
    { n: 59, when: "4 days ago" },
    { n: 58, when: "canceled", canceled: true },
    { n: 57, when: "6 days ago" },
  ]);
  const [done, setDone] = useState(61);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const trial = () => {
    if (running) return;
    setRunning(true);
    setOk(0);
    let i = 0;
    const step = () => {
      if (i < steps.length) {
        setOn(i);
        setOk(i);
        i++;
        timer.current = setTimeout(step, 520);
        return;
      }
      setRuns((all) => [{ n: all[0]!.n + 1, when: "just now", isNew: true }, ...all].slice(0, 5));
      setDone((d) => d + 1);
      setRunning(false);
    };
    step();
  };

  return (
    <div className="fg-flow">
      <div className="fg-flow-c">
        {steps.map((s, i) => (
          <div key={s.name} style={{ display: "contents" }}>
            {i > 0 ? (
              <span className={i <= ok ? "fg-wire fg-ok" : "fg-wire"} aria-hidden="true" />
            ) : null}
            <button
              type="button"
              className={on === i ? "fg-node fg-on" : "fg-node"}
              onClick={() => setOn(i)}
            >
              <span className="fg-node-h">
                <span className="fg-node-ic" style={{ color: s.color }}>
                  <Icon icon={s.icon} size={12} variant="mono" />
                </span>
                <b>{s.name}</b>
                <Badge tone="neutral">{s.kind}</Badge>
              </span>
              <span className="fg-node-p">{s.detail}</span>
            </button>
          </div>
        ))}
        <div className="fg-flow-tools">
          <Button variant="ghost" size="sm">
            <Icon icon={Search01Icon} size={12} variant="mono" />
            100%
            <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
          </Button>
          <IconButton icon={HandIcon} label="Move the plane" size="sm" />
          <Button
            size="icon"
            variant="primary"
            aria-label="Select"
            style={{ width: 24, height: 24 }}
          >
            <Icon icon={CursorPointer01Icon} size={12} variant="mono" />
          </Button>
        </div>
      </div>
      <aside className="fg-flow-s" aria-label="Runs">
        <div className="fg-b-row">
          <span className="fg-b-h3">Runs</span>
          <span className="fg-sp fg-b-row">
            <Badge tone={live ? "success" : "neutral"} dot>
              {live ? "Live" : "Paused"}
            </Badge>
            <Switch checked={live} onCheckedChange={setLive} aria-label="Run the automation" />
          </span>
        </div>
        <div className="fg-stat4">
          <div>
            <span>Done</span>
            <b>{done}</b>
          </div>
          <div>
            <span>Failed</span>
            <b>0</b>
          </div>
          <div>
            <span>Running</span>
            <b>{running ? 1 : 0}</b>
          </div>
          <div>
            <span>Average time</span>
            <b>18 s</b>
          </div>
        </div>
        <span className="fg-tk-side-l" style={{ paddingTop: 4 }}>
          History
        </span>
        <div className="fg-b-col">
          {runs.map((r) => (
            <div key={r.n} className="fg-run" data-new={r.isNew ? "" : undefined}>
              <Icon
                icon={r.canceled ? BanIcon : CircleCheckIcon}
                size={12}
                variant="mono"
                style={{ color: r.canceled ? "var(--amber)" : "var(--ok)" }}
              />
              Run #{r.n}
              <span
                className={r.canceled ? undefined : "fg-faint"}
                style={r.canceled ? { color: "var(--warn)" } : undefined}
              >
                {r.when}
              </span>
            </div>
          ))}
        </div>
        <Button style={{ marginTop: "auto", width: "100%" }} onClick={trial} disabled={running}>
          <Icon icon={PlayIcon} size={12} variant="mono" />
          Run a trial
        </Button>
      </aside>
    </div>
  );
}
