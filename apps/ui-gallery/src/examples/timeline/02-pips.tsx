import { TimelinePips, type TimelineState } from "@forgeron/ui";

const ROWS: ReadonlyArray<[string, ReadonlyArray<TimelineState>]> = [
  ["Laptop for the new hire", ["done", "done", "current", "todo"]],
  ["Training, CNC course", ["done", "declined"]],
  ["Clamps, 12 pieces", ["done", "skipped", "done", "done"]],
];

export default function Pips() {
  return (
    <div className="fg-b-col" style={{ width: 360, gap: 10 }}>
      {ROWS.map(([name, states]) => (
        <div key={name} className="fg-b-row">
          <span className="fg-grow">{name}</span>
          <TimelinePips states={states} />
        </div>
      ))}
    </div>
  );
}
