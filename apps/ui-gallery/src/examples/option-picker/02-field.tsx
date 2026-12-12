import { OptionPicker } from "@forgeron/ui";

export default function Field() {
  return (
    <div style={{ width: 240 }}>
      <OptionPicker
        label="Visibility"
        variant="field"
        defaultValue={null}
        options={[
          { value: null, label: "Private" },
          { value: "team", label: "Team" },
          { value: "public", label: "Everyone" },
        ]}
      />
    </div>
  );
}
