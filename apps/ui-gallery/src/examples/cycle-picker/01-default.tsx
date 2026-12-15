import { CyclePicker, type Cycle } from "@forgeron/ui";
import { useState } from "react";

const cycles: Cycle[] = [
  { id: "c11", number: 11, start: "2026-11-23", end: "2026-12-06" },
  { id: "c12", number: 12, start: "2026-12-07", end: "2026-12-20" },
  { id: "c13", number: 13, start: "2026-12-21", end: "2027-01-03" },
  { id: "c14", number: 14, name: "Cycle 14 · Launch", start: "2027-01-04", end: "2027-01-17" },
];

export default function Default() {
  const [cycle, setCycle] = useState<string | null>("c12");
  return (
    <>
      <CyclePicker cycles={cycles} today="2026-12-15" value={cycle} onChange={setCycle} clearable />
      <CyclePicker cycles={cycles} today="2026-12-15" defaultValue="c13" markOnly />
    </>
  );
}
