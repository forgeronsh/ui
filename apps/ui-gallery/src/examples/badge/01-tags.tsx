import { Badge } from "@forgeron/ui";

export default function Tags() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      <Badge>Internal</Badge>
      <Badge tone="violet">Design</Badge>
      <Badge tone="danger">Bug</Badge>
      <Badge tone="info">API</Badge>
      <Badge tone="warning">Docs</Badge>
      <Badge tone="success">Research</Badge>
      <Badge tone="strong">New</Badge>
    </div>
  );
}
