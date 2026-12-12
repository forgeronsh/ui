import { Text, type TextScale } from "@forgeron/ui";

const steps: TextScale[] = ["title-2", "title-3", "lead", "body", "small", "caption", "eyebrow"];

export default function Scale() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {steps.map((scale) => (
        <Text key={scale} as="p" scale={scale}>
          {scale}: the quick brown fox
        </Text>
      ))}
    </div>
  );
}
