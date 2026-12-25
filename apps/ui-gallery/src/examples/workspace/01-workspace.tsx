import {
  BoxIcon,
  BubbleChatIcon,
  InboxIcon,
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
  NotificationBell,
  WorkspaceFoot,
  WorkspaceShell,
  type WorkspaceApp,
  type WorkspaceNotification,
  type WorkspaceTheme,
} from "@forgeron/ui";
import { useState } from "react";

const apps: WorkspaceApp[] = [
  { id: "tasks", name: "Tasks", summary: "Issues, cycles and projects", url: "#tasks", waiting: 1 },
  { id: "notes", name: "Notes", summary: "Notes of the team", url: "#notes" },
  { id: "helpdesk", name: "Helpdesk", summary: "Customer requests", url: "#helpdesk", waiting: 2 },
  { id: "admin", name: "Administration", summary: "People, teams and apps", url: "#admin" },
];

const latest: WorkspaceNotification[] = [
  {
    id: "1",
    app: { name: "Tasks" },
    title: "Hugo mentioned you",
    body: "Can you check the printer first?",
    href: "#tasks",
    when: "4 min",
  },
  {
    id: "2",
    app: { name: "Helpdesk" },
    title: "Studio Kern replied",
    body: "Where is order 2208?",
    href: "#helpdesk",
    when: "18 min",
    count: 3,
  },
  {
    id: "3",
    app: { name: "Notes" },
    title: "“Returns” has changed",
    body: "Inès updated a page you follow",
    href: "#notes",
    when: "Tuesday",
    read: true,
  },
];

export default function Workspace() {
  const [notifications, setNotifications] = useState(latest);
  const [theme, setTheme] = useState<WorkspaceTheme>("light");
  const read = (id?: string) =>
    setNotifications((all) => all.map((n) => (!id || n.id === id ? { ...n, read: true } : n)));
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
          organizations={[{ name: "Moreau Foundation", url: "#foundation" }]}
          system={["admin"]}
        />
      }
      tools={<IconButton icon={Search01Icon} label="Search" size="sm" />}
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
        <WorkspaceFoot>
          <AccountMenu
            wide
            person={{ name: "Tom Girard", email: "tom@moreau.example" }}
            links={[
              { label: "Your account", href: "#account", icon: UserCircleIcon },
              { label: "Use with Claude", href: "#claude", icon: BubbleChatIcon },
            ]}
            theme={theme}
            onThemeChange={setTheme}
            signOut={{ label: "Sign out of every app", href: "#sign-out" }}
          />
          <NotificationBell
            up
            notifications={notifications}
            unread={notifications.filter((n) => !n.read).length}
            onOpen={(n) => read(n.id)}
            onReadAll={() => read()}
            allHref="#notifications"
            settingsHref="#settings"
          />
        </WorkspaceFoot>
      }
      title={<b>All issues</b>}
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
