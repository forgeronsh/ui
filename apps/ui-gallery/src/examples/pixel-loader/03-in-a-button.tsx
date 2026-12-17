import { Badge, Button, PixelLoader } from "@forgeron/ui";

export default function InAButton() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Button variant="primary" disabled>
        <PixelLoader pattern="orbit" />
        Sending…
      </Button>
      <Badge>
        <PixelLoader pattern="radar" size="sm" label="Syncing" />
        Syncing
      </Badge>
    </div>
  );
}
