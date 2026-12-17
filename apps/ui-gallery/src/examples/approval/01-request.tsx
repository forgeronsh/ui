import { ArrowDown01Icon, CheckIcon, UndoIcon } from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Icon,
  Textarea,
  Timeline,
  TimelineItem,
  TimelineLane,
  TimelineLanes,
  Toaster,
  useToast,
} from "@forgeron/ui";
import { useState } from "react";

type Kind = "approved" | "conditions" | "declined" | "sent-back";

// What asking for a note says, and what the decision does once taken.
const ASK: Record<Exclude<Kind, "approved">, { title: string; hint: string; go: string }> = {
  declined: {
    title: "Decline REQ-0412",
    hint: "Nora reads your reason. It stays on the request.",
    go: "Decline",
  },
  "sent-back": {
    title: "Send back for changes",
    hint: "Say what to change. You will see the request again once it is changed.",
    go: "Send back",
  },
  conditions: {
    title: "Approve with conditions",
    hint: "The next steps must respect your limit. It shows on the order form.",
    go: "Approve",
  },
};

const DONE: Record<Kind, { badge: string; tone: "success" | "danger" | "info"; toast: string }> = {
  approved: {
    badge: "You approved",
    tone: "success",
    toast: "Approved. Next: order and delivery.",
  },
  conditions: {
    badge: "Approved with conditions",
    tone: "success",
    toast: "Approved with conditions.",
  },
  declined: {
    badge: "You declined",
    tone: "danger",
    toast: "Declined. Nora is told, with your reason.",
  },
  "sent-back": { badge: "Sent back", tone: "info", toast: "Sent back to Nora." },
};

function Request() {
  const toast = useToast();
  const [asking, setAsking] = useState<Exclude<Kind, "approved"> | null>(null);
  const [note, setNote] = useState("");
  const [done, setDone] = useState<{ kind: Kind; note: string } | null>(null);

  const decide = (kind: Kind) => {
    setDone({ kind, note: note.trim() });
    setAsking(null);
    setNote("");
    toast.add({ title: DONE[kind].toast, type: kind === "declined" ? "error" : "success" });
  };
  const it = done === null ? "current" : done.kind === "declined" ? "declined" : "done";
  const passed = done !== null && done.kind !== "declined" && done.kind !== "sent-back";

  return (
    <div className="fg-approval fg-frame">
      <header className="fg-approval-h">
        <span className="fg-b-row fg-faint">
          <span className="fg-mono">REQ-0412</span>
          <span>Equipment</span>
          <span className="fg-sp">Sent Dec 12</span>
        </span>
        <h3 className="fg-b-h2">Laptop for the new technician</h3>
        <span className="fg-b-row">
          <Avatar name="Nora Petit" size={18} />
          Nora Petit, Workshop
          <b className="fg-sp fg-mono">€1,840.00</b>
        </span>
      </header>

      <dl className="fg-approval-facts">
        <div>
          <dt>For</dt>
          <dd>Karim Benali, starts Jan 5</dd>
        </div>
        <div>
          <dt>Supplier</dt>
          <dd>Usual reseller, quote attached</dd>
        </div>
        <div>
          <dt>Budget</dt>
          <dd>Workshop equipment, €6,200 left this year</dd>
        </div>
      </dl>

      <section className="fg-approval-flow">
        <b className="fg-b-h3">Circuit</b>
        <Timeline>
          <TimelineItem state="done" title="Manager">
            <span className="fg-approval-who">
              <Avatar name="Hugo Bernard" size={18} />
              <span>
                Hugo Bernard <span className="fg-faint">approved Dec 12</span>
                <q>Needed before Karim starts.</q>
              </span>
            </span>
          </TimelineItem>
          <TimelineItem
            state={it === "current" ? "current" : it}
            title="Finance and IT"
            meta={<Badge variant="outline">Both must approve</Badge>}
          >
            <TimelineLanes>
              <TimelineLane state="done" title="Finance">
                <span className="fg-faint">Léa Martin approved Dec 13</span>
              </TimelineLane>
              <TimelineLane state={it} title="IT">
                <span className="fg-faint">
                  {done === null
                    ? "You decide, due tomorrow"
                    : `You: ${DONE[done.kind].badge.replace("You ", "").toLowerCase()}`}
                </span>
                {done?.note ? <q>{done.note}</q> : null}
              </TimelineLane>
            </TimelineLanes>
          </TimelineItem>
          <TimelineItem state="skipped" title="Director">
            <span className="fg-faint">Not needed under €2,000</span>
          </TimelineItem>
          <TimelineItem state={passed ? "current" : "todo"} title="Order and delivery">
            {passed ? <span className="fg-faint">Purchasing orders it, 3 to 5 days</span> : null}
          </TimelineItem>
        </Timeline>
      </section>

      {done ? (
        <div className="fg-decide fg-decide-done">
          <Badge tone={DONE[done.kind].tone} dot>
            {DONE[done.kind].badge}
          </Badge>
          <span className="fg-grow fg-faint">Signed with your passkey, in the history.</span>
          <Button size="sm" variant="ghost" onClick={() => setDone(null)}>
            <Icon icon={UndoIcon} size={12} variant="mono" />
            Undo
          </Button>
        </div>
      ) : asking ? (
        <div className="fg-decide fg-decide-ask">
          <b>{ASK[asking].title}</b>
          <Textarea
            rows={2}
            autoFocus
            aria-label={ASK[asking].title}
            placeholder={ASK[asking].hint}
            value={note}
            onChange={(e) => setNote(e.currentTarget.value)}
          />
          <span className="fg-b-row">
            <span className="fg-grow fg-faint">A reason is needed.</span>
            <Button size="sm" variant="ghost" onClick={() => setAsking(null)}>
              Cancel
            </Button>
            <Button
              size="sm"
              variant={asking === "declined" ? "danger" : "primary"}
              disabled={!note.trim()}
              onClick={() => decide(asking)}
            >
              {ASK[asking].go}
            </Button>
          </span>
        </div>
      ) : (
        <div className="fg-decide">
          <span className="fg-grow">
            <b>Your turn.</b> <span className="fg-faint">Finance already approved.</span>
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button size="sm" variant="ghost">
                  More
                  <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
                </Button>
              }
            />
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setAsking("sent-back")}>
                <Icon icon={UndoIcon} size={12} variant="mono" />
                Send back for changes
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setAsking("conditions")}>
                <Icon icon={CheckIcon} size={12} variant="mono" />
                Approve with conditions
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" onClick={() => setAsking("declined")}>
            Decline
          </Button>
          <Button size="sm" variant="primary" kbd="⌘↵" onClick={() => decide("approved")}>
            Approve
          </Button>
        </div>
      )}
    </div>
  );
}

export default function Approval() {
  return (
    <Toaster>
      <Request />
    </Toaster>
  );
}
