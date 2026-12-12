import { Badge, Button, Inline } from "@forgeron/ui";

export default function Default() {
  return (
    <Inline gap={2}>
      <Button>Save</Button>
      <Button variant="ghost">Cancel</Button>
      <Badge>Draft</Badge>
    </Inline>
  );
}
