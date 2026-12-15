import { ProgressRing } from "@forgeron/ui";

export default function Rings() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <ProgressRing value={25} size="sm" />
      <ProgressRing value={50} />
      <ProgressRing value={75} size="lg" label="Upload" />
      <ProgressRing value={100} tone="success" size="lg" />
      <ProgressRing value={60} tone="warning" size="lg" />
      <ProgressRing value={90} tone="danger" size="lg" />
    </div>
  );
}
