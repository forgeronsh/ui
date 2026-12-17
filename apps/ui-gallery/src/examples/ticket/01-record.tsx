import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  AtIcon,
  BoxIcon,
  Calendar01Icon,
  ClipIcon,
  GitBranchIcon,
  LinkIcon,
  PencilIcon,
  PlusIcon,
  SmilePlusIcon,
  StarIcon,
  TriangleIcon,
} from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Chip,
  Icon,
  IconButton,
  PriorityGlyph,
  Progress,
  ProgressRing,
  StatusGlyph,
  type BadgeTone,
} from "@forgeron/ui";
import { useState } from "react";

type Step = "todo" | "progress" | "done";
const NEXT: Record<Step, Step> = { todo: "progress", progress: "done", done: "todo" };

interface Sub {
  title: string;
  status: Step;
  label?: [string, BadgeTone];
  owner?: string;
}

interface Comment {
  who: string;
  when: string;
  text: string;
  isNew?: boolean;
}

export default function Record() {
  const [subs, setSubs] = useState<Sub[]>([
    {
      title: "Index titles on the server",
      status: "done",
      label: ["API", "info"],
      owner: "Sacha Lemoine",
    },
    {
      title: "Show the results under the commands",
      status: "progress",
      label: ["UX", "success"],
      owner: "Inès Morel",
    },
    { title: "Highlight the matching text", status: "todo", label: ["UX", "success"] },
    { title: "Handle the empty result", status: "todo" },
  ]);
  const [reactions, setReactions] = useState([
    { emoji: "👍", count: 2, mine: false },
    { emoji: "🎉", count: 1, mine: true },
  ]);
  const [comments, setComments] = useState<Comment[]>([
    {
      who: "Camille Roux",
      when: "yesterday at 4:40 pm",
      text: "Think of ids typed without the dash, such as “prd129”.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const done = subs.filter((s) => s.status === "done").length;

  const post = () => {
    const text = draft.trim();
    if (!text) return;
    setComments((c) => [...c, { who: "Inès Morel", when: "just now", text, isNew: true }]);
    setDraft("");
  };

  return (
    <div className="fg-frame" style={{ display: "flex", flexDirection: "column", height: 770 }}>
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
            {
              label: (
                <b>
                  <span className="fg-faint" style={{ fontFamily: "var(--mono)", fontWeight: 400 }}>
                    PRD-129
                  </span>{" "}
                  Issue search in the palette
                </b>
              ),
            },
          ]}
        />
        <IconButton icon={StarIcon} label="Add to favourites" size="sm" />
        <span className="fg-tb-end">
          <span className="fg-faint" style={{ fontFamily: "var(--mono)", marginRight: 6 }}>
            2 / 9
          </span>
          <IconButton icon={ArrowUp01Icon} label="Previous issue" size="sm" />
          <IconButton icon={ArrowDown01Icon} label="Next issue" size="sm" />
          <IconButton icon={LinkIcon} label="Copy the link" size="sm" />
          <IconButton icon={GitBranchIcon} label="Copy the branch name" size="sm" />
        </span>
      </div>
      <div className="fg-tk">
        <div className="fg-tk-body">
          <div className="fg-tk-col">
            <h4 className="fg-tk-title" contentEditable suppressContentEditableWarning>
              Search issues from the command palette
            </h4>
            <p className="fg-tk-desc" contentEditable suppressContentEditableWarning>
              The palette finds an issue by its id or by a word of its title, then opens it with
              Enter. Results show under the commands, sorted by last change.
            </p>
            <div className="fg-tk-row">
              {reactions.map((r, i) => (
                <button
                  key={r.emoji}
                  type="button"
                  className="fg-react"
                  aria-pressed={r.mine}
                  onClick={() =>
                    setReactions((all) =>
                      all.map((x, j) =>
                        j === i ? { ...x, mine: !x.mine, count: x.count + (x.mine ? -1 : 1) } : x,
                      ),
                    )
                  }
                >
                  <span>{r.emoji}</span>
                  <span>{r.count}</span>
                </button>
              ))}
              <IconButton icon={SmilePlusIcon} label="Add a reaction" size="sm" />
              <IconButton icon={ClipIcon} label="Attach a file" size="sm" />
            </div>
            <div className="fg-tk-section">
              <div className="fg-tk-section-h">
                <Icon
                  icon={ArrowDown01Icon}
                  size={12}
                  variant="mono"
                  style={{ color: "var(--ink-3)" }}
                />
                <span style={{ fontWeight: 500 }}>Sub-issues</span>
                <ProgressRing value={done} max={subs.length} tone="warning" size="sm" />
                <span className="fg-faint">
                  {done}/{subs.length}
                </span>
                <IconButton
                  icon={PlusIcon}
                  label="Add a sub-issue"
                  size="sm"
                  style={{ marginLeft: "auto" }}
                />
              </div>
              {subs.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  className="fg-sub"
                  data-done={s.status === "done" ? "" : undefined}
                  onClick={() =>
                    setSubs((all) =>
                      all.map((x, j) => (j === i ? { ...x, status: NEXT[x.status] } : x)),
                    )
                  }
                >
                  <StatusGlyph status={s.status} size={12} />
                  <span className="fg-sub-t">{s.title}</span>
                  <span className="fg-tk-row">
                    {s.label ? (
                      <Badge variant="outline" tone={s.label[1]} dot>
                        {s.label[0]}
                      </Badge>
                    ) : null}
                    {s.owner ? (
                      <Avatar name={s.owner} size={16} />
                    ) : (
                      <Avatar name="" size={16} variant="empty" />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div
              className="fg-tk-section"
              style={{ gap: 6, borderTop: "1px solid var(--line)", paddingTop: 16 }}
            >
              <div className="fg-tk-row">
                <span className="fg-tk-h3">Activity</span>
                <Button variant="ghost" size="sm" className="fg-tk-end">
                  Unsubscribe
                </Button>
              </div>
              <div className="fg-tl">
                <div className="fg-tl-i">
                  <span className="fg-tl-ic">
                    <Icon icon={PlusIcon} size={12} variant="mono" />
                  </span>
                  <div>
                    <b>Inès Morel</b> created the issue{" "}
                    <span className="fg-faint">10 days ago</span>
                  </div>
                </div>
                <div className="fg-tl-i">
                  <span className="fg-tl-ic">
                    <Icon icon={PencilIcon} size={12} variant="mono" />
                  </span>
                  <div>
                    <b>Théo Garnier</b> changed the status and 2 other properties{" "}
                    <span className="fg-faint">4 days ago</span>
                    <div className="fg-diff">
                      <span className="fg-state">
                        <StatusGlyph status="todo" size={12} />
                        Todo
                      </span>
                      <Icon icon={ArrowRight01Icon} size={12} variant="mono" />
                      <span className="fg-state" style={{ color: "var(--ink)" }}>
                        <StatusGlyph status="progress" size={12} />
                        In progress
                      </span>
                      <span className="fg-state">
                        <PriorityGlyph level={0} size={12} />
                        No priority
                      </span>
                      <Icon icon={ArrowRight01Icon} size={12} variant="mono" />
                      <span className="fg-state" style={{ color: "var(--ink)" }}>
                        <PriorityGlyph level={2} size={12} />
                        High
                      </span>
                      <span className="fg-faint">Unassigned</span>
                      <Icon icon={ArrowRight01Icon} size={12} variant="mono" />
                      <Chip>
                        <Avatar name="Inès Morel" size={16} />
                        Inès Morel
                      </Chip>
                    </div>
                  </div>
                </div>
                {comments.map((c) => (
                  <div key={c.text} className="fg-tl-i" data-new={c.isNew ? "" : undefined}>
                    <Avatar name={c.who} size={20} />
                    <div>
                      <b>{c.who}</b> <span className="fg-faint">{c.when}</span>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="fg-composer">
                <textarea
                  placeholder="Write a comment…"
                  aria-label="Comment"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) post();
                  }}
                />
                <div className="fg-composer-bar">
                  <IconButton icon={AtIcon} label="Mention" size="sm" />
                  <IconButton icon={ClipIcon} label="Attach a file" size="sm" />
                  <Button size="sm" variant="primary" kbd="⌘↵" onClick={post}>
                    Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <aside className="fg-tk-side" aria-label="Properties">
          <div>
            <div className="fg-tk-side-l">Properties</div>
            <dl className="fg-props">
              <dt>Status</dt>
              <dd>
                <button type="button" className="fg-pbtn">
                  <StatusGlyph status="progress" size={12} />
                  In progress
                </button>
              </dd>
              <dt>Priority</dt>
              <dd>
                <button type="button" className="fg-pbtn">
                  <PriorityGlyph level={2} size={12} />
                  High
                </button>
              </dd>
              <dt>Assignee</dt>
              <dd>
                <button type="button" className="fg-pbtn">
                  <Avatar name="Inès Morel" size={16} />
                  Inès Morel
                </button>
              </dd>
              <dt>Estimate</dt>
              <dd>
                <button type="button" className="fg-pbtn">
                  <Icon icon={TriangleIcon} size={12} variant="mono" />3 points
                </button>
              </dd>
              <dt>Due date</dt>
              <dd>
                <button type="button" className="fg-pbtn">
                  <Icon icon={Calendar01Icon} size={12} variant="mono" />
                  Apr 15
                </button>
              </dd>
              <dt>Cycle</dt>
              <dd>
                <button type="button" className="fg-pbtn">
                  <ProgressRing value={64} size="sm" />
                  Cycle 14
                </button>
              </dd>
            </dl>
          </div>
          <div>
            <div className="fg-tk-side-l">Labels</div>
            <div className="fg-tk-row" style={{ flexWrap: "wrap" }}>
              <Badge variant="outline" tone="violet" dot>
                Feature
              </Badge>
              <Badge variant="outline" tone="success" dot>
                UX
              </Badge>
              <IconButton icon={PlusIcon} label="Add a label" size="sm" />
            </div>
          </div>
          <div>
            <div className="fg-tk-side-l">Project</div>
            <div className="fg-tk-section" style={{ gap: 6 }}>
              <span className="fg-state">
                <Icon icon={BoxIcon} size={12} variant="mono" />
                Command palette v2
              </span>
              <Progress value={38} aria-label="Project progress" />
              <span className="fg-faint" style={{ fontSize: 12 }}>
                5 of 13 issues done
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
