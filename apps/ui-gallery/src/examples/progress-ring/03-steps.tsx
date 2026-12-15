import { Button, ProgressRing } from "@forgeron/ui";
import { useState } from "react";

export default function Steps() {
  const [value, setValue] = useState(20);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <ProgressRing value={value} size="lg" label="Progress" />
      <span className="t-mono">{value}%</span>
      <Button size="sm" onClick={() => setValue((v) => Math.max(0, v - 30))}>
        −30
      </Button>
      <Button size="sm" onClick={() => setValue((v) => Math.min(100, v + 30))}>
        +30
      </Button>
    </div>
  );
}
