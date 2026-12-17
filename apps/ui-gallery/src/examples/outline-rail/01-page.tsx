import { OutlineRail, useReadingHeading, type OutlineHeading } from "@forgeron/ui";
import { useRef } from "react";

const HEADINGS: ReadonlyArray<OutlineHeading> = [
  { id: "ol-before", label: "Before you start" },
  { id: "ol-tools", label: "Tools on the bench", level: 2 },
  { id: "ol-steps", label: "Steps" },
  { id: "ol-check", label: "Check the result", level: 2 },
  { id: "ol-owner", label: "Who to ask" },
];

export default function Page() {
  const root = useRef<HTMLDivElement>(null);
  const active = useReadingHeading(
    HEADINGS.map((h) => h.id),
    root,
    24,
  );
  return (
    <div style={{ display: "flex", gap: 16, width: 520, alignItems: "flex-start" }}>
      <div ref={root} style={{ flex: 1, height: 240, overflow: "auto", paddingRight: 8 }}>
        {HEADINGS.map((h) => (
          <section key={h.id} style={{ marginBottom: 16 }}>
            <h4 id={h.id} className="fg-b-h3" style={{ margin: "0 0 6px" }}>
              {h.label}
            </h4>
            <p className="fg-muted" style={{ fontSize: 13 }}>
              Unplug the press, clear the table and lay the parts in the order of the drawing. Each
              step has an owner, written next to it, so that the floor knows who to call.
            </p>
          </section>
        ))}
      </div>
      <OutlineRail
        headings={HEADINGS}
        active={active}
        onSelect={(id) =>
          root.current
            ?.querySelector(`#${id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      />
    </div>
  );
}
