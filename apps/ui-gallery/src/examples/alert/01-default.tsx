import { Alert } from "@forgeron/ui";

export default function Default() {
  return (
    <div style={{ display: "grid", gap: 8, width: 340 }}>
      <Alert title="This flow is not published yet.">
        Its triggers stay idle until it is published.
      </Alert>
      <Alert tone="danger" title="Import stopped at row 82.">
        The “Domain” column is empty. Fill it in, then run the import again.
      </Alert>
    </div>
  );
}
