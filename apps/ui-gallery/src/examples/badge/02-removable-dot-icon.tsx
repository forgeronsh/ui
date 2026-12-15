import { LockIcon } from "@forgeron/icons";
import { Badge } from "@forgeron/ui";

export default function RemovableDotIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      <Badge tone="info" onRemove={() => {}} removeLabel="Remove B2B">
        B2B
      </Badge>
      <Badge tone="success" dot>
        Full time
      </Badge>
      <Badge icon={LockIcon}>Private</Badge>
    </div>
  );
}
