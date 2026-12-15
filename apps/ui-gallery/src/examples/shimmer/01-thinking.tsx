import { PixelLoader, Shimmer } from "@forgeron/ui";

export default function Thinking() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <PixelLoader pattern="spiral" />
      <Shimmer>Thinking through the plan…</Shimmer>
    </div>
  );
}
