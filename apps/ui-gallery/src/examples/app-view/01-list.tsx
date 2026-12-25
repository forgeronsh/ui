import {
  BoxIcon,
  Cancel01Icon,
  Flag01Icon,
  InboxIcon,
  PlusIcon,
  UserCircleIcon,
  ZapIcon,
} from "@forgeron/icons";
import {
  AppSwitcher,
  Avatar,
  Badge,
  Board,
  Button,
  DisplayButton,
  EmptyView,
  FilterButton,
  FilterLine,
  Icon,
  IconButton,
  ListGroup,
  ListRow,
  PersonPicker,
  Pills,
  PriorityGlyph,
  PriorityPicker,
  RowPick,
  SidePanel,
  StatusGlyph,
  StatusPicker,
  WorkspaceShell,
  type DisplayValue,
  type FilterField,
  type FilterValues,
  type PriorityLevel,
  type StatusKind,
} from "@forgeron/ui";
import { useState } from "react";

interface Issue {
  id: string;
  title: string;
  status: StatusKind;
  priority: PriorityLevel;
  owner: string | null;
  project?: string;
}

const names: Partial<Record<StatusKind, string>> = {
  todo: "Todo",
  progress: "In progress",
  review: "In review",
};
const columns: StatusKind[] = ["progress", "review", "todo"];
const people = ["Inès Martin", "Hugo Bernard", "Camille Roux"].map((name) => ({ id: name, name }));
const levels = ["No priority", "Urgent", "High", "Medium", "Low"];

const start: Issue[] = [
  {
    id: "OPS-41",
    title: "Replace the label printer of dock 2",
    status: "progress",
    priority: 1,
    owner: "Hugo Bernard",
    project: "Warehouse",
  },
  {
    id: "OPS-38",
    title: "Count the returns of November",
    status: "progress",
    priority: 3,
    owner: "Inès Martin",
    project: "Returns",
  },
  {
    id: "OPS-44",
    title: "New carrier: check the first ten parcels",
    status: "review",
    priority: 2,
    owner: "Camille Roux",
  },
  {
    id: "OPS-45",
    title: "Write the opening list of the shop",
    status: "todo",
    priority: 4,
    owner: null,
  },
  {
    id: "OPS-47",
    title: "Order boxes for January",
    status: "todo",
    priority: 3,
    owner: "Inès Martin",
    project: "Warehouse",
  },
];

const fields: FilterField[] = [
  {
    id: "status",
    label: "Status",
    icon: ZapIcon,
    options: columns.map((value) => ({
      value,
      label: names[value] ?? value,
      glyph: <StatusGlyph status={value} size={12} />,
    })),
  },
  {
    id: "owner",
    label: "Assignee",
    icon: UserCircleIcon,
    options: people.map(({ name }) => ({
      value: name,
      label: name,
      glyph: <Avatar name={name} size={16} />,
    })),
  },
];

export default function AppView() {
  const [issues, setIssues] = useState(start);
  const [filters, setFilters] = useState<FilterValues>({});
  const [view, setView] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const [closed, setClosed] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [display, setDisplay] = useState<DisplayValue>({
    layout: "list",
    group: "status",
    order: "priority",
    closed: false,
    marks: ["id", "project", "owner"],
  });
  const set = (id: string, part: Partial<Issue>) =>
    setIssues((all) => all.map((i) => (i.id === id ? { ...i, ...part } : i)));
  const flip = (list: string[], v: string) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
  const shown = issues.filter(
    (i) =>
      (view === "all" || i.owner === "Inès Martin") &&
      (!filters["status"] || filters["status"].includes(i.status)) &&
      (!filters["owner"] || filters["owner"].includes(i.owner ?? "")),
  );
  const current = issues.find((i) => i.id === open);
  const has = (mark: string) => display.marks.includes(mark);
  const person = (i: Issue) => (
    <Avatar name={i.owner ?? ""} size={20} {...(i.owner ? {} : { variant: "empty" as const })} />
  );
  const pickers = (i: Issue) => ({
    priority: (
      <PriorityPicker value={i.priority} onChange={(priority) => set(i.id, { priority })}>
        <PriorityGlyph level={i.priority} size={12} />
      </PriorityPicker>
    ),
    status: (
      <StatusPicker value={i.status} onChange={(status) => set(i.id, { status })}>
        <StatusGlyph status={i.status} size={12} />
      </StatusPicker>
    ),
  });

  const list = (
    <div className={selected.length ? "fg-ap-scroll fg-ap-anysel" : "fg-ap-scroll"}>
      {columns.map((status) => {
        const rows = shown.filter((i) => i.status === status);
        const label = names[status] ?? status;
        if (!rows.length) return null;
        return (
          <ListGroup
            key={status}
            label={label}
            count={rows.length}
            glyph={<StatusGlyph status={status} size={12} />}
            closed={closed.includes(status)}
            onToggle={() => setClosed((all) => flip(all, status))}
            add={<IconButton icon={PlusIcon} label={`New issue in ${label}`} size="sm" />}
          >
            {rows.map((i) => (
              <ListRow
                key={i.id}
                title={i.title}
                open={open === i.id}
                onOpen={() => setOpen(i.id)}
                selected={selected.includes(i.id)}
                onSelect={() => setSelected((all) => flip(all, i.id))}
                start={
                  <>
                    <RowPick title={levels[i.priority]}>{pickers(i).priority}</RowPick>
                    {has("id") ? <span className="fg-ap-id">{i.id}</span> : null}
                    <RowPick title={label}>{pickers(i).status}</RowPick>
                  </>
                }
              >
                {has("project") && i.project ? (
                  <Badge variant="plain" icon={BoxIcon}>
                    {i.project}
                  </Badge>
                ) : null}
                {has("owner") ? (
                  <RowPick title={i.owner ?? "Nobody"}>
                    <PersonPicker
                      people={people}
                      noneLabel="Nobody"
                      value={i.owner}
                      onChange={(owner) => set(i.id, { owner })}
                    >
                      {person(i)}
                    </PersonPicker>
                  </RowPick>
                ) : null}
              </ListRow>
            ))}
          </ListGroup>
        );
      })}
    </div>
  );

  const board = (
    <Board
      columns={columns.map((status) => ({
        id: status,
        label: names[status] ?? status,
        glyph: <StatusGlyph status={status} size={12} />,
        items: shown.filter((i) => i.status === status),
      }))}
      idOf={(i) => i.id}
      open={open}
      onOpen={setOpen}
      onMove={(id, status) => set(id, { status: status as StatusKind })}
      card={(i) => (
        <>
          <div className="fg-kb-card-top">
            {i.id}
            {person(i)}
          </div>
          <div className="fg-kb-card-t">{i.title}</div>
          <div className="fg-kb-card-meta">
            <PriorityGlyph level={i.priority} size={12} />
          </div>
        </>
      )}
    />
  );

  return (
    <WorkspaceShell
      className="fg-ws-framed"
      label="Tasks"
      switcher={
        <AppSwitcher
          organization="Moreau"
          apps={[{ id: "tasks", name: "Tasks", summary: "Issues and projects", url: "#tasks" }]}
          current="tasks"
          hub="#hub"
        />
      }
      nav={[
        { items: [{ label: "Inbox", href: "#inbox", icon: InboxIcon, count: 3 }] },
        { title: "Teams", items: [{ label: "Operations", href: "#ops", current: true }] },
      ]}
      title={
        <>
          <b>Operations</b>
          <Pills
            label="View"
            value={view}
            onChange={setView}
            options={[
              { value: "all", label: "All" },
              { value: "mine", label: "Mine" },
            ]}
          />
        </>
      }
      actions={
        <>
          <FilterButton fields={fields} value={filters} onChange={setFilters} />
          <DisplayButton
            board
            value={display}
            onChange={setDisplay}
            marks={[
              { value: "id", label: "Reference" },
              { value: "project", label: "Project" },
              { value: "owner", label: "Assignee" },
            ]}
            closedLabel={null}
          />
          <Button size="sm" variant="primary">
            New issue
          </Button>
        </>
      }
      bodyClassName="fg-ap-fill"
    >
      <div className="fg-ap-fill fg-ap-main">
        <FilterLine fields={fields} value={filters} onChange={setFilters} />
        {shown.length ? (
          display.layout === "board" ? (
            board
          ) : (
            list
          )
        ) : (
          <EmptyView
            scene="search"
            title="Nothing matches"
            text="No issue has these filters."
            action={
              <Button size="sm" onClick={() => setFilters({})}>
                Clear the filters
              </Button>
            }
          />
        )}
      </div>
      {current ? (
        <SidePanel
          label={current.title}
          onClose={() => setOpen(null)}
          bar={
            <>
              <span className="fg-ap-bar-id">{current.id}</span>
              <span className="fg-ap-end">
                <IconButton
                  icon={Cancel01Icon}
                  label="Close"
                  size="sm"
                  onClick={() => setOpen(null)}
                />
              </span>
            </>
          }
        >
          <h2 className="fg-ap-title">{current.title}</h2>
          <div className="fg-ap-chips">
            <StatusPicker
              value={current.status}
              onChange={(status) => set(current.id, { status })}
            />
            <PriorityPicker
              value={current.priority}
              onChange={(priority) => set(current.id, { priority })}
            >
              <Icon icon={Flag01Icon} size={12} variant="mono" />
              {levels[current.priority]}
            </PriorityPicker>
          </div>
          <p className="fg-ap-desc">Each property changes in place; a click elsewhere keeps it.</p>
        </SidePanel>
      ) : null}
    </WorkspaceShell>
  );
}
