import { Badge, Inline } from "@forgeron/ui";

export default function BetweenAndWrap() {
  return (
    <div style={{ width: 280 }}>
      <Inline justify="between">
        <strong>Labels</strong>
        <span>3</span>
      </Inline>
      <Inline wrap gap={1}>
        {["bug", "design", "docs", "infra", "ux", "release"].map((l) => (
          <Badge key={l}>{l}</Badge>
        ))}
      </Inline>
    </div>
  );
}
