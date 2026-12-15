import {
  ArrowRight01Icon,
  BoxIcon,
  ClipIcon,
  Maximize02Icon,
  MoreIcon,
  XIcon,
} from "@forgeron/icons";
import {
  Avatar,
  Button,
  Checkbox,
  Chip,
  Field,
  Icon,
  IconButton,
  Input,
  Led,
  PriorityGlyph,
  StatusGlyph,
  Switch,
  Toaster,
  useToast,
} from "@forgeron/ui";
import { useState } from "react";

const NAME = "Atelier Nord";

function Faux({ widths }: { widths: ReadonlyArray<number> }) {
  return (
    <>
      <div className="fg-faux" aria-hidden="true">
        {widths.map((w, i) => (
          <div key={i} className="fg-ph" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="fg-scrim" aria-hidden="true" />
    </>
  );
}

function Dialogs() {
  const toast = useToast();
  const [title, setTitle] = useState("Handle the empty result in the palette");
  const [more, setMore] = useState(false);
  const [typed, setTyped] = useState("");
  const [understood, setUnderstood] = useState(false);
  const create = () => {
    toast.add({ title: "Issue created", description: title, type: "success" });
    if (more) setTitle("");
  };

  return (
    <div className="fg-dlgs">
      <div className="fg-backdrop">
        <Faux widths={[30, 70, 52, 64, 40, 58, 46]} />
        <div className="fg-float fg-modal" role="dialog" aria-label="New issue">
          <div className="fg-modal-h">
            <Chip>
              <Avatar name="Product" size={16} hue="blue" />
              PRD
            </Chip>
            <span className="fg-faint">
              <Icon icon={ArrowRight01Icon} size={12} variant="mono" />
            </span>
            <span>New issue</span>
            <span className="fg-b-row">
              <Button variant="ghost" size="sm">
                Save draft
              </Button>
              <IconButton icon={Maximize02Icon} label="Expand" size="sm" />
              <IconButton icon={XIcon} label="Close" size="sm" />
            </span>
          </div>
          <div className="fg-modal-b">
            <input
              className="fg-modal-title"
              aria-label="Issue title"
              placeholder="Issue title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="fg-modal-desc"
              aria-label="Description"
              placeholder="Add a description…"
            />
            <div className="fg-b-row" style={{ gap: 6, flexWrap: "wrap" }}>
              <Button size="sm">
                <StatusGlyph status="todo" size={12} />
                Todo
              </Button>
              <Button size="sm">
                <PriorityGlyph level={2} size={12} />
                High
              </Button>
              <Button size="sm">
                <Avatar name="Inès Morel" size={14} hue="vio" />
                Inès Morel
              </Button>
              <Button size="sm">
                <Icon icon={BoxIcon} size={12} variant="mono" />
                Command palette v2
              </Button>
              <Button size="sm">
                <Led tone="success" />
                UX
              </Button>
              <Button size="icon" aria-label="More properties" style={{ width: 24, height: 24 }}>
                <Icon icon={MoreIcon} size={12} variant="mono" />
              </Button>
            </div>
          </div>
          <div className="fg-foot">
            <IconButton icon={ClipIcon} label="Attach a file" size="sm" />
            <span className="fg-sp fg-muted">
              <Switch
                label="Create more"
                checked={more}
                onChange={(e) => setMore(e.target.checked)}
              />
            </span>
            <Button variant="primary" kbd="⌘↵" disabled={!title.trim()} onClick={create}>
              Create issue
            </Button>
          </div>
        </div>
      </div>
      <div className="fg-backdrop">
        <Faux widths={[50, 80, 62, 74]} />
        <div className="fg-float fg-confirm" role="alertdialog" aria-label="Delete the workspace">
          <div className="fg-b-row">
            <span className="fg-b-h3">Delete the {NAME} workspace</span>
            <IconButton icon={XIcon} label="Close" size="sm" className="fg-sp" />
          </div>
          <p className="fg-muted">
            This cannot be undone. The 128 issues, 6 projects and every comment will be deleted for
            the 5 members.
          </p>
          <Field label={`Type “${NAME}” to confirm`}>
            {(c) => (
              <Input
                {...c}
                placeholder={NAME}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
              />
            )}
          </Field>
          <Checkbox
            label="I understand nothing can be recovered."
            checked={understood}
            onChange={(e) => setUnderstood(e.target.checked)}
          />
          <div className="fg-b-row" style={{ justifyContent: "flex-end" }}>
            <Button
              onClick={() => {
                setTyped("");
                setUnderstood(false);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              disabled={typed !== NAME || !understood}
              onClick={() => toast.add({ title: "Demo: nothing was deleted" })}
            >
              Delete the workspace
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreateAndConfirm() {
  return (
    <Toaster>
      <Dialogs />
    </Toaster>
  );
}
