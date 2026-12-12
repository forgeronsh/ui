// A settings page: groups of rows, each a label, a hint and a control. Changes say they are saved.
import {
  Inline,
  Input,
  ListRow,
  ListRowMeta,
  ListRowTitle,
  ListRowTrailing,
  Panel,
  Stack,
  Switch,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

export default function SettingsPage() {
  const [saved, setSaved] = useState("All changes saved");
  const change = () => setSaved("Saved just now");
  return (
    <Stack gap={4} style={{ width: 520 }}>
      <Inline justify="between" align="center">
        <Text scale="title-1" as="h2">
          Settings
        </Text>
        <Text scale="caption">{saved}</Text>
      </Inline>
      <Stack gap={2}>
        <Text scale="caption">Profile</Text>
        <Panel>
          <ListRow>
            <ListRowTitle>Display name</ListRowTitle>
            <ListRowTrailing>
              <Input aria-label="Display name" defaultValue="Léa Martin" onChange={change} />
            </ListRowTrailing>
          </ListRow>
          <ListRow>
            <ListRowTitle>Email</ListRowTitle>
            <ListRowMeta>lea@example.com</ListRowMeta>
          </ListRow>
        </Panel>
      </Stack>
      <Stack gap={2}>
        <Text scale="caption">Notifications</Text>
        <Panel>
          {["Mentions", "Weekly digest", "Product news"].map((label, i) => (
            <ListRow key={label}>
              <ListRowTitle>{label}</ListRowTitle>
              <ListRowTrailing>
                <Switch aria-label={label} defaultChecked={i < 2} onCheckedChange={change} />
              </ListRowTrailing>
            </ListRow>
          ))}
        </Panel>
      </Stack>
    </Stack>
  );
}
