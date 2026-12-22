import { ClipIcon, Clock01Icon, LockIcon, SentIcon } from "@forgeron/icons";
import { Avatar, Badge, Button, Icon, Segmented, Textarea } from "@forgeron/ui";
import { useState } from "react";

type Due = "late" | "soon" | "ok";
interface Msg {
  kind: "in" | "out" | "note" | "event";
  who: string;
  when: string;
  text: string;
  files?: ReadonlyArray<string>;
}
interface Ticket {
  id: string;
  from: string;
  company: string;
  subject: string;
  due?: { state: Due; left: string };
  waiting?: boolean;
  msgs: ReadonlyArray<Msg>;
}

const TICKETS: ReadonlyArray<Ticket> = [
  {
    id: "t1",
    from: "Claire Dumas",
    company: "Boulangerie Dumas",
    subject: "Invoices sent twice this month",
    due: { state: "late", left: "late 25 min" },
    msgs: [
      {
        kind: "in",
        who: "Claire Dumas",
        when: "9:12",
        text: "Hello, every invoice of December went out twice to our customers. Can you stop it before tomorrow's run?",
        files: ["invoices-dec.pdf"],
      },
      { kind: "event", who: "", when: "9:30", text: "Assigned to you by the round robin" },
      {
        kind: "note",
        who: "Camille Roy",
        when: "9:41",
        text: "Same cause as last week at Garage Lenoir: the reminder rule runs twice. Hugo knows the fix.",
      },
    ],
  },
  {
    id: "t2",
    from: "Marc Olivier",
    company: "Olivier Menuiserie",
    subject: "Add a second warehouse",
    due: { state: "soon", left: "1 h 10" },
    msgs: [
      {
        kind: "in",
        who: "Marc Olivier",
        when: "10:02",
        text: "We open a second warehouse in January. How do we add it to the planning?",
      },
    ],
  },
  {
    id: "t3",
    from: "Inès Laurent",
    company: "Cabinet Laurent",
    subject: "Export of the time sheets",
    due: { state: "ok", left: "5 h" },
    msgs: [
      {
        kind: "in",
        who: "Inès Laurent",
        when: "Yesterday",
        text: "Can we export the time sheets per week?",
      },
      {
        kind: "out",
        who: "Camille Roy",
        when: "Yesterday",
        text: "Yes: Reports, Time, then Export. A CSV per week.",
      },
      { kind: "in", who: "Inès Laurent", when: "11:20", text: "Found it, and per person?" },
    ],
  },
  {
    id: "t4",
    from: "Paul Garnier",
    company: "Garnier Transports",
    subject: "Driver cannot sign in",
    waiting: true,
    msgs: [
      {
        kind: "in",
        who: "Paul Garnier",
        when: "Mon",
        text: "One of our drivers cannot sign in on his phone.",
      },
      {
        kind: "out",
        who: "Camille Roy",
        when: "Mon",
        text: "Could you send me a screenshot of the message he sees?",
      },
    ],
  },
];

const GROUPS: ReadonlyArray<[string, (t: Ticket) => boolean]> = [
  ["Late", (t) => t.due?.state === "late"],
  ["Due soon", (t) => t.due?.state === "soon"],
  ["Needs a reply", (t) => t.due?.state === "ok"],
  ["Waiting on the customer", (t) => Boolean(t.waiting)],
];

function DueChip({ t }: { t: Ticket }) {
  if (!t.due) return null;
  return (
    <span className="fg-due" data-state={t.due.state}>
      <Icon icon={Clock01Icon} size={10} variant="mono" />
      {t.due.left}
    </span>
  );
}

export default function Inbox() {
  const [sel, setSel] = useState("t1");
  const [mode, setMode] = useState("reply");
  const [draft, setDraft] = useState("");
  const [added, setAdded] = useState<Record<string, ReadonlyArray<Msg>>>({});
  const t = TICKETS.find((x) => x.id === sel) ?? TICKETS[0]!;
  const msgs = [...t.msgs, ...(added[t.id] ?? [])];
  const note = mode === "note";

  const send = () => {
    const m: Msg = {
      kind: note ? "note" : "out",
      who: "Camille Roy",
      when: "now",
      text: draft.trim(),
    };
    setAdded((a) => ({ ...a, [t.id]: [...(a[t.id] ?? []), m] }));
    setDraft("");
  };

  return (
    <div className="fg-support fg-frame">
      <nav className="fg-support-queue" aria-label="Conversations">
        {GROUPS.map(([label, test]) => {
          const rows = TICKETS.filter(test);
          return rows.length ? (
            <section key={label}>
              <b>
                {label} <span className="fg-mono">{rows.length}</span>
              </b>
              {rows.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  aria-current={x.id === sel || undefined}
                  onClick={() => setSel(x.id)}
                >
                  <span className="fg-b-row">
                    <Avatar name={x.from} />
                    <span className="fg-grow">{x.company}</span>
                    <DueChip t={x} />
                  </span>
                  <span className="fg-support-subj">{x.subject}</span>
                </button>
              ))}
            </section>
          ) : null;
        })}
      </nav>

      <section className="fg-support-thread" aria-label={t.subject}>
        <header>
          <span className="fg-b-col">
            <b className="fg-b-h3">{t.subject}</b>
            <span className="fg-faint">
              {t.from}, {t.company}
            </span>
          </span>
          <span className="fg-sp fg-b-row">
            <DueChip t={t} />
            <Button size="sm">Snooze</Button>
            <Button size="sm" variant="primary">
              Solve
            </Button>
          </span>
        </header>

        <ol className="fg-support-msgs">
          {msgs.map((m, i) =>
            m.kind === "event" ? (
              <li key={i} className="fg-support-event">
                <span>{m.text}</span>
                <span className="fg-faint">{m.when}</span>
              </li>
            ) : (
              <li key={i} className="fg-support-msg" data-kind={m.kind}>
                <Avatar name={m.who} />
                <div>
                  <span className="fg-b-row">
                    <b>{m.who}</b>
                    {m.kind === "note" ? (
                      <span className="fg-support-vis">
                        <Icon icon={LockIcon} size={10} variant="mono" />
                        Internal note
                      </span>
                    ) : null}
                    <span className="fg-faint">{m.when}</span>
                  </span>
                  <p>{m.text}</p>
                  {m.files?.map((f) => (
                    <Badge key={f} variant="outline" icon={ClipIcon}>
                      {f}
                    </Badge>
                  ))}
                </div>
              </li>
            ),
          )}
        </ol>

        <div className="fg-support-compose" data-mode={mode}>
          <Textarea
            rows={3}
            aria-label={note ? "Internal note" : `Reply to ${t.from}`}
            placeholder={
              note
                ? "Only your team sees this. @ to bring someone in."
                : `Reply to ${t.from.split(" ")[0]}…`
            }
            value={draft}
            onChange={(e) => setDraft(e.currentTarget.value)}
          />
          <span className="fg-b-row">
            <Segmented
              size="sm"
              label="Kind of message"
              value={mode}
              onChange={setMode}
              options={[
                { value: "reply", label: "Reply" },
                { value: "note", label: "Internal note" },
              ]}
            />
            <span className="fg-grow fg-faint">
              {note ? `${t.from.split(" ")[0]} does not see it.` : "Sent by email, from support@."}
            </span>
            <Button size="sm" variant="primary" disabled={!draft.trim()} onClick={send}>
              <Icon icon={SentIcon} size={12} variant="mono" />
              {note ? "Add note" : "Send"}
            </Button>
          </span>
        </div>
      </section>
    </div>
  );
}
