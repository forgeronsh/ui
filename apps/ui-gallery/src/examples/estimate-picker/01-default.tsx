import { SizePicker, type SizeLevel } from "@forgeron/ui";
import { useState } from "react";

export default function Default() {
  const [size, setSize] = useState<SizeLevel>(2);
  return (
    <>
      <SizePicker value={size} onChange={setSize} points={[0, 1, 2, 3, 5, 8]} />
      <SizePicker defaultValue={4} markOnly />
    </>
  );
}
