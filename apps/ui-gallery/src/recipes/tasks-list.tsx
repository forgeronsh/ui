// A tasks list: a panel of rows, a status glyph to tick, a priority badge. Only the public API.
import {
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
  type StatusKind,
} from "@forgeron/ui";
import { useState } from "react";

interface Task {
  id: string;
  title: string;
  due: string;
  status: StatusKind;
  urgent?: boolean;
}

const START: Task[] = [
  { id: "t1", title: "Count the pallets", due: "Today", status: "progress", urgent: true },
  { id: "t2", title: "Print the labels", due: "Today", status: "todo" },
  { id: "t3", title: "Call the carrier", due: "Fri", status: "todo" },
  { id: "t4", title: "Close the books", due: "Mon", status: "done" },
];

export default function TasksList() {
  const [tasks, setTasks] = useState(START);
  const toggle = (id: string) =>
    setTasks((all) =>
      all.map((t) => (t.id === id ? { ...t, status: t.status === "done" ? "todo" : "done" } : t)),
    );
  const open = tasks.filter((t) => t.status !== "done").length;
  return (
    <Stack gap={3} style={{ width: 460 }}>
      <Inline justify="between" align="center">
        <Text scale="title-1" as="h2">
          Tasks
        </Text>
        <Button size="sm" onClick={() => setTasks((all) => all.filter((t) => t.status !== "done"))}>
          Clear done
        </Button>
      </Inline>
      <Panel>
        {tasks.map((t) => (
          <ListRow key={t.id}>
            <ListRowLeading>
              <button type="button" aria-label={`Toggle ${t.title}`} onClick={() => toggle(t.id)}>
                <StatusGlyph status={t.status} />
              </button>
            </ListRowLeading>
            <ListRowTitle>{t.title}</ListRowTitle>
            <ListRowMeta>{t.due}</ListRowMeta>
            <ListRowTrailing>
              {t.urgent ? <Badge tone="danger">Urgent</Badge> : null}
            </ListRowTrailing>
          </ListRow>
        ))}
      </Panel>
      <Text scale="caption">{open} open</Text>
    </Stack>
  );
}
