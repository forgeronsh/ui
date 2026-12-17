import {
  ArrowDown01Icon,
  BellIcon,
  BoxIcon,
  Calendar01Icon,
  ChartNoAxesColumnIcon,
  CommandIcon,
  InboxIcon,
  LayerIcon,
  ListFilterIcon,
  PanelRightIcon,
  PlusIcon,
  Search01Icon,
  CustomizeIcon,
  SquarePenIcon,
  StarIcon,
  UserCircleIcon,
  UserIcon,
  XIcon,
} from "@forgeron/icons";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Checkbox,
  Count,
  Icon,
  IconButton,
  Pills,
  PixelBar,
  PriorityGlyph,
  ProgressRing,
  StatusGlyph,
  type BadgeTone,
} from "@forgeron/ui";
import { useState } from "react";

type Status = "progress" | "review" | "todo" | "backlog";
interface Issue {
  id: string;
  title: string;
  priority: 0 | 1 | 2 | 3 | 4;
  status: Status;
  labels: ReadonlyArray<[string, BadgeTone]>;
  due?: string;
  sub?: [number, number];
  owner?: string;
  date: string;
}

const groups: ReadonlyArray<{ status: Status; name: string; total: number; issues: Issue[] }> = [
  {
    status: "progress",
    name: "In progress",
    total: 3,
    issues: [
      {
        id: "PRD-128",
        title: "Redesign the dashboard home screen",
        priority: 1,
        status: "progress",
        labels: [["Design", "violet"]],
        owner: "Inès Martin",
        date: "Mar 31",
      },
      {
        id: "PRD-124",
        title: "Detect the system theme automatically",
        priority: 2,
        status: "progress",
        labels: [["UX", "success"]],
        due: "Tomorrow",
        owner: "Théo Garnier",
        date: "Mar 31",
      },
      {
        id: "PRD-121",
        title: "Fix date sorting in the companies table",
        priority: 3,
        status: "review",
        labels: [["Bug", "danger"]],
        owner: "Camille Roux",
        date: "Mar 30",
      },
    ],
  },
  {
    status: "todo",
    name: "Todo",
    total: 3,
    issues: [
      {
        id: "PRD-131",
        title: "Export issues as CSV",
        priority: 2,
        status: "todo",
        labels: [["API", "info"]],
        date: "Apr 1",
      },
      {
        id: "PRD-130",
        title: "Write the API integration guide",
        priority: 4,
        status: "todo",
        labels: [["Docs", "warning"]],
        owner: "Sacha Lemoine",
        date: "Apr 1",
      },
      {
        id: "PRD-129",
        title: "Search issues from the command palette",
        priority: 0,
        status: "todo",
        labels: [],
        sub: [1, 4],
        owner: "Inès Martin",
        date: "Apr 1",
      },
    ],
  },
  {
    status: "backlog",
    name: "Backlog",
    total: 21,
    issues: [
      {
        id: "PRD-119",
        title: "Update the colour tokens of the dark theme",
        priority: 0,
        status: "backlog",
        labels: [["Design", "violet"]],
        date: "Mar 28",
      },
      {
        id: "PRD-117",
        title: "Prepare the cycle 14 demo",
        priority: 4,
        status: "backlog",
        labels: [],
        owner: "Nadia Benali",
        date: "Mar 27",
      },
    ],
  },
];

const views = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "backlog", label: "Backlog" },
] as const;

export default function Issues() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(["PRD-128", "PRD-124"]));
  const [view, setView] = useState<(typeof views)[number]["value"]>("all");
  const toggle = (id: string) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const shown = groups.filter((g) =>
    view === "all" ? true : view === "backlog" ? g.status === "backlog" : g.status !== "backlog",
  );

  return (
    <div className="fg-app" style={{ width: "100%" }}>
      <aside className="fg-side" aria-label="Navigation">
        <div className="fg-ws">
          <Avatar name="Atelier Nord" size={20} variant="ink" />
          <span className="fg-ws-name">Atelier Nord</span>
          <Icon icon={ArrowDown01Icon} size={12} variant="mono" style={{ color: "var(--ink-3)" }} />
          <span className="fg-ws-tools">
            <IconButton icon={Search01Icon} label="Search" size="sm" />
            <IconButton icon={SquarePenIcon} label="New issue" size="sm" variant="boxed" />
          </span>
        </div>
        <a className="fg-nav-i" href="#inbox">
          <Icon icon={InboxIcon} size={12} variant="mono" />
          Inbox
          <Count value={4} tone="ink" />
        </a>
        <a className="fg-nav-i" href="#mine">
          <Icon icon={UserCircleIcon} size={12} variant="mono" />
          My issues
        </a>
        <div className="fg-nav-l">
          Workspace
          <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
        </div>
        <a className="fg-nav-i" href="#projects">
          <Icon icon={BoxIcon} size={12} variant="mono" />
          Projects
        </a>
        <a className="fg-nav-i" href="#views">
          <Icon icon={LayerIcon} size={12} variant="mono" />
          Views
        </a>
        <a className="fg-nav-i" href="#reports">
          <Icon icon={ChartNoAxesColumnIcon} size={12} variant="mono" />
          Reports
        </a>
        <div className="fg-nav-l">
          Your teams
          <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
        </div>
        <a className="fg-nav-i" href="#product">
          <Avatar name="Product" size={16} hue="blue" />
          Product
        </a>
        <div className="fg-nav-sub">
          <a className="fg-nav-i" href="#issues" aria-current="page">
            Issues
          </a>
          <a className="fg-nav-i" href="#cycles">
            Cycles
          </a>
          <a className="fg-nav-i" href="#team-projects">
            Projects
          </a>
        </div>
        <a className="fg-nav-i" href="#sales">
          <Avatar name="Ventes" size={16} hue="green" />
          Sales
        </a>
        <div className="fg-trial">
          <div className="fg-trial-h">
            Getting started
            <PixelBar value={4} max={6} label="4 of 6 steps" />
          </div>
          <span className="fg-trial-p">
            Two steps left: invite the team and connect the repository.
          </span>
        </div>
      </aside>

      <section className="fg-main" aria-label="Issues">
        <div className="fg-tb">
          <Breadcrumb
            items={[
              {
                label: (
                  <>
                    <Avatar name="Product" size={16} hue="blue" />
                    Product
                  </>
                ),
                href: "#product",
              },
              { label: <b>Issues</b> },
            ]}
          />
          <IconButton icon={StarIcon} label="Add to favourites" size="sm" />
          <span className="fg-tb-end">
            <AvatarGroup
              names={["Inès Martin", "Théo Garnier", "Camille Roux"]}
              size={16}
              style={{ marginRight: 6 }}
            />
            <IconButton icon={BellIcon} label="Notifications" size="sm" />
            <IconButton icon={PanelRightIcon} label="Side panel" size="sm" />
          </span>
        </div>
        <div className="fg-tb fg-tb-sub">
          <Pills label="View" options={views} value={view} onChange={setView} />
          <span className="fg-tb-end">
            <Button size="sm">
              <Icon icon={ListFilterIcon} size={12} variant="mono" />
              Filter
            </Button>
            <Button size="sm">
              <Icon icon={CustomizeIcon} size={12} variant="mono" />
              Display
            </Button>
          </span>
        </div>
        <div className="fg-list">
          {shown.map((g) => (
            <div key={g.status} role="group" aria-label={g.name}>
              <div className="fg-grp-h">
                <StatusGlyph status={g.status} size={12} />
                {g.name}
                <span style={{ color: "var(--ink-3)", fontWeight: 400 }}>{g.total}</span>
                <IconButton icon={PlusIcon} label={`Add an issue to ${g.name}`} size="sm" />
              </div>
              {g.issues.map((issue) => {
                const on = selected.has(issue.id);
                return (
                  <div key={issue.id} className={on ? "fg-irow fg-sel" : "fg-irow"}>
                    <Checkbox
                      label=""
                      checked={on}
                      onChange={() => toggle(issue.id)}
                      aria-label={`Select ${issue.id}`}
                    />
                    <PriorityGlyph level={issue.priority} size={12} />
                    <span className="fg-irow-id">{issue.id}</span>
                    <StatusGlyph status={issue.status} size={12} />
                    <span className="fg-irow-t">{issue.title}</span>
                    <span className="fg-irow-meta">
                      {issue.sub ? (
                        <>
                          <ProgressRing
                            value={issue.sub[0]}
                            max={issue.sub[1]}
                            tone="warning"
                            size="sm"
                          />
                          {issue.sub[0]}/{issue.sub[1]}
                        </>
                      ) : null}
                      {issue.labels.map(([name, tone]) => (
                        <Badge key={name} variant="outline" tone={tone} dot>
                          {name}
                        </Badge>
                      ))}
                      {issue.due ? (
                        <Badge variant="outline" icon={Calendar01Icon} className="fg-due-soon">
                          {issue.due}
                        </Badge>
                      ) : null}
                      {issue.owner ? (
                        <Avatar name={issue.owner} size={16} />
                      ) : (
                        <Avatar name="" size={16} variant="empty" />
                      )}
                      {issue.date}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div
          className={selected.size ? "fg-selbar" : "fg-selbar fg-off"}
          role="toolbar"
          aria-label="Selection"
        >
          <span className="fg-selbar-n">{selected.size} selected</span>
          <span className="fg-vr" />
          <Button variant="ghost" size="sm">
            <StatusGlyph status="todo" size={12} />
            Status
          </Button>
          <Button variant="ghost" size="sm">
            <Icon icon={UserIcon} size={12} variant="mono" />
            Assign
          </Button>
          <Button variant="ghost" size="sm">
            <Icon icon={CommandIcon} size={12} variant="mono" />
            Actions
          </Button>
          <IconButton
            icon={XIcon}
            label="Clear the selection"
            size="sm"
            onClick={() => setSelected(new Set())}
          />
        </div>
      </section>
    </div>
  );
}
