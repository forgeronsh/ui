import { ArrowDown01Icon, ArrowRight01Icon, RefreshIcon } from "@forgeron/icons";
import {
  Badge,
  Button,
  Icon,
  LogView,
  PixelLoader,
  Segmented,
  TimelinePips,
  type LogLine,
  type TimelineState,
} from "@forgeron/ui";
import { useEffect, useState } from "react";

interface Phase {
  name: string;
  took: string;
  lines: ReadonlyArray<LogLine>;
}

const PHASES: ReadonlyArray<Phase> = [
  {
    name: "Fetch the source",
    took: "2 s",
    lines: [
      { time: "14:02:09", text: "Cloning atelier-moreau/crm at v2.4.0 (8c1f2e0)" },
      { time: "14:02:11", text: "Commit signed by Léa Martin, key known" },
    ],
  },
  {
    name: "Install",
    took: "6 s",
    lines: [
      { time: "14:02:11", text: "Resolving 214 packages from the lockfile" },
      { time: "14:02:17", text: "214 packages, no install script run" },
    ],
  },
  {
    name: "Build pages",
    took: "9 s",
    lines: [
      { time: "14:02:17", text: "18 routes, 3 assets" },
      {
        time: "14:02:24",
        level: "warn",
        text: "Page /deals/[id] is 312 kB, above the 250 kB budget",
      },
      { time: "14:02:26", text: "Pages built" },
    ],
  },
  {
    name: "Check permissions",
    took: "3 s",
    lines: [
      { time: "14:02:26", text: "Reading the calls to the host: crm.contacts.read, mail.send" },
      { time: "14:02:29", text: "Every call is declared in the manifest" },
    ],
  },
  {
    name: "Seal",
    took: "1 s",
    lines: [{ time: "14:02:29", text: "Bundle sealed, digest sha256:4be1…09c2" }],
  },
];

// The failing run stops at the permissions check, on the line that says why.
const FAILED: LogLine = {
  time: "14:02:28",
  level: "error",
  text: "mail.send is used in src/deals/remind.ts:14 but not declared in the manifest",
};
const STOP = 3;

export default function Run() {
  const [outcome, setOutcome] = useState("passes");
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const fails = outcome === "fails";
  const end = fails ? STOP : PHASES.length;
  const running = at < end;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setAt((a) => a + 1), 700);
    return () => window.clearTimeout(t);
  }, [at, running]);

  const stateOf = (i: number): TimelineState => {
    if (i < at) return "done";
    if (i === at && running) return "current";
    if (i === STOP && fails && !running) return "declined";
    return "todo";
  };
  const restart = (o = outcome) => {
    setOutcome(o);
    setAt(0);
    setOpen(new Set());
  };
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div className="fg-build fg-frame">
      <header className="fg-build-h">
        <span className="fg-b-col">
          <b className="fg-b-h3">crm 2.4.0</b>
          <span className="fg-faint">Started by the release workflow, 14:02</span>
        </span>
        <span className="fg-sp fg-b-row">
          {running ? (
            <Badge variant="outline">
              <PixelLoader pattern="orbit" size="sm" />
              Building
            </Badge>
          ) : fails ? (
            <Badge tone="danger" dot>
              Failed
            </Badge>
          ) : (
            <Badge tone="success" dot>
              Sealed, 21 s
            </Badge>
          )}
          <TimelinePips states={PHASES.map((_, i) => stateOf(i))} />
        </span>
      </header>

      <div className="fg-build-phases">
        {PHASES.map((p, i) => {
          const state = stateOf(i);
          // A failure opens its phase on its own: the first thing to read is the line that broke.
          // `open` holds the phases the reader flipped from that default.
          const isOpen = state !== "todo" && (state === "declined") !== open.has(i);
          const lines = i === STOP && fails ? [...p.lines.slice(0, 1), FAILED] : p.lines;
          return (
            <section key={p.name} className="fg-build-phase" data-state={state}>
              <button
                type="button"
                aria-expanded={isOpen}
                disabled={state === "todo"}
                onClick={() => toggle(i)}
              >
                <Icon icon={isOpen ? ArrowDown01Icon : ArrowRight01Icon} size={10} variant="mono" />
                <span className="fg-build-mark">
                  {state === "current" ? <PixelLoader pattern="orbit" size="sm" /> : null}
                </span>
                <span className="fg-grow">{p.name}</span>
                {lines.some((l) => l.level === "warn") && state === "done" ? (
                  <Badge tone="warning">1 warning</Badge>
                ) : null}
                <span className="fg-mono fg-faint">
                  {state === "done" ? p.took : state === "declined" ? "2 s" : ""}
                </span>
              </button>
              {isOpen ? (
                <LogView
                  lines={state === "current" ? lines.slice(0, 1) : lines}
                  start={PHASES.slice(0, i).reduce((n, x) => n + x.lines.length, 1)}
                />
              ) : null}
            </section>
          );
        })}
      </div>

      <footer className="fg-build-f">
        <Segmented
          size="sm"
          label="Outcome of the run"
          value={outcome}
          onChange={restart}
          options={[
            { value: "passes", label: "Passes" },
            { value: "fails", label: "Fails" },
          ]}
        />
        <Button size="sm" className="fg-sp" disabled={running} onClick={() => restart()}>
          <Icon icon={RefreshIcon} size={12} variant="mono" />
          Run again
        </Button>
      </footer>
    </div>
  );
}
