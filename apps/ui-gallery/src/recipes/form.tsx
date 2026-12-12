// A form: labelled fields with a hint, a choice, a switch, and a submit that says what it did.
import {
  Button,
  Field,
  Input,
  Inline,
  Panel,
  PanelBody,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Stack,
  Switch,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

const REGIONS = [
  { value: "eu", label: "Europe (Paris)" },
  { value: "us", label: "United States (Ohio)" },
];

export default function Form() {
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const invalid = sent && name.trim() === "";
  return (
    <Panel style={{ width: 400 }}>
      <PanelBody>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Stack gap={4}>
            <Text scale="title-1" as="h2">
              New workspace
            </Text>
            <Field
              label="Name"
              hint="Shown to everyone you invite."
              error={invalid ? "A name is required." : undefined}
            >
              {(control) => (
                <Input {...control} value={name} onChange={(e) => setName(e.target.value)} />
              )}
            </Field>
            <Select items={REGIONS} defaultValue="eu">
              <SelectTrigger aria-label="Region">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                {REGIONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Inline gap={2} align="center">
              <Switch id="private" defaultChecked />
              <label htmlFor="private">Private to invited people</label>
            </Inline>
            <Inline justify="between" align="center">
              <Text scale="caption">{sent && !invalid ? `Created "${name}".` : " "}</Text>
              <Button type="submit" variant="primary">
                Create
              </Button>
            </Inline>
          </Stack>
        </form>
      </PanelBody>
    </Panel>
  );
}
