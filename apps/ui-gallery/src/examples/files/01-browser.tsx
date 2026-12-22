import {
  Cancel01Icon,
  Csv01Icon,
  Delete02Icon,
  Doc01Icon,
  Download04Icon,
  GridViewIcon,
  Image01Icon,
  Link01Icon,
  ListViewIcon,
  MoreHorizontalIcon,
  Mp401Icon,
  Pdf01Icon,
  Upload01Icon,
  Zip01Icon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  Avatar,
  Breadcrumb,
  Button,
  Icon,
  IconButton,
  Menu,
  SearchBox,
  Segmented,
  Toaster,
  useToast,
} from "@forgeron/ui";
import { useState } from "react";

// A folder of files as a list or as cards. Pick a file: its details open beside the list, with
// what can be done to it. The search filters as you type; the menu of a row acts without opening.

type Kind = "pdf" | "png" | "csv" | "zip" | "mp4" | "doc";
const KINDS: Record<Kind, IconDefinition> = {
  pdf: Pdf01Icon,
  png: Image01Icon,
  csv: Csv01Icon,
  zip: Zip01Icon,
  mp4: Mp401Icon,
  doc: Doc01Icon,
};

interface FileRow {
  id: string;
  name: string;
  kind: Kind;
  size: string;
  owner: string;
  modified: string;
}

const FILES: ReadonlyArray<FileRow> = [
  {
    id: "1",
    name: "Master services agreement.pdf",
    kind: "pdf",
    size: "1.2 MB",
    owner: "Camille Roux",
    modified: "Today, 09:41",
  },
  {
    id: "2",
    name: "Signed order form, Q1.pdf",
    kind: "pdf",
    size: "640 KB",
    owner: "Léa Martin",
    modified: "Yesterday",
  },
  {
    id: "3",
    name: "Customers export.csv",
    kind: "csv",
    size: "88 KB",
    owner: "Hugo Bernard",
    modified: "Dec 12",
  },
  {
    id: "4",
    name: "Kick-off recording.mp4",
    kind: "mp4",
    size: "212 MB",
    owner: "Camille Roux",
    modified: "Dec 9",
  },
  {
    id: "5",
    name: "Brand assets.zip",
    kind: "zip",
    size: "36 MB",
    owner: "Inès Petit",
    modified: "Dec 4",
  },
  {
    id: "6",
    name: "Office floor plan.png",
    kind: "png",
    size: "2.4 MB",
    owner: "Léa Martin",
    modified: "Nov 28",
  },
  {
    id: "7",
    name: "Security questionnaire.doc",
    kind: "doc",
    size: "120 KB",
    owner: "Hugo Bernard",
    modified: "Nov 21",
  },
];

function Tile({ kind, large }: { kind: Kind; large?: boolean }) {
  return (
    <span className={large ? "fg-ftype fg-ftype-lg" : "fg-ftype"} aria-hidden="true">
      <Icon icon={KINDS[kind]} size={large ? 24 : 12} variant="mono" />
    </span>
  );
}

function Browser() {
  const toast = useToast();
  const [files, setFiles] = useState(FILES);
  const [view, setView] = useState("list");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>("1");
  const shown = files.filter((f) => f.name.toLowerCase().includes(query.trim().toLowerCase()));
  const file = files.find((f) => f.id === picked) ?? null;

  const copy = (f: FileRow) => toast.add({ title: "Link copied", description: f.name });
  const download = (f: FileRow) => toast.add({ title: "Download started", description: f.name });
  const remove = (f: FileRow) => {
    const before = files;
    setFiles((all) => all.filter((x) => x.id !== f.id));
    if (picked === f.id) setPicked(null);
    toast.add({
      title: "File deleted",
      description: f.name,
      actionProps: { children: "Undo", onClick: () => setFiles(before) },
    });
  };
  const menu = (f: FileRow) => (
    <Menu
      label={`Actions for ${f.name}`}
      align="end"
      trigger={<Icon icon={MoreHorizontalIcon} size={12} variant="mono" />}
      entries={[
        { kind: "action", label: "Download", onSelect: () => download(f) },
        { kind: "action", label: "Copy link", onSelect: () => copy(f) },
        { kind: "separator" },
        { kind: "action", label: "Delete", tone: "danger", onSelect: () => remove(f) },
      ]}
    />
  );

  return (
    <div className="fg-slab fg-fbrowser" data-panel={file ? "" : undefined}>
      <div className="fg-b-col" style={{ minWidth: 0 }}>
        <div className="fg-bar fg-fbar">
          <Breadcrumb items={[{ label: "Files", href: "#files" }, { label: "Contracts" }]} />
          <span className="fg-bar-end">
            <SearchBox
              placeholder="Search files"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: 180 }}
            />
            <Segmented
              label="View"
              size="sm"
              iconOnly
              value={view}
              onChange={setView}
              options={[
                {
                  value: "list",
                  label: <Icon icon={ListViewIcon} size={12} variant="mono" />,
                  ariaLabel: "List",
                },
                {
                  value: "grid",
                  label: <Icon icon={GridViewIcon} size={12} variant="mono" />,
                  ariaLabel: "Cards",
                },
              ]}
            />
            <Button size="sm" variant="primary">
              <Icon icon={Upload01Icon} size={12} variant="mono" />
              Upload
            </Button>
          </span>
        </div>
        {shown.length === 0 ? (
          <div className="fg-bempty" style={{ minHeight: 220 }}>
            <b>No file matches “{query}”</b>
            <p>Check the spelling, or search in another folder.</p>
          </div>
        ) : view === "list" ? (
          <table className="fg-ftable" aria-label="Files in Contracts">
            <thead>
              <tr>
                <th>Name</th>
                <th>Owner</th>
                <th style={{ textAlign: "right" }}>Size</th>
                <th>Modified</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {shown.map((f) => (
                <tr
                  key={f.id}
                  tabIndex={0}
                  aria-selected={picked === f.id}
                  onClick={() => setPicked(f.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPicked(f.id);
                    }
                  }}
                >
                  <td>
                    <span className="fg-fname">
                      <Tile kind={f.kind} />
                      <span>{f.name}</span>
                    </span>
                  </td>
                  <td>
                    <span className="fg-b-row">
                      <Avatar name={f.owner} />
                      <span className="fg-muted">{f.owner}</span>
                    </span>
                  </td>
                  <td className="fg-r">{f.size}</td>
                  <td className="fg-muted">{f.modified}</td>
                  <td
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    style={{ width: 36 }}
                  >
                    {menu(f)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="fg-fgrid">
            {shown.map((f) => (
              <button
                key={f.id}
                type="button"
                className="fg-fcard"
                aria-pressed={picked === f.id}
                onClick={() => setPicked(f.id)}
              >
                <Tile kind={f.kind} large />
                <b>{f.name}</b>
                <span className="fg-kind">{f.size}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {file ? (
        <aside key={file.id} className="fg-fpanel" aria-label={`Details of ${file.name}`}>
          <div className="fg-b-row">
            <b className="fg-grow" style={{ fontWeight: 600 }}>
              {file.name}
            </b>
            <IconButton
              icon={Cancel01Icon}
              label="Close details"
              size="sm"
              onClick={() => setPicked(null)}
            />
          </div>
          <Tile kind={file.kind} large />
          <dl>
            <dt>Kind</dt>
            <dd className="fg-kind" style={{ color: "var(--ink)" }}>
              {file.kind}
            </dd>
            <dt>Size</dt>
            <dd>{file.size}</dd>
            <dt>Owner</dt>
            <dd>{file.owner}</dd>
            <dt>Modified</dt>
            <dd>{file.modified}</dd>
          </dl>
          <div className="fg-fpanel-actions">
            <Button size="sm" onClick={() => download(file)}>
              <Icon icon={Download04Icon} size={12} variant="mono" />
              Download
            </Button>
            <Button size="sm" onClick={() => copy(file)}>
              <Icon icon={Link01Icon} size={12} variant="mono" />
              Copy link
            </Button>
            <Button size="sm" variant="danger" onClick={() => remove(file)}>
              <Icon icon={Delete02Icon} size={12} variant="mono" />
              Delete
            </Button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}

export default function FileBrowser() {
  return (
    <div className="fg-files">
      <Toaster>
        <Browser />
      </Toaster>
    </div>
  );
}
