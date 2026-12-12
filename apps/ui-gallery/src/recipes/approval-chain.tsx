// An approval chain: who signs in which order, where it stands, and what you can do now.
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
  StatusGlyph,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

type Step = { who: string; role: string; state: "done" | "review" | "todo" | "canceled" };

const START: Step[] = [
  { who: "Léa Martin", role: "Requester", state: "done" },
  { who: "Tom Garnier", role: "Team lead", state: "review" },
  { who: "Camille Roy", role: "Finance", state: "todo" },
];

export default function ApprovalChain() {
  const [steps, setSteps] = useState(START);
  const current = steps.findIndex((s) => s.state === "review");
  const decide = (state: Step["state"]) =>
    setSteps((all) =>
      all.map((s, i) => {
        if (i === current) return { ...s, state };
        if (state === "done" && i === current + 1) return { ...s, state: "review" };
        return s;
      }),
    );
  const rejected = steps.some((s) => s.state === "canceled");
  return (
    <Stack gap={3} style={{ width: 460 }}>
      <Inline justify="between" align="center">
        <Text scale="title-1" as="h2">
          Purchase of 3 racks
        </Text>
        <Badge tone={rejected ? "danger" : current < 0 ? "success" : "warning"} dot>
          {rejected ? "Rejected" : current < 0 ? "Approved" : "In review"}
        </Badge>
      </Inline>
      <Panel>
        {steps.map((s) => (
          <ListRow key={s.who}>
            <ListRowLeading>
              <StatusGlyph status={s.state} />
            </ListRowLeading>
            <ListRowTitle>{s.who}</ListRowTitle>
            <ListRowMeta>{s.role}</ListRowMeta>
            <ListRowTrailing>
              <Avatar name={s.who} />
            </ListRowTrailing>
          </ListRow>
        ))}
      </Panel>
      {current >= 0 && !rejected ? (
        <Inline gap={2}>
          <Button variant="primary" onClick={() => decide("done")}>
            Approve
          </Button>
          <Button variant="danger" onClick={() => decide("canceled")}>
            Reject
          </Button>
        </Inline>
      ) : null}
    </Stack>
  );
}
