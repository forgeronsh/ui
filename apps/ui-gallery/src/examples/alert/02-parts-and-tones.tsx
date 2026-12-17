import { Alert, AlertDescription, AlertTitle } from "@forgeron/ui";

export default function PartsAndTones() {
  return (
    <div style={{ display: "grid", gap: 8, width: 340 }}>
      <Alert tone="success">
        <AlertTitle>Workspace restored.</AlertTitle>{" "}
        <AlertDescription>Every page is back where it was.</AlertDescription>
      </Alert>
      <Alert tone="warning" title="Your quota is almost used.">
        92% of this month's runs are spent.
      </Alert>
      <Alert tone="neutral" title="Read only.">
        Ask an admin to edit this view.
      </Alert>
    </div>
  );
}
