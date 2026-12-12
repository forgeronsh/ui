import { Panel, PanelBody } from "@forgeron/ui";

export default function Default() {
  return (
    <Panel handles hatch style={{ width: 320 }}>
      <PanelBody style={{ padding: 16 }}>A flat body on the hatched field.</PanelBody>
    </Panel>
  );
}
