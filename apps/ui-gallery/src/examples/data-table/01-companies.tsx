import {
  Activity01Icon,
  ArrowDown01Icon,
  Clock01Icon,
  CogIcon,
  EarthIcon,
  Exchange02Icon,
  HashIcon,
  ImportIcon,
  PlusIcon,
  TableIcon,
  Tag01Icon,
  UsersIcon,
  XIcon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Icon,
  Led,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type BadgeTone,
} from "@forgeron/ui";
import { useState } from "react";

interface Company {
  name: string;
  hue: "blue" | "green" | "red" | "amber" | "vio" | "gray";
  tags: ReadonlyArray<[string, BadgeTone]>;
  domain: string;
  /** Hours since the last interaction; none when there was none. */
  last?: number;
  strength: 0 | 1 | 2 | 3;
  size: [string, BadgeTone, number];
  arr?: number;
}

const companies: ReadonlyArray<Company> = [
  {
    name: "Halte Studio",
    hue: "blue",
    tags: [
      ["B2B", "warning"],
      ["SaaS", "violet"],
    ],
    domain: "halte.example",
    last: 3,
    strength: 3,
    size: ["51-250", "info", 51],
    arr: 184000,
  },
  {
    name: "Nordlys",
    hue: "green",
    tags: [
      ["B2B", "warning"],
      ["Energy", "success"],
    ],
    domain: "nordlys.example",
    last: 48,
    strength: 2,
    size: ["251-1K", "violet", 251],
    arr: 96500,
  },
  {
    name: "Maison Verre",
    hue: "red",
    tags: [
      ["B2C", "info"],
      ["Retail", "danger"],
    ],
    domain: "maisonverre.example",
    last: 216,
    strength: 1,
    size: ["11-50", "neutral", 11],
    arr: 12000,
  },
  {
    name: "Quai 9",
    hue: "amber",
    tags: [
      ["B2B", "warning"],
      ["Logistics", "neutral"],
    ],
    domain: "quai9.example",
    last: 336,
    strength: 1,
    size: ["1K-5K", "success", 1000],
    arr: 240000,
  },
  {
    name: "Pilote & Fils",
    hue: "vio",
    tags: [
      ["B2C", "info"],
      ["Mobility", "success"],
    ],
    domain: "pilote.example",
    last: 720,
    strength: 2,
    size: ["51-250", "info", 51],
    arr: 38400,
  },
  {
    name: "Orbe Labs",
    hue: "gray",
    tags: [
      ["B2B", "warning"],
      ["AI", "violet"],
    ],
    domain: "orbe.example",
    strength: 0,
    size: ["11-50", "neutral", 11],
  },
];

const STRENGTH = [
  ["No exchange", undefined],
  ["Weak", "fg-c-amber"],
  ["Good", "fg-c-blue"],
  ["Very strong", "fg-c-green"],
] as const;

const ago = (h: number) =>
  h < 24 ? `${h} hours ago` : h < 720 ? `${Math.round(h / 24)} days ago` : "1 month ago";
const euros = (n: number) => `€${n.toLocaleString("en-GB")}`;

type Key = "name" | "tags" | "domain" | "last" | "strength" | "size" | "arr";
const columns: ReadonlyArray<[Key, string, IconDefinition | null]> = [
  ["name", "Company", null],
  ["tags", "Categories", Tag01Icon],
  ["domain", "Domain", EarthIcon],
  ["last", "Last interaction", Clock01Icon],
  ["strength", "Connection strength", Activity01Icon],
  ["size", "Headcount", UsersIcon],
  ["arr", "Estimated ARR", HashIcon],
];
const sortValue = (c: Company, key: Key): number | string =>
  key === "last"
    ? (c.last ?? 1e9)
    : key === "size"
      ? c.size[2]
      : key === "arr"
        ? (c.arr ?? 0)
        : key === "strength"
          ? c.strength
          : key === "tags"
            ? c.tags[0]![0]
            : c[key];

export default function Companies() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(["Halte Studio"]));
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 } | null>(null);
  const rows = sort
    ? [...companies].sort((a, b) => {
        const x = sortValue(a, sort.key);
        const y = sortValue(b, sort.key);
        return (
          (typeof x === "number" && typeof y === "number"
            ? x - y
            : String(x).localeCompare(String(y))) * sort.dir
        );
      })
    : companies;
  const picked = companies.filter((c) => selected.has(c.name));
  const sum = (picked.length ? picked : companies).reduce((s, c) => s + (c.arr ?? 0), 0);
  const all = picked.length === companies.length;
  const toggle = (name: string) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  const sortBy = (key: Key) =>
    setSort((s) => ({ key, dir: s?.key === key && s.dir === 1 ? -1 : 1 }));

  return (
    <div className="fg-frame">
      <div className="fg-tb">
        <span className="fg-frame-title">Companies</span>
        <Button size="sm">
          <Icon icon={TableIcon} size={12} variant="mono" style={{ color: "var(--ok)" }} />
          All companies
          <Icon icon={ArrowDown01Icon} size={12} variant="mono" style={{ color: "var(--ink-3)" }} />
        </Button>
        <span className="fg-tb-end">
          <Button size="sm" variant="ghost">
            <Icon icon={CogIcon} size={12} variant="mono" />
            View settings
          </Button>
          <Button size="sm">
            <Icon icon={ImportIcon} size={12} variant="mono" />
            Import or export
          </Button>
          <Button size="sm" variant="primary">
            <Icon icon={PlusIcon} size={12} variant="mono" />
            New company
          </Button>
        </span>
      </div>
      <div className="fg-tb fg-tb-sub">
        <span className="fg-fchip">
          <span className="fg-op">
            <Icon icon={Exchange02Icon} size={12} variant="mono" />
            Sorted by
          </span>
          <span>Last interaction</span>
        </span>
        <span className="fg-fchip">
          <span>
            <Icon icon={UsersIcon} size={12} variant="mono" />
            Headcount
          </span>
          <span className="fg-op">more than</span>
          <span>
            <Badge tone="neutral">11-50</Badge>
          </span>
          <button type="button" aria-label="Remove the filter">
            <Icon icon={XIcon} size={12} variant="mono" />
          </button>
        </span>
        <Button size="sm" variant="ghost">
          <Icon icon={PlusIcon} size={12} variant="mono" />
          Filter
        </Button>
        <span className="fg-tb-end">
          <Button size="sm" variant="ghost">
            Discard changes
          </Button>
          <Button size="sm">Save the view</Button>
        </span>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map(([key, name, icon]) => (
              <TableHead
                key={key}
                data-sortable=""
                aria-sort={
                  sort?.key === key ? (sort.dir === 1 ? "ascending" : "descending") : undefined
                }
                className={key === "arr" ? "fg-td-num" : undefined}
                onClick={() => sortBy(key)}
              >
                <span
                  className="fg-th"
                  style={key === "arr" ? { justifyContent: "flex-end" } : undefined}
                >
                  {key === "name" ? (
                    <span onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        label=""
                        aria-label="Select all"
                        checked={all}
                        indeterminate={picked.length > 0 && !all}
                        onChange={() =>
                          setSelected(all ? new Set() : new Set(companies.map((c) => c.name)))
                        }
                      />
                    </span>
                  ) : null}
                  {icon ? <Icon icon={icon} size={12} variant="mono" /> : null}
                  {name}
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((c) => {
            const [word, hue] = STRENGTH[c.strength];
            return (
              <TableRow key={c.name} className={selected.has(c.name) ? "fg-sel" : undefined}>
                <TableCell>
                  <span className="fg-cell">
                    <Checkbox
                      label=""
                      aria-label={`Select ${c.name}`}
                      checked={selected.has(c.name)}
                      onChange={() => toggle(c.name)}
                    />
                    <Avatar name={c.name.replace(" & ", " ")} size={16} hue={c.hue} />
                    <span className="fg-cell-name">{c.name}</span>
                  </span>
                </TableCell>
                <TableCell>
                  <span className="fg-cell" style={{ gap: 4 }}>
                    {c.tags.map(([t, tone]) => (
                      <Badge key={t} tone={tone}>
                        {t}
                      </Badge>
                    ))}
                  </span>
                </TableCell>
                <TableCell>
                  <a className="fg-cell-link" href={`#${c.domain}`}>
                    {c.domain}
                  </a>
                </TableCell>
                <TableCell className={c.last ? undefined : "fg-faint"}>
                  {c.last ? ago(c.last) : "No contact"}
                </TableCell>
                <TableCell>
                  <span className={hue ? "fg-state" : "fg-state fg-faint"}>
                    <Led tone={hue ? "current" : "neutral"} className={hue} />
                    {word}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge tone={c.size[1]}>{c.size[0]}</Badge>
                </TableCell>
                <TableCell className={c.arr ? "fg-td-num" : "fg-td-num fg-faint"}>
                  {c.arr ? euros(c.arr) : "Not set"}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell className="fg-td-num">
              {picked.length
                ? `${picked.length} of ${companies.length} selected`
                : `${companies.length} companies`}
            </TableCell>
            <TableCell>
              <span className="fg-th">
                <Icon icon={PlusIcon} size={12} variant="mono" />
                Add a calculation
              </span>
            </TableCell>
            <TableCell />
            <TableCell />
            <TableCell />
            <TableCell />
            <TableCell className="fg-td-num">
              <span className="fg-faint">Sum</span>{" "}
              <b style={{ color: "var(--ink)", fontWeight: 500 }}>{euros(sum)}</b>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
