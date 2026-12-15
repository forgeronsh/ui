import { StepsBar } from "@forgeron/ui";

export default function Flow() {
  return (
    <div style={{ width: 520 }}>
      <StepsBar steps={["Account", "Workspace", "Invite", "Done"]} current={2} />
    </div>
  );
}
