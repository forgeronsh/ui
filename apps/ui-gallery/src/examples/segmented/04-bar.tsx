import { FilterIcon, GridViewIcon, Menu01Icon, PlusIcon } from "@forgeron/icons";
import { Button, Icon, Pills, Segmented } from "@forgeron/ui";
import { useState } from "react";

export default function Bar() {
  const [view, setView] = useState("board");
  return (
    <div className="fg-bar" style={{ width: "100%", flexWrap: "wrap" }}>
      <Pills
        label="Issues"
        options={[
          { value: "all", label: "All" },
          { value: "active", label: "Active", count: 12 },
          { value: "backlog", label: "Backlog" },
        ]}
      />
      <div className="fg-bar-end">
        <Button size="sm" variant="ghost">
          <Icon icon={FilterIcon} size={12} variant="mono" />
          Filter
        </Button>
        <Segmented
          size="sm"
          iconOnly
          label="Layout"
          value={view}
          onChange={setView}
          options={[
            { value: "list", label: <Icon icon={Menu01Icon} size={12} />, ariaLabel: "List" },
            { value: "board", label: <Icon icon={GridViewIcon} size={12} />, ariaLabel: "Board" },
          ]}
        />
        <Button size="sm" variant="primary">
          <Icon icon={PlusIcon} size={12} variant="mono" />
          New issue
        </Button>
      </div>
    </div>
  );
}
