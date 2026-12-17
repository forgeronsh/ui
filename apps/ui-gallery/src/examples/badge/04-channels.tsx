import { EnvTag } from "@forgeron/ui";

export default function Channels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      <EnvTag env="production" />
      <EnvTag env="channel">Beta</EnvTag>
      <EnvTag env="preview">feat/invoices</EnvTag>
    </div>
  );
}
