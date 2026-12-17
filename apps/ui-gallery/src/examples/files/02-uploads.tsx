import {
  Cancel01Icon,
  Csv01Icon,
  Doc01Icon,
  Image01Icon,
  Pdf01Icon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  Button,
  FileInput,
  FileInputDrop,
  FileInputHint,
  FileInputTrigger,
  formatFileSize,
  Icon,
  IconButton,
  PixelLoader,
  Progress,
} from "@forgeron/ui";
import { useEffect, useState } from "react";

// An upload queue. Drop files or browse: each one waits, climbs, then is done. One upload fails on
// the way to show the retry. The queue keeps going while you add more.

type State = "waiting" | "uploading" | "done" | "failed";
interface Item {
  id: number;
  name: string;
  size: number;
  sent: number;
  state: State;
  /** A fictional failure, at this share of the file. */
  failAt?: number;
}

const iconOf = (name: string): IconDefinition =>
  /\.pdf$/i.test(name)
    ? Pdf01Icon
    : /\.(png|jpe?g|gif|webp)$/i.test(name)
      ? Image01Icon
      : /\.csv$/i.test(name)
        ? Csv01Icon
        : Doc01Icon;

const START: Item[] = [
  { id: 1, name: "Invoice 2026-118.pdf", size: 482_000, sent: 482_000, state: "done" },
  { id: 2, name: "Team photo, offsite.jpg", size: 6_400_000, sent: 2_100_000, state: "uploading" },
  { id: 3, name: "Leads, November.csv", size: 1_900_000, sent: 0, state: "waiting", failAt: 0.62 },
  { id: 4, name: "Onboarding checklist.docx", size: 220_000, sent: 0, state: "waiting" },
];

const LABEL: Record<State, string> = {
  waiting: "Waiting",
  uploading: "Uploading",
  done: "Done",
  failed: "Failed",
};

export default function Uploads() {
  const [items, setItems] = useState<Item[]>(START);
  const busy = items.some((i) => i.state === "uploading" || i.state === "waiting");

  // One upload at a time: the first waiting file starts when none is running.
  useEffect(() => {
    if (!busy) return;
    const t = window.setInterval(() => {
      setItems((all) => {
        const running = all.find((i) => i.state === "uploading");
        const target = running ?? all.find((i) => i.state === "waiting");
        if (!target) return all;
        return all.map((i) => {
          if (i.id !== target.id) return i;
          if (i.state === "waiting") return { ...i, state: "uploading" };
          const sent = Math.min(i.size, i.sent + Math.max(120_000, i.size / 9));
          if (i.failAt !== undefined && sent / i.size >= i.failAt)
            return { ...i, sent, state: "failed" };
          return { ...i, sent, state: sent >= i.size ? "done" : "uploading" };
        });
      });
    }, 260);
    return () => window.clearInterval(t);
  }, [busy]);

  const add = (files: File[]) =>
    setItems((all) => [
      ...all,
      ...files.map((f, k) => ({
        id: Date.now() + k,
        name: f.name,
        size: Math.max(f.size, 40_000),
        sent: 0,
        state: "waiting" as const,
      })),
    ]);
  const retry = (id: number) =>
    setItems((all) =>
      all.map((i) => (i.id === id ? { ...i, sent: 0, state: "waiting", failAt: undefined } : i)),
    );
  const drop = (id: number) => setItems((all) => all.filter((i) => i.id !== id));
  const done = items.filter((i) => i.state === "done").length;

  return (
    <div className="fg-files" style={{ maxWidth: 560 }}>
      <div className="fg-slab fg-upl">
        <div className="fg-upl-h">
          <b>Uploads</b>
          <span className="fg-kind" aria-live="polite">
            {`${done} of ${items.length} done`}
          </span>
          <span className="fg-sp">
            <Button
              size="sm"
              variant="ghost"
              disabled={done === 0}
              onClick={() => setItems((all) => all.filter((i) => i.state !== "done"))}
            >
              Clear done
            </Button>
          </span>
        </div>
        <div className="fg-upl-drop">
          <FileInput label="Files to upload" multiple value={[]} onChange={add}>
            <FileInputDrop>
              <FileInputHint>Drop files here, or</FileInputHint>
              <FileInputTrigger>Browse</FileInputTrigger>
            </FileInputDrop>
          </FileInput>
        </div>
        <div role="list" aria-label="Upload queue">
          {items.map((i) => {
            const pct = Math.round((i.sent / i.size) * 100);
            return (
              <div key={i.id} role="listitem" className="fg-upl-row">
                <span className="fg-ftype" aria-hidden="true">
                  <Icon icon={iconOf(i.name)} size={12} variant="mono" />
                </span>
                <span className="fg-upl-name">{i.name}</span>
                {i.state === "uploading" ? (
                  <span className="fg-upl-state fg-upl-busy">
                    <PixelLoader pattern="wave" size="sm" />
                    {`${pct}%`}
                  </span>
                ) : (
                  <span
                    className={`fg-upl-state ${i.state === "done" ? "fg-c-green" : i.state === "failed" ? "fg-c-red" : ""}`}
                  >
                    {LABEL[i.state]}
                  </span>
                )}
                <span className="fg-upl-act">
                  {i.state === "failed" ? (
                    <Button size="sm" onClick={() => retry(i.id)}>
                      Retry
                    </Button>
                  ) : (
                    <IconButton
                      icon={Cancel01Icon}
                      size="sm"
                      label={
                        i.state === "done" ? `Remove ${i.name} from the list` : `Cancel ${i.name}`
                      }
                      onClick={() => drop(i.id)}
                    />
                  )}
                </span>
                <span className="fg-upl-meta">
                  {i.state === "done" ? (
                    <span>{formatFileSize(i.size)}</span>
                  ) : i.state === "failed" ? (
                    <span>The connection dropped at {pct}%. Nothing was kept.</span>
                  ) : (
                    <>
                      <Progress value={pct} aria-label={`${i.name} uploaded`} className="fg-grow" />
                      <span className="fg-mono" style={{ fontSize: 11 }}>
                        {`${formatFileSize(i.sent)} / ${formatFileSize(i.size)}`}
                      </span>
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
