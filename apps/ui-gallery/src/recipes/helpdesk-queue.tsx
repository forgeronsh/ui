// A helpdesk queue: filter the requests by state, pick one, see who has it. Only the public API.
import {
  Avatar,
  Badge,
  Button,
  Inline,
  ListRow,
  ListRowLeading,
  ListRowMeta,
  ListRowTitle,
  ListRowTrailing,
  Panel,
  Stack,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

type State = "new" | "waiting" | "solved";

const REQUESTS: Array<{ id: string; title: string; who: string; state: State; age: string }> = [
  { id: "r1", title: "The invoice export is empty", who: "Léa Martin", state: "new", age: "4 min" },
  {
    id: "r2",
    title: "Cannot invite a colleague",
    who: "Tom Garnier",
    state: "waiting",
    age: "1 h",
  },
  { id: "r3", title: "Late delivery on order 1182", who: "Camille Roy", state: "new", age: "2 h" },
  {
    id: "r4",
    title: "Change of billing address",
    who: "Hugo Bernard",
    state: "solved",
    age: "1 d",
  },
];
const TONE = { new: "danger", waiting: "warning", solved: "success" } as const;

export default function HelpdeskQueue() {
  const [filter, setFilter] = useState<State | "all">("all");
  const [picked, setPicked] = useState("r1");
  const shown = REQUESTS.filter((r) => filter === "all" || r.state === filter);
  return (
    <Stack gap={3} style={{ width: 480 }}>
      <Inline gap={2}>
        {(["all", "new", "waiting", "solved"] as const).map((f) => (
          <Button
            key={f}
            size="sm"
            variant={filter === f ? "primary" : "secondary"}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
      </Inline>
      <Panel>
        {shown.map((r) => (
          <ListRow key={r.id} aria-selected={picked === r.id} onClick={() => setPicked(r.id)}>
            <ListRowLeading>
              <Avatar name={r.who} />
            </ListRowLeading>
            <ListRowTitle>{r.title}</ListRowTitle>
            <ListRowMeta>{r.age}</ListRowMeta>
            <ListRowTrailing>
              <Badge tone={TONE[r.state]} dot>
                {r.state}
              </Badge>
            </ListRowTrailing>
          </ListRow>
        ))}
      </Panel>
      <Text scale="caption">
        {shown.length} request{shown.length === 1 ? "" : "s"}, {picked} picked
      </Text>
    </Stack>
  );
}
