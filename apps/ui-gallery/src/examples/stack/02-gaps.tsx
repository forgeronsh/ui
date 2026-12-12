import { Stack } from "@forgeron/ui";

export default function Gaps() {
  return (
    <Stack gap={6} style={{ width: 240 }}>
      {([1, 4, 8] as const).map((gap) => (
        <Stack key={gap} gap={gap}>
          <span>Gap {gap}</span>
          <span>Second line</span>
        </Stack>
      ))}
    </Stack>
  );
}
