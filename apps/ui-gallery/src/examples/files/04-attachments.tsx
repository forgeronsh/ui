import {
  Delete02Icon,
  Doc01Icon,
  Download04Icon,
  Image01Icon,
  Pdf01Icon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  FileInput,
  FileInputDrop,
  FileInputTrigger,
  formatFileSize,
  Icon,
  IconButton,
  PixelLoader,
} from "@forgeron/ui";
import { useEffect, useState } from "react";

// The attachments of a record. Each card shows its kind and size; its actions rise on hover or
// focus. Drop a file on the block, or attach one: it waits on a pixel loader, then takes its place.

interface Attachment {
  id: number;
  name: string;
  size: number;
  ready: boolean;
}

const iconOf = (name: string): IconDefinition =>
  /\.pdf$/i.test(name)
    ? Pdf01Icon
    : /\.(png|jpe?g|gif|webp)$/i.test(name)
      ? Image01Icon
      : Doc01Icon;
const kindOf = (name: string) => (name.split(".").pop() ?? "file").slice(0, 4);

const START: Attachment[] = [
  { id: 1, name: "Quote, Atelier Lumen.pdf", size: 312_000, ready: true },
  { id: 2, name: "Site survey.jpg", size: 2_480_000, ready: true },
  { id: 3, name: "Requirements v3.docx", size: 96_000, ready: true },
];

export default function Attachments() {
  const [items, setItems] = useState(START);
  const waiting = items.some((i) => !i.ready);

  // The upload of a new attachment, faked: ready after a short wait.
  useEffect(() => {
    if (!waiting) return;
    const t = window.setTimeout(
      () => setItems((all) => all.map((i) => ({ ...i, ready: true }))),
      1100,
    );
    return () => window.clearTimeout(t);
  }, [waiting]);

  const add = (files: File[]) =>
    setItems((all) => [
      ...all,
      ...files.map((f, k) => ({ id: Date.now() + k, name: f.name, size: f.size, ready: false })),
    ]);

  return (
    <div className="fg-files" style={{ maxWidth: 680 }}>
      <FileInput label="Attachments" multiple value={[]} onChange={add}>
        <FileInputDrop className="fg-att-drop">
          <div className="fg-slab" style={{ padding: 14, display: "grid", gap: 10 }}>
            <div className="fg-b-row">
              <b>Attachments</b>
              <span className="fg-kind">{items.length}</span>
              <span className="fg-sp">
                <FileInputTrigger variant="ghost" size="sm">
                  Attach
                </FileInputTrigger>
              </span>
            </div>
            <div className="fg-att" role="list" aria-label="Attachments">
              {items.map((a) => (
                <div key={a.id} role="listitem" className="fg-att-card" aria-busy={!a.ready}>
                  <span className="fg-ftype" aria-hidden="true">
                    {a.ready ? (
                      <Icon icon={iconOf(a.name)} size={12} variant="mono" />
                    ) : (
                      <PixelLoader pattern="orbit" size="sm" />
                    )}
                  </span>
                  <span className="fg-b-col">
                    <b>{a.name}</b>
                    <span className="fg-kind">
                      {a.ready ? `${kindOf(a.name)} · ${formatFileSize(a.size)}` : "Uploading"}
                    </span>
                  </span>
                  {a.ready ? (
                    <span className="fg-att-acts">
                      <IconButton icon={Download04Icon} size="sm" label={`Download ${a.name}`} />
                      <IconButton
                        icon={Delete02Icon}
                        size="sm"
                        label={`Remove ${a.name}`}
                        onClick={() => setItems((all) => all.filter((x) => x.id !== a.id))}
                      />
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
            {items.length === 0 ? (
              <p className="fg-muted">No attachment yet. Drop a file here.</p>
            ) : null}
          </div>
        </FileInputDrop>
      </FileInput>
    </div>
  );
}
