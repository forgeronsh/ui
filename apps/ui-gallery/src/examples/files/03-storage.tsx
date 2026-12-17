import {
  Delete02Icon,
  Doc01Icon,
  Image01Icon,
  Mp401Icon,
  Zip01Icon,
  type IconDefinition,
} from "@forgeron/icons";
import { Button, Icon, IconButton, PixelBar } from "@forgeron/ui";
import { useState } from "react";

// Storage by kind of file: one bar split in fills, the free part an empty socket. Hover a kind to
// light its part of the bar. Delete one of the largest files: the bar and the figures follow.

type Kind = "video" | "image" | "document" | "archive";
const KINDS: ReadonlyArray<{
  id: Kind;
  name: string;
  fill: string;
  key: string;
  icon: IconDefinition;
  other: number;
}> = [
  { id: "video", name: "Videos", fill: "fg-seg-a", key: "", icon: Mp401Icon, other: 14.1 },
  { id: "image", name: "Images", fill: "fg-seg-b", key: "fg-key-b", icon: Image01Icon, other: 8.6 },
  {
    id: "document",
    name: "Documents",
    fill: "fg-seg-c",
    key: "fg-key-c",
    icon: Doc01Icon,
    other: 4.9,
  },
  {
    id: "archive",
    name: "Archives",
    fill: "fg-seg-d",
    key: "fg-key-d",
    icon: Zip01Icon,
    other: 2.3,
  },
];

const LARGEST: ReadonlyArray<{ name: string; kind: Kind; gb: number; where: string }> = [
  { name: "All-hands, December.mp4", kind: "video", gb: 3.8, where: "People" },
  { name: "Product demo, raw.mp4", kind: "video", gb: 2.6, where: "Tasks" },
  { name: "Photo shoot, offsite.zip", kind: "archive", gb: 1.9, where: "Knowledge" },
  { name: "Design system, export.zip", kind: "archive", gb: 1.2, where: "Knowledge" },
  { name: "Scans, contracts 2025", kind: "document", gb: 0.9, where: "CRM" },
];

const QUOTA = 50;
const gb = (v: number) => `${v.toFixed(1)} GB`;

export default function Storage() {
  const [files, setFiles] = useState(LARGEST);
  const [hover, setHover] = useState<Kind | null>(null);
  const used = (k: Kind) =>
    (KINDS.find((x) => x.id === k)?.other ?? 0) +
    files.filter((f) => f.kind === k).reduce((a, f) => a + f.gb, 0);
  const total = KINDS.reduce((a, k) => a + used(k.id), 0);
  const free = QUOTA - total;

  return (
    <div className="fg-files" style={{ maxWidth: 680 }}>
      <div className="fg-slab">
        <div className="fg-store">
          <div className="fg-b-row" style={{ alignItems: "flex-end" }}>
            <span className="fg-b-col" style={{ gap: 4 }}>
              <span className="fg-muted">Storage</span>
              <span className="fg-stat-v">
                {gb(total)}{" "}
                <span className="fg-faint" style={{ fontWeight: 400, fontSize: 15 }}>
                  of {QUOTA} GB
                </span>
              </span>
            </span>
            <span className="fg-sp fg-b-row">
              <PixelBar
                value={Math.round((total / QUOTA) * 10)}
                max={10}
                tone={total / QUOTA > 0.8 ? "warning" : "ink"}
                label="Share of the quota used"
              />
              <Button size="sm">Add space</Button>
            </span>
          </div>
          <div
            className="fg-store-bar"
            data-hover={hover ? "" : undefined}
            role="img"
            aria-label={`${gb(total)} used of ${QUOTA} GB: ${KINDS.map((k) => `${k.name} ${gb(used(k.id))}`).join(", ")}`}
          >
            {KINDS.map((k) => (
              <i
                key={k.id}
                className={k.fill}
                data-on={hover === k.id || undefined}
                style={{ flexGrow: used(k.id), flexBasis: 0 }}
              />
            ))}
            <span style={{ flexGrow: free, flexBasis: 0 }} />
          </div>
          <div className="fg-store-keys">
            {KINDS.map((k) => (
              <div
                key={k.id}
                className="fg-store-key"
                onPointerEnter={() => setHover(k.id)}
                onPointerLeave={() => setHover(null)}
              >
                <span>
                  <i className={`fg-key ${k.key}`} />
                  {k.name}
                </span>
                <b>{gb(used(k.id))}</b>
                <span className="fg-kind">{`${Math.round((used(k.id) / total) * 100)}% of used`}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="fg-b-row" style={{ padding: "0 16px 8px" }}>
          <span className="fg-b-h3">Largest files</span>
          <span className="fg-sp fg-kind">{`${files.length} files, ${gb(files.reduce((a, f) => a + f.gb, 0))}`}</span>
        </div>
        <ul className="fg-store-list">
          {files.map((f) => {
            const k = KINDS.find((x) => x.id === f.kind)!;
            return (
              <li
                key={f.name}
                onPointerEnter={() => setHover(f.kind)}
                onPointerLeave={() => setHover(null)}
              >
                <span className="fg-ftype" aria-hidden="true">
                  <Icon icon={k.icon} size={12} variant="mono" />
                </span>
                <span className="fg-b-col">
                  <span>{f.name}</span>
                  <span className="fg-kind">{`${k.name} · ${f.where}`}</span>
                </span>
                <span className="fg-r">{gb(f.gb)}</span>
                <IconButton
                  icon={Delete02Icon}
                  size="sm"
                  label={`Delete ${f.name}`}
                  onClick={() => {
                    setFiles((all) => all.filter((x) => x.name !== f.name));
                    setHover(null);
                  }}
                />
              </li>
            );
          })}
          {files.length === 0 ? (
            <li className="fg-muted" style={{ justifyContent: "center" }}>
              Nothing large left: every other file is under 500 MB.
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
