import { AppTiles, type AppTilesApp } from "@forgeron/ui";

const apps: AppTilesApp[] = [
  { id: "helpdesk", name: "Helpdesk", url: "#helpdesk", tone: "blue", waiting: 2 },
  { id: "tasks", name: "Tasks", url: "#tasks", tone: "orange", waiting: 1 },
  { id: "knowledge", name: "Knowledge", url: "#knowledge", tone: "green" },
  { id: "crm", name: "CRM", url: "#crm", tone: "pink" },
  { id: "admin", name: "Administration", url: "#admin" },
];

export default function Tiles() {
  return (
    <div style={{ width: "100%", maxWidth: 712, margin: "0 auto" }}>
      <AppTiles apps={apps} allHref="#all" />
    </div>
  );
}
