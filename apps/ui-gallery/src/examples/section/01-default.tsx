import { Section, SectionBody, SectionHead } from "@forgeron/ui";

export default function Default() {
  return (
    <Section style={{ width: 420 }}>
      <SectionHead index="/0.1" title="Members" />
      <SectionBody>The people of the workspace.</SectionBody>
    </Section>
  );
}
