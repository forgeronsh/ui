import { Badge, Stack } from "@forgeron/ui";

export default function Default() {
  return (
    <Stack gap={2} style={{ width: 240 }}>
      <Badge>Open</Badge>
      <Badge>In review</Badge>
      <Badge>Done</Badge>
    </Stack>
  );
}
