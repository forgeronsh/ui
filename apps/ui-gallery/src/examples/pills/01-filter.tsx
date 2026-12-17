import { Pills } from "@forgeron/ui";

export default function Filter() {
  return (
    <Pills
      label="Filter issues"
      options={[
        { value: "all", label: "All", count: 42 },
        { value: "active", label: "Active", count: 12 },
        { value: "backlog", label: "Backlog", count: 30 },
        { value: "archived", label: "Archived", disabled: true },
      ]}
    />
  );
}
