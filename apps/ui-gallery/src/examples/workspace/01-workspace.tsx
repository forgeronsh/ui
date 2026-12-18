import {
  BoxIcon,
  Home01Icon,
  InboxIcon,
  Settings01Icon,
  SquarePenIcon,
  Search01Icon,
  Sun01Icon,
  UserCircleIcon,
  ZapIcon,
} from "@forgeron/icons";
import {
  AccountMenu,
  AppSwitcher,
  Button,
  IconButton,
  WorkspaceShell,
  type WorkspaceApp,
} from "@forgeron/ui";

const apps: WorkspaceApp[] = [
  { id: "tasks", name: "Tasks", summary: "Issues, cycles and projects", url: "#tasks" },
  { id: "notes", name: "Notes", summary: "Notes of the team", url: "#notes" },
  { id: "helpdesk", name: "Helpdesk", summary: "Customer requests", url: "#helpdesk" },
  { id: "admin", name: "Administration", summary: "People, teams and apps", url: "#admin" },
];

export default function Workspace() {
  return (
    <WorkspaceShell
      className="fg-ws-framed"
      label="Tasks"
      switcher={
        <AppSwitcher
          organization="Atelier Moreau"
          apps={apps}
          current="tasks"
          hub="#hub"
          system={["admin"]}
        />
      }
      tools={
        <>
          <IconButton icon={Search01Icon} label="Search" size="sm" />
          <IconButton icon={SquarePenIcon} label="New issue" size="sm" variant="boxed" />
        </>
      }
      nav={[
        {
          items: [
            { label: "Today", href: "#today", icon: Sun01Icon },
            { label: "Inbox", href: "#inbox", icon: InboxIcon, count: 3, strong: true },
            { label: "My issues", href: "#mine", icon: UserCircleIcon, count: 5 },
          ],
        },
        {
          title: "Organization",
          items: [
            { label: "All issues", href: "#issues", icon: ZapIcon, current: true },
            { label: "Projects", href: "#projects", icon: BoxIcon },
          ],
        },
      ]}
      account={
        <AccountMenu
          wide
          person={{ name: "Tom Garnier", email: "tom@moreau.example", detail: "Support" }}
          links={[
            { label: "Your account", href: "#account", icon: UserCircleIcon },
            { label: "Hub", href: "#hub", icon: Home01Icon },
            { label: "Administration", href: "#admin", icon: Settings01Icon },
          ]}
          signOut={{ label: "Sign out of every app", href: "#sign-out" }}
        />
      }
      title={
        <>
          <a href="#ops">Operations</a>
          <span className="fg-faint">/</span>
          <b>Issues</b>
        </>
      }
      actions={
        <Button size="sm" variant="primary">
          New issue
        </Button>
      }
    >
      <div className="fg-ws-body">
        <p className="fg-muted">The app's page goes here, under its title bar.</p>
      </div>
    </WorkspaceShell>
  );
}
