import { Calendar01Icon, CheckCheckIcon, ListFilterIcon } from "@forgeron/icons";
import { Avatar, Blueprint, Button, Count, Icon, IconButton, Kbd } from "@forgeron/ui";
import { useState } from "react";

interface Note {
  id: number;
  who: string;
  hue?: "amber" | "green" | "blue" | "vio";
  title: string;
  what: string;
  when: string;
  read: boolean;
  late?: boolean;
}

const start: Note[] = [
  {
    id: 1,
    who: "Camille Roux",
    title: "Issue search in the palette",
    what: "Camille Roux commented: Think of ids…",
    when: "12 min",
    read: false,
  },
  {
    id: 2,
    who: "Théo Garnier",
    title: "Detect the system theme",
    what: "Théo Garnier assigned this issue to you",
    when: "26 min",
    read: false,
  },
  {
    id: 3,
    who: "Product",
    hue: "blue",
    title: "Command palette v2",
    what: "Reminder: a project update is due",
    when: "35 min",
    read: false,
  },
  {
    id: 4,
    who: "Sacha Lemaire",
    title: "Export issues as CSV",
    what: "Sacha Lemaire mentioned you",
    when: "2 h",
    read: false,
  },
  {
    id: 5,
    who: "Inès Morel",
    title: "Fix date sorting in the table",
    what: "Status moved to In review",
    when: "yesterday",
    read: true,
  },
  {
    id: 6,
    who: "",
    title: "Prepare the cycle 14 demo",
    what: "Past due",
    when: "3 d",
    read: true,
    late: true,
  },
];

export default function Inbox() {
  const [notes, setNotes] = useState(start);
  const [open, setOpen] = useState<number | null>(1);
  const unread = notes.filter((n) => !n.read).length;
  const readAll = () => setNotes((all) => all.map((n) => ({ ...n, read: true })));

  return (
    <div className="fg-inbox">
      <div className="fg-inbox-l">
        <div className="fg-tb">
          <span className="fg-b-h3">Inbox</span>
          {unread ? <Count value={unread} tone="ink" /> : null}
          <span className="fg-tb-end">
            <IconButton icon={ListFilterIcon} label="Filter" size="sm" />
            <IconButton
              icon={CheckCheckIcon}
              label="Mark all as read"
              size="sm"
              onClick={readAll}
            />
          </span>
        </div>
        <div className="fg-inbox-list">
          {notes.map((n) => (
            <button
              key={n.id}
              type="button"
              className={open === n.id ? "fg-ntf fg-on" : "fg-ntf"}
              data-read={n.read ? "" : undefined}
              onClick={() => {
                setOpen(n.id);
                setNotes((all) => all.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
              }}
            >
              {n.who ? (
                <Avatar name={n.who} {...(n.hue ? { hue: n.hue } : {})} />
              ) : (
                <span className="fg-avatar fg-avatar-empty" data-size="md" aria-hidden="true">
                  <Icon icon={Calendar01Icon} size={12} variant="mono" />
                </span>
              )}
              <span className="fg-ntf-t">
                {n.read ? null : <span className="fg-ntf-dot" aria-label="Unread" />}
                <span>{n.title}</span>
              </span>
              <time>{n.when}</time>
              <span className="fg-ntf-s" style={n.late ? { color: "var(--bad)" } : undefined}>
                {n.what}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="fg-bempty">
        <Blueprint scene={unread ? "tray" : "done"} />
        <b>{unread ? `${unread} unread notification${unread > 1 ? "s" : ""}` : "All read"}</b>
        {unread ? (
          <>
            <p>
              Pick one on the left, or go through them with <Kbd>J</Kbd> and <Kbd>K</Kbd>.
            </p>
            <Button size="sm" style={{ marginTop: 6 }} onClick={readAll}>
              <Icon icon={CheckCheckIcon} size={12} variant="mono" />
              Mark all as read
            </Button>
          </>
        ) : null}
      </div>
    </div>
  );
}
