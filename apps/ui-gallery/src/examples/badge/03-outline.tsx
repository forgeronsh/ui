import { Calendar03Icon } from "@forgeron/icons";
import { Badge } from "@forgeron/ui";

export default function Outline() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      <Badge variant="outline" tone="violet" dot>
        Feature
      </Badge>
      <Badge variant="outline" tone="success" dot>
        UX
      </Badge>
      <Badge variant="outline" icon={Calendar03Icon}>
        Apr 8
      </Badge>
      <Badge variant="outline" mono>
        v1.4.0
      </Badge>
    </div>
  );
}
