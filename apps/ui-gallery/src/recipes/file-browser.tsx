// A file browser: a path, folders first, a size, a click to open a folder or select a file.
import {
  Button,
  Inline,
  ListRow,
  ListRowMeta,
  ListRowTitle,
  ListRowTrailing,
  Panel,
  Stack,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

type Item = { name: string; kind: "folder" | "file"; size?: string; children?: Item[] };

const ROOT: Item[] = [
  {
    name: "Plans",
    kind: "folder",
    children: [
      { name: "Dock plan.pdf", kind: "file", size: "240 KB" },
      { name: "Racking.dwg", kind: "file", size: "1.2 MB" },
    ],
  },
  {
    name: "Invoices",
    kind: "folder",
    children: [{ name: "2026-11.csv", kind: "file", size: "18 KB" }],
  },
  { name: "README.md", kind: "file", size: "2 KB" },
];

export default function FileBrowser() {
  const [path, setPath] = useState<Item[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const here = path.length ? (path[path.length - 1]!.children ?? []) : ROOT;
  const sorted = [...here].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "folder" ? -1 : 1));
  return (
    <Stack gap={3} style={{ width: 460 }}>
      <Inline gap={2} align="center">
        <Button size="sm" disabled={!path.length} onClick={() => setPath(path.slice(0, -1))}>
          Up
        </Button>
        <Text scale="caption">/{path.map((p) => p.name).join("/")}</Text>
      </Inline>
      <Panel>
        {sorted.map((item) => (
          <ListRow
            key={item.name}
            aria-selected={picked === item.name}
            onClick={() =>
              item.kind === "folder" ? setPath([...path, item]) : setPicked(item.name)
            }
          >
            <ListRowTitle>{item.kind === "folder" ? `${item.name}/` : item.name}</ListRowTitle>
            <ListRowMeta>{item.size ?? `${item.children?.length ?? 0} items`}</ListRowMeta>
            <ListRowTrailing>{picked === item.name ? "selected" : null}</ListRowTrailing>
          </ListRow>
        ))}
      </Panel>
    </Stack>
  );
}
