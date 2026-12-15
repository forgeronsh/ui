import { Count } from "@forgeron/ui";

export default function Counts() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <Count value={3} />
      <Count value={128} />
      <Count value={4} tone="ink" />
    </div>
  );
}
