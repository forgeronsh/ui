import { MilestonePicker, type Milestone } from "@forgeron/ui";
import { useState } from "react";

const milestones: Milestone[] = [
  { id: "alpha", name: "Alpha", progress: 100, target: "2026-11-30" },
  { id: "beta", name: "Private beta", progress: 60, target: "2027-01-15" },
  { id: "ga", name: "General availability", progress: 10, target: "2027-03-01" },
  { id: "eu", name: "EU region", progress: 0 },
];

export default function Default() {
  const [milestone, setMilestone] = useState<string | null>("beta");
  return (
    <>
      <MilestonePicker
        milestones={milestones}
        value={milestone}
        onChange={setMilestone}
        clearable
      />
      <MilestonePicker milestones={milestones} defaultValue="alpha" markOnly />
    </>
  );
}
