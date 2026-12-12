import { OptionPicker } from "@forgeron/ui";
import { useState } from "react";

const options = [
  { value: "low", label: "Low", hint: "when there is time" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High", hint: "this week" },
];

export default function Default() {
  const [value, setValue] = useState("normal");
  return <OptionPicker label="Urgency" options={options} value={value} onChange={setValue} />;
}
