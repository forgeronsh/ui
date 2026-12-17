import { LogView, SearchBox, type LogLine } from "@forgeron/ui";
import { useState } from "react";

const LINES: ReadonlyArray<LogLine> = [
  { time: "14:02:11", text: "Reading stackforge.json, app crm 2.4.0" },
  { time: "14:02:11", text: "Resolving 214 packages from the lockfile" },
  { time: "14:02:14", text: "Building pages: 18 routes, 3 assets" },
  { time: "14:02:16", level: "warn", text: "Page /deals/[id] is 312 kB, above the 250 kB budget" },
  { time: "14:02:19", text: "Analysing permissions: crm.contacts.read, mail.send" },
  { time: "14:02:20", level: "error", text: "mail.send is used but not declared in the manifest" },
  { time: "14:02:20", text: "Build stopped after 9 s" },
];

export default function Build() {
  const [q, setQ] = useState("");
  return (
    <div className="fg-b-col" style={{ width: 560, gap: 8 }}>
      <SearchBox
        value={q}
        onChange={(e) => setQ(e.currentTarget.value)}
        placeholder="Search the log"
      />
      <LogView
        lines={LINES.filter((l) => !q || l.text.toLowerCase().includes(q.toLowerCase()))}
        query={q}
        empty="No line matches."
      />
    </div>
  );
}
