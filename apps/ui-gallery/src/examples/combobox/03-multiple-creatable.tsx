import { Combobox, type ComboboxOption } from "@forgeron/ui";
import { useState } from "react";

const labels: ComboboxOption[] = [
  { value: "design", label: "Design", tone: "violet" },
  { value: "ux", label: "UX", tone: "success" },
  { value: "bug", label: "Bug", tone: "danger" },
  { value: "api", label: "API", tone: "info" },
  { value: "docs", label: "Docs", tone: "warning" },
];

export default function MultipleCreatable() {
  const [chosen, setChosen] = useState<string[]>(["design", "ux"]);
  const [options, setOptions] = useState(labels);
  return (
    <Combobox
      multiple
      label="Labels"
      placeholder="Add a label"
      options={options}
      value={chosen}
      onChange={setChosen}
      onCreate={(text) => {
        const made = { value: text.toLowerCase().replace(/\s+/g, "-"), label: text };
        setOptions((o) => [...o, made]);
        return made;
      }}
    />
  );
}
