// An inbox: a list with unread marks, and the one you opened beside it.
import {
  Grid,
  Led,
  ListRow,
  ListRowLeading,
  ListRowMeta,
  ListRowTitle,
  Panel,
  PanelBody,
  Stack,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

const START = [
  {
    id: "m1",
    from: "Tom Garnier",
    subject: "Dock 3 is free at 9",
    body: "The truck can come in at nine.",
    read: false,
    at: "09:12",
  },
  {
    id: "m2",
    from: "Camille Roy",
    subject: "Invoice 1182",
    body: "Please check the amount before Friday.",
    read: false,
    at: "Yesterday",
  },
  {
    id: "m3",
    from: "Hugo Bernard",
    subject: "Notes of the meeting",
    body: "Three decisions, two open questions.",
    read: true,
    at: "Mon",
  },
];

export default function Inbox() {
  const [mails, setMails] = useState(START);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = mails.find((m) => m.id === openId);
  const pick = (id: string) => {
    setOpenId(id);
    setMails((all) => all.map((m) => (m.id === id ? { ...m, read: true } : m)));
  };
  return (
    <Grid columns={2} gap={4} style={{ width: 680 }}>
      <Panel>
        {mails.map((m) => (
          <ListRow key={m.id} aria-selected={openId === m.id} onClick={() => pick(m.id)}>
            <ListRowLeading>{m.read ? null : <Led tone="success" />}</ListRowLeading>
            <ListRowTitle>
              {m.from}: {m.subject}
            </ListRowTitle>
            <ListRowMeta>{m.at}</ListRowMeta>
          </ListRow>
        ))}
      </Panel>
      <Panel>
        <PanelBody>
          {open ? (
            <Stack gap={2}>
              <Text scale="title-1" as="h2">
                {open.subject}
              </Text>
              <Text scale="caption">{open.from}</Text>
              <Text as="p">{open.body}</Text>
            </Stack>
          ) : (
            <Text scale="caption">Pick a message.</Text>
          )}
        </PanelBody>
      </Panel>
    </Grid>
  );
}
