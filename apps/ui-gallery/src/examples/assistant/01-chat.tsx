import { AtIcon, ClipIcon, SparklesIcon, SquarePenIcon } from "@forgeron/icons";
import { Avatar, Badge, Button, Icon, IconButton, PixelLoader, PriorityGlyph } from "@forgeron/ui";
import { useEffect, useRef, useState, type ReactNode } from "react";

// A demonstration: the assistant reads nothing, it answers the three suggestions.
const ANSWERS: Record<string, string> = {
  "sum up cycle 14":
    "Cycle 14 is 64 % done: 16 of 25 issues finished. One urgent issue has no assignee and two issues have no estimate.",
  "which issues have no estimate?":
    "Two issues of cycle 14 have no estimate: PRD-130, the API integration guide, and PRD-131, the CSV export.",
  "draft the release note":
    "Release 14. The command palette now searches your issues, the dark theme follows the system and CSV export ships in beta.",
};
const FALLBACK =
  "This is a demonstration: the assistant is connected to no data. Try one of the suggestions under the conversation.";

const SUGGESTIONS: ReadonlyArray<[string, string]> = [
  ["Sum up cycle 14", "Sum up cycle 14"],
  ["Which issues have no estimate?", "Issues without an estimate"],
  ["Draft the release note", "Draft the release note"],
];

interface Message {
  id: number;
  me?: boolean;
  text?: string;
  body?: ReactNode;
  thinking?: boolean;
}

function Bot() {
  return (
    <span className="fg-bot" aria-hidden="true">
      <Icon icon={SparklesIcon} size={10} variant="mono" />
    </span>
  );
}

const FIRST: ReadonlyArray<Message> = [
  { id: 0, me: true, text: "Which urgent issues are unassigned?" },
  {
    id: 1,
    body: (
      <div className="fg-b-col" style={{ gap: 8 }}>
        <p>One urgent issue has no assignee in the Product team:</p>
        <div className="fg-slab" style={{ padding: "2px 0" }}>
          <div className="fg-sub">
            <PriorityGlyph level={1} size={12} />
            <span className="fg-sub-t fg-trunc">
              <span className="fg-mono fg-faint">PRD-133</span>&nbsp; Export fails on archived
              issues
            </span>
            <Avatar name="Nobody" variant="empty" size={16} />
          </div>
        </div>
        <div className="fg-b-row" style={{ gap: 6 }}>
          <Button size="sm">Assign to the on-call</Button>
          <Button size="sm" variant="ghost">
            Open the issue
          </Button>
        </div>
      </div>
    ),
  },
];

export default function Chat() {
  const [messages, setMessages] = useState<ReadonlyArray<Message>>(FIRST);
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const busy = messages.some((m) => m.thinking);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    const id = messages.length;
    setMessages((m) => [...m, { id, me: true, text }, { id: id + 1, thinking: true }]);
    setDraft("");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () =>
        setMessages((m) =>
          m.map((x) =>
            x.id === id + 1 ? { id: x.id, text: ANSWERS[text.toLowerCase()] ?? FALLBACK } : x,
          ),
        ),
      reduce ? 300 : 1400,
    );
  };

  return (
    <div className="fg-frame fg-chat">
      <div className="fg-tb">
        <Icon icon={SparklesIcon} size={12} variant="mono" />
        <span className="fg-b-h3">Assistant</span>
        <Badge>Demo</Badge>
        <Button
          variant="ghost"
          size="sm"
          className="fg-tb-end"
          disabled={busy}
          onClick={() => setMessages(FIRST)}
        >
          <Icon icon={SquarePenIcon} size={12} variant="mono" />
          New chat
        </Button>
      </div>
      <div className="fg-chat-l" ref={list} aria-live="polite">
        {messages.map((m) =>
          m.me ? (
            <div key={m.id} className="fg-msg fg-me">
              <p>{m.text}</p>
            </div>
          ) : (
            <div key={m.id} className="fg-msg">
              <Bot />
              {m.thinking ? (
                <p className="fg-think">
                  <PixelLoader pattern="wave" size="sm" />
                  <span className="fg-shim">Searching the issues…</span>
                </p>
              ) : (
                (m.body ?? <p>{m.text}</p>)
              )}
            </div>
          ),
        )}
      </div>
      <div className="fg-chat-s">
        {SUGGESTIONS.map(([ask, label]) => (
          <Badge key={ask} variant="outline" asChild>
            <button type="button" disabled={busy} onClick={() => send(ask)}>
              {label}
            </button>
          </Badge>
        ))}
      </div>
      <div className="fg-composer">
        <textarea
          placeholder="Ask about your issues…"
          aria-label="Message to the assistant"
          rows={1}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(draft);
            }
          }}
        />
        <div className="fg-composer-bar">
          <IconButton icon={AtIcon} label="Mention" size="sm" />
          <IconButton icon={ClipIcon} label="Attach a file" size="sm" />
          <span
            className="fg-faint fg-sp"
            style={{ fontSize: 12, marginLeft: "auto", marginRight: 6 }}
          >
            Enter to send
          </span>
          <Button size="sm" variant="primary" kbd="↵" onClick={() => send(draft)}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
