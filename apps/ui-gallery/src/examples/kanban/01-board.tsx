import { Calendar01Icon, KanbanIcon, ListFilterIcon, ListIcon, PlusIcon } from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Button,
  Icon,
  IconButton,
  Pills,
  PriorityGlyph,
  Segmented,
  StatusGlyph,
  type BadgeTone,
} from "@forgeron/ui";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

type Column = "todo" | "progress" | "review" | "done";
interface Card {
  id: string;
  title: string;
  priority: 1 | 2 | 3 | 4;
  label: [string, BadgeTone];
  owner?: string;
  due?: string;
  done?: boolean;
}

const names: Record<Column, string> = {
  todo: "Todo",
  progress: "In progress",
  review: "In review",
  done: "Done",
};
const initial: Record<Column, Card[]> = {
  todo: [
    { id: "PRD-131", title: "Export issues as CSV", priority: 2, label: ["API", "info"] },
    {
      id: "PRD-130",
      title: "Write the API integration guide",
      priority: 4,
      label: ["Docs", "warning"],
      owner: "Sacha Lemoine",
      due: "Apr 8",
    },
  ],
  progress: [
    {
      id: "PRD-128",
      title: "Redesign the dashboard home screen",
      priority: 1,
      label: ["Design", "violet"],
      owner: "Inès Martin",
    },
    {
      id: "PRD-124",
      title: "Detect the system theme automatically",
      priority: 2,
      label: ["UX", "success"],
      owner: "Théo Garnier",
    },
  ],
  review: [
    {
      id: "PRD-121",
      title: "Fix date sorting in the table",
      priority: 3,
      label: ["Bug", "danger"],
      owner: "Camille Roux",
    },
  ],
  done: [
    {
      id: "PRD-116",
      title: "Run the scoping interviews",
      priority: 3,
      label: ["Research", "success"],
      owner: "Inès Martin",
      done: true,
    },
  ],
};
// The done column counts more cards than it shows.
const hiddenDone = 10;

interface Drag {
  id: string;
  from: Column;
  to: Column;
  index: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  width: number;
  height: number;
  on: boolean;
}

export default function Board() {
  const [cols, setCols] = useState(initial);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [settled, setSettled] = useState<string | null>(null);
  const [view, setView] = useState("board");
  const [tab, setTab] = useState("issues");
  const board = useRef<HTMLDivElement>(null);

  const start = (e: ReactPointerEvent<HTMLDivElement>, from: Column, id: string) => {
    if (e.button !== 0 || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({
      id,
      from,
      to: from,
      index: cols[from].findIndex((c) => c.id === id),
      x: e.clientX,
      y: e.clientY,
      dx: e.clientX - r.left,
      dy: e.clientY - r.top,
      width: r.width,
      height: r.height,
      on: false,
    });
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const far = Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) >= 5;
    if (!drag.on && !far) return;
    let { to, index } = drag;
    const col = document
      .elementsFromPoint(e.clientX, e.clientY)
      .map((el) => el.closest<HTMLElement>("[data-col]"))
      .find((el) => el && board.current?.contains(el));
    if (col) {
      to = col.dataset.col as Column;
      const cards = [...col.querySelectorAll<HTMLElement>("[data-card]")].filter(
        (c) => c.dataset.card !== drag.id,
      );
      const at = cards.findIndex((c) => {
        const r = c.getBoundingClientRect();
        return e.clientY < r.top + r.height / 2;
      });
      index = at < 0 ? cards.length : at;
    }
    setDrag({ ...drag, on: true, to, index, x: e.clientX, y: e.clientY });
  };
  const end = () => {
    if (drag?.on) {
      setCols((c) => {
        const card = c[drag.from].find((x) => x.id === drag.id)!;
        const next = { ...c, [drag.from]: c[drag.from].filter((x) => x.id !== drag.id) };
        const list = [...next[drag.to]];
        list.splice(drag.index, 0, card);
        return { ...next, [drag.to]: list };
      });
      setSettled(drag.id);
    }
    setDrag(null);
  };

  const dragged = drag?.on ? cols[drag.from].find((c) => c.id === drag.id) : undefined;
  const renderCard = (col: Column, card: Card, ghost?: boolean) => (
    <div
      key={card.id}
      data-card={ghost ? undefined : card.id}
      data-settle={!ghost && settled === card.id ? "" : undefined}
      onAnimationEnd={() => setSettled(null)}
      className={ghost ? "fg-kb-card fg-kb-ghost" : "fg-kb-card"}
      style={
        ghost && drag
          ? { left: drag.x - drag.dx, top: drag.y - drag.dy, width: drag.width }
          : undefined
      }
      onPointerDown={ghost ? undefined : (e) => start(e, col, card.id)}
      onPointerMove={ghost ? undefined : move}
      onPointerUp={ghost ? undefined : end}
      onPointerCancel={ghost ? undefined : end}
    >
      <div className="fg-kb-card-top">
        {card.id}
        {card.owner ? (
          <Avatar name={card.owner} size={16} />
        ) : (
          <Avatar name="" size={16} variant="empty" />
        )}
      </div>
      <div className="fg-kb-card-t" style={card.done ? { color: "var(--ink-2)" } : undefined}>
        {card.title}
      </div>
      <div className="fg-kb-card-meta">
        <Badge
          variant="outline"
          className="fg-badge-glyph"
          aria-label={`Priority ${card.priority}`}
        >
          <PriorityGlyph level={card.priority} size={12} />
        </Badge>
        {card.due ? (
          <Badge variant="outline" icon={Calendar01Icon}>
            {card.due}
          </Badge>
        ) : null}
        <Badge variant="outline" tone={card.label[1]} dot>
          {card.label[0]}
        </Badge>
      </div>
    </div>
  );

  return (
    <div className="fg-frame">
      <div className="fg-tb fg-tb-sub">
        <Pills
          label="Project"
          options={[
            { value: "overview", label: "Overview" },
            { value: "updates", label: "Updates" },
            { value: "issues", label: "Issues" },
          ]}
          value={tab}
          onChange={setTab}
        />
        <span className="fg-tb-end">
          <Segmented
            label="Layout"
            value={view}
            onChange={setView}
            options={[
              {
                value: "list",
                label: <Icon icon={ListIcon} size={12} variant="mono" />,
                ariaLabel: "List",
              },
              {
                value: "board",
                label: <Icon icon={KanbanIcon} size={12} variant="mono" />,
                ariaLabel: "Board",
              },
            ]}
          />
          <Button size="sm">
            <Icon icon={ListFilterIcon} size={12} variant="mono" />
            Filter
          </Button>
        </span>
      </div>
      <div className="fg-kb" ref={board}>
        {(Object.keys(names) as Column[]).map((col) => {
          const cards = cols[col].filter((c) => !(drag?.on && c.id === drag.id));
          const items = cards.map((c) => renderCard(col, c));
          if (drag?.on && drag.to === col)
            items.splice(
              drag.index,
              0,
              <div
                key="drop"
                className="fg-kb-drop"
                style={{ ["--dh" as string]: `${drag.height}px` }}
              />,
            );
          const count =
            cards.length +
            (drag?.on && drag.to === col ? 1 : 0) +
            (col === "done" ? hiddenDone : 0);
          return (
            <div
              key={col}
              className="fg-kb-col"
              data-col={col}
              data-over={drag?.on && drag.to === col ? "" : undefined}
            >
              <div className="fg-kb-h">
                <StatusGlyph status={col} size={12} />
                {names[col]}
                <span className="fg-kb-n">{count}</span>
                <IconButton icon={PlusIcon} label={`Add to ${names[col]}`} size="sm" />
              </div>
              {items}
            </div>
          );
        })}
        <div className="fg-kb-hidden">
          <span className="fg-kb-hidden-l">Hidden columns</span>
          <span className="fg-kb-hidden-i">
            <StatusGlyph status="backlog" size={12} />
            Backlog
            <span>21</span>
          </span>
          <span className="fg-kb-hidden-i">
            <StatusGlyph status="canceled" size={12} />
            Canceled
            <span>2</span>
          </span>
        </div>
      </div>
      {dragged && drag ? renderCard(drag.from, dragged, true) : null}
    </div>
  );
}
