import { Clock01Icon } from "@forgeron/icons";
import { Avatar, Badge } from "@forgeron/ui";

export default function Plain() {
  return (
    <div className="fg-mline">
      <Badge variant="plain" tone="success" dot>
        Live
      </Badge>
      <Badge variant="plain" tone="violet" dot>
        Design
      </Badge>
      <Badge variant="plain" icon={Clock01Icon}>
        Apr 8
      </Badge>
      <Badge tone="danger">Overdue</Badge>
      <Avatar name="Lea Martin" />
    </div>
  );
}
