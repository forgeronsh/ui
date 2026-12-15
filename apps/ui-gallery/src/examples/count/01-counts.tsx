import { Count } from "@forgeron/ui";

export default function Counts() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Count value={4} />
      <Count value={38} />
      <Count value={12} tone="ink" />
      <Count value={240} max={99} tone="ink" />
    </div>
  );
}
