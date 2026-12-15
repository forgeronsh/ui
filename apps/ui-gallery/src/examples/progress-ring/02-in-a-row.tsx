import { Badge, ProgressRing } from "@forgeron/ui";

export default function InARow() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Badge>
        <ProgressRing value={3} max={8} size="sm" />3 of 8
      </Badge>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <ProgressRing value={62} label="Sprint" />
        Sprint 14, 62%
      </span>
    </div>
  );
}
