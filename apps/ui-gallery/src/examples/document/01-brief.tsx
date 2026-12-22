import {
  ArrowRight01Icon,
  BulbIcon,
  Calendar01Icon,
  CheckListIcon,
  Doc01Icon,
  KanbanIcon,
  LoaderIcon,
  LockIcon,
  MoreIcon,
  StarIcon,
  TableIcon,
  UserIcon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Checkbox,
  Chip,
  Icon,
  IconButton,
  Kbd,
} from "@forgeron/ui";
import { useState, type KeyboardEvent } from "react";

interface Block {
  name: string;
  icon: IconDefinition;
  hint?: string;
  mark?: string;
}

const BLOCKS: ReadonlyArray<Block> = [
  { name: "Table", icon: TableIcon, hint: "Rows and columns view" },
  { name: "Kanban board", icon: KanbanIcon },
  { name: "Task list", icon: CheckListIcon, mark: "[]" },
];

export default function Brief() {
  const [tasks, setTasks] = useState([
    { text: "Index titles on the server", done: true },
    { text: "Show the results under the commands", done: false },
    { text: "Detect the system theme", done: false },
  ]);
  const [query, setQuery] = useState("tab");
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(0);
  const [inserted, setInserted] = useState<string[]>([]);
  const [typed, setTyped] = useState(false);
  // Until the person types, the menu shows every block, as it opened.
  const shown = typed
    ? BLOCKS.filter((b) => b.name.toLowerCase().includes(query.toLowerCase()))
    : BLOCKS;

  const pick = (b: Block | undefined) => {
    if (!b) return;
    if (b.name === "Task list") setTasks((t) => [...t, { text: "New task", done: false }]);
    else setInserted((x) => [...x, b.name]);
    setQuery("");
    setOpen(false);
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") setActive((i) => Math.min(i + 1, shown.length - 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(i - 1, 0));
    else if (e.key === "Enter") pick(shown[active]);
    else if (e.key === "Escape") setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div className="fg-frame">
      <div className="fg-tb">
        <Breadcrumb
          items={[
            {
              label: (
                <span className="fg-b-row" style={{ gap: 6 }}>
                  <Icon icon={Doc01Icon} size={12} variant="mono" />
                  Planning notes
                </span>
              ),
              href: "#notes",
            },
            { label: <b>Cycle 14</b> },
          ]}
        />
        <Badge icon={LockIcon}>Private</Badge>
        <span className="fg-tb-end">
          <span className="fg-faint" style={{ fontSize: 12 }}>
            Edited just now
          </span>
          <Button size="sm">Share</Button>
          <IconButton icon={StarIcon} label="Add to favourites" size="sm" />
          <IconButton icon={MoreIcon} label="More actions" size="sm" />
        </span>
      </div>
      <div className="fg-doc">
        <span className="fg-doc-ico" aria-hidden="true" />
        <h4 className="fg-doc-title" contentEditable suppressContentEditableWarning>
          Cycle 14 planning note
        </h4>
        <dl className="fg-props" style={{ gridTemplateColumns: "120px minmax(0, 1fr)" }}>
          <dt>
            <Icon icon={UserIcon} size={12} variant="mono" />
            Author
          </dt>
          <dd>
            <Chip>
              <Avatar name="Inès Morel" size={16} hue="vio" />
              Inès Morel
            </Chip>
          </dd>
          <dt>
            <Icon icon={LoaderIcon} size={12} variant="mono" />
            Status
          </dt>
          <dd>
            <Badge tone="info" dot>
              In review
            </Badge>
          </dd>
          <dt>
            <Icon icon={Calendar01Icon} size={12} variant="mono" />
            Period
          </dt>
          <dd>
            Mar 31
            <span className="fg-faint">
              <Icon icon={ArrowRight01Icon} size={12} variant="mono" />
            </span>
            Apr 11
          </dd>
        </dl>
        <Alert tone="warning" icon={BulbIcon} style={{ marginTop: 4 }}>
          Cycle goal: make the command palette good enough to never touch the mouse for everyday
          actions.
        </Alert>
        <h5 className="fg-doc-h">What goes into the cycle</h5>
        <div className="fg-b-col" style={{ gap: 8 }}>
          {tasks.map((t, i) => (
            <Checkbox
              key={`${t.text}-${i}`}
              label={
                t.done ? (
                  <span className="fg-muted" style={{ textDecoration: "line-through" }}>
                    {t.text}
                  </span>
                ) : (
                  t.text
                )
              }
              checked={t.done}
              onChange={() =>
                setTasks((all) => all.map((x, k) => (k === i ? { ...x, done: !x.done } : x)))
              }
            />
          ))}
        </div>
        {inserted.map((name, i) => (
          <p key={`${name}-${i}`} className="fg-muted" style={{ fontSize: 13 }}>
            {name} block inserted.
          </p>
        ))}
        <label className="fg-doc-slash">
          <b>/</b>
          <input
            aria-label="Insert a block"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setTyped(true);
              setActive(0);
              setOpen(true);
            }}
            onKeyDown={onKey}
            style={{
              border: 0,
              background: "none",
              outline: 0,
              font: "inherit",
              color: "inherit",
              width: `${Math.max(query.length, 1)}ch`,
              padding: 0,
            }}
          />
          <span className="fg-caret" />
        </label>
        {open && shown.length > 0 ? (
          <div className="fg-float fg-fmenu" role="menu" aria-label="Blocks" style={{ width: 290 }}>
            <div className="fg-tk-side-l" style={{ padding: "6px 8px 4px" }}>
              Blocks
            </div>
            {shown.map((b, i) => (
              <button
                key={b.name}
                type="button"
                role="menuitem"
                className={i === active ? "fg-fmenu-i fg-on" : "fg-fmenu-i"}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(b)}
              >
                <Icon icon={b.icon} size={12} variant="mono" />
                {b.name}
                {b.hint ? <span className="fg-fmenu-r">{b.hint}</span> : null}
                {b.mark ? (
                  <span className="fg-fmenu-r" style={{ fontFamily: "var(--mono)" }}>
                    {b.mark}
                  </span>
                ) : null}
              </button>
            ))}
            <div className="fg-fmenu-sep" />
            <button
              type="button"
              role="menuitem"
              className="fg-fmenu-i fg-faint"
              onClick={() => setOpen(false)}
            >
              Close the menu
              <span className="fg-fmenu-r">
                <Kbd>Esc</Kbd>
              </span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
