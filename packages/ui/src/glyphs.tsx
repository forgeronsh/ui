// Small pixel marks drawn on the 12-pixel grid, for the properties of a record: the status of an
// issue, its priority, its size, a quarter. Taken from the Tasks prototype. "#" is the main tone,
// "o" the secondary one (38%, as Trame).

import type { SVGAttributes } from "react";
import { cx } from "./cx";

type Cell = "#" | "o" | "";
type Rows = ReadonlyArray<string>;

function grid(fn: (x: number, y: number) => Cell): Rows {
  const rows: string[] = [];
  for (let y = 0; y < 12; y++) {
    let row = "";
    for (let x = 0; x < 12; x++) row += fn(x, y) || ".";
    rows.push(row);
  }
  return rows;
}

const edge = (x: number, y: number) =>
  ((x === 1 || x === 10) && y >= 1 && y <= 10) || ((y === 1 || y === 10) && x >= 1 && x <= 10);
const box = (x: number, y: number) => x >= 1 && x <= 10 && y >= 1 && y <= 10;

export type StatusKind = "backlog" | "todo" | "progress" | "review" | "done" | "canceled";

/** Trame's status glyphs (apps/trame-tickets, symbols s-*), as drawn there. */
const STATUS: Record<StatusKind, Rows> = {
  backlog: [
    "....####....",
    "..#......#..",
    ".#........#.",
    "............",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "............",
    ".#........#.",
    "..#......#..",
    "....####....",
  ],
  todo: [
    "....####....",
    "..##....##..",
    ".#........#.",
    ".#........#.",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    ".#........#.",
    ".#........#.",
    "..##....##..",
    "....####....",
  ],
  progress: [
    "....####....",
    "..##..####..",
    ".#....#####.",
    ".#....#####.",
    "#.....######",
    "#.....######",
    "#.....######",
    "#.....######",
    ".#....#####.",
    ".#....#####.",
    "..##..####..",
    "....####....",
  ],
  review: [
    "....####....",
    "..##....##..",
    ".#........#.",
    ".#........#.",
    "#....oo....#",
    "#...oooo...#",
    "#...oooo...#",
    "#....oo....#",
    ".#........#.",
    ".#........#.",
    "..##....##..",
    "....####....",
  ],
  done: [
    "....####....",
    "..########..",
    ".##########.",
    ".##########.",
    "########..##",
    "#######..###",
    "##..##..####",
    "###....#####",
    ".###..#####.",
    ".##########.",
    "..########..",
    "....####....",
  ],
  canceled: [
    "............",
    "...######...",
    "..########..",
    ".##########.",
    ".###.##.###.",
    ".####..####.",
    ".####..####.",
    ".###.##.###.",
    ".##########.",
    "..########..",
    "...######...",
    "............",
  ],
};

/** 0 no priority, 1 urgent, 2 high, 3 medium, 4 low. */
export type PriorityLevel = 0 | 1 | 2 | 3 | 4;

/** Trame's priority glyphs (symbols p-*): signal bars, urgent a filled square with a mark. */
const PRIORITY: Record<PriorityLevel, Rows> = {
  0: [
    "............",
    "............",
    "............",
    "............",
    "............",
    ".##..##..##.",
    ".##..##..##.",
    "............",
    "............",
    "............",
    "............",
    "............",
  ],
  1: [
    "............",
    "..########..",
    ".##########.",
    ".####..####.",
    ".####..####.",
    ".####..####.",
    ".####..####.",
    ".##########.",
    ".####..####.",
    ".##########.",
    "..########..",
    "............",
  ],
  2: [
    "............",
    "............",
    "..........#.",
    "..........#.",
    ".......#..#.",
    ".......#..#.",
    "....#..#..#.",
    "....#..#..#.",
    ".#..#..#..#.",
    ".#..#..#..#.",
    "............",
    "............",
  ],
  3: [
    "............",
    "............",
    "..........o.",
    "..........o.",
    ".......#..o.",
    ".......#..o.",
    "....#..#..o.",
    "....#..#..o.",
    ".#..#..#..o.",
    ".#..#..#..o.",
    "............",
    "............",
  ],
  4: [
    "............",
    "............",
    "..........o.",
    "..........o.",
    ".......o..o.",
    ".......o..o.",
    "....o..o..o.",
    "....o..o..o.",
    ".#..o..o..o.",
    ".#..o..o..o.",
    "............",
    "............",
  ],
};

/** 0 none, then XS to XL: a square that grows from the bottom left. */
export type SizeLevel = 0 | 1 | 2 | 3 | 4 | 5;

const SIZE: Record<SizeLevel, Rows> = {
  0: grid((x, y) => (edge(x, y) && (x + y) % 2 === 0 ? "o" : "")),
  1: grid((x, y) => (x >= 1 && x <= 2 && y >= 9 && y <= 10 ? "#" : edge(x, y) ? "o" : "")),
  2: grid((x, y) => (x >= 1 && x <= 4 && y >= 7 && y <= 10 ? "#" : edge(x, y) ? "o" : "")),
  3: grid((x, y) => (x >= 1 && x <= 6 && y >= 5 && y <= 10 ? "#" : edge(x, y) ? "o" : "")),
  4: grid((x, y) => (x >= 1 && x <= 8 && y >= 3 && y <= 10 ? "#" : edge(x, y) ? "o" : "")),
  5: grid((x, y) => (box(x, y) ? "#" : "")),
};

/** A quarter: four cells, the one of the quarter filled. */
const quarter = (q: 1 | 2 | 3 | 4) =>
  grid((x, y) => {
    if (!box(x, y)) return "";
    const col = x <= 5 ? 0 : 1;
    const row = y <= 5 ? 0 : 1;
    if (x === 5 || x === 6 || y === 5 || y === 6) return "";
    return row * 2 + col + 1 === q ? "#" : "o";
  });

function path(rows: Rows, mark: "#" | "o"): string {
  let d = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < 12; x++) if (row[x] === mark) d += `M${x} ${y}h1v1h-1z`;
  });
  return d;
}

function Glyph({ rows, className, size = 12, ...rest }: { rows: Rows } & GlyphProps) {
  const secondary = path(rows, "o");
  return (
    <svg
      data-slot="glyph"
      {...rest}
      className={cx("fg-glyph", className)}
      viewBox="0 0 12 12"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path fill="currentColor" d={path(rows, "#")} />
      {secondary ? <path fill="currentColor" opacity={0.38} d={secondary} /> : null}
    </svg>
  );
}

export interface GlyphProps extends Omit<SVGAttributes<SVGSVGElement>, "className" | "children"> {
  size?: number;
  className?: string;
}

/** The status of an issue, in its colour: in progress amber, in review green, done in ink. */
export function StatusGlyph({ status, ...rest }: GlyphProps & { status: StatusKind }) {
  return (
    <Glyph
      rows={STATUS[status]}
      data-slot="status-glyph"
      {...rest}
      className={cx(`fg-st-${status}`, rest.className)}
    />
  );
}

/** Priority bars; urgent is a filled square with an exclamation mark, in ink. */
export function PriorityGlyph({ level, ...rest }: GlyphProps & { level: PriorityLevel }) {
  return (
    <Glyph
      rows={PRIORITY[level]}
      data-slot="priority-glyph"
      {...rest}
      className={cx(level === 1 ? "fg-pr-urgent" : "fg-pr", rest.className)}
    />
  );
}

export function SizeGlyph({ level, ...rest }: GlyphProps & { level: SizeLevel }) {
  return (
    <Glyph
      rows={SIZE[level]}
      data-slot="size-glyph"
      {...rest}
      className={cx("fg-pr", rest.className)}
    />
  );
}

export function QuarterGlyph({ quarter: q, ...rest }: GlyphProps & { quarter: 1 | 2 | 3 | 4 }) {
  return (
    <Glyph
      rows={quarter(q)}
      data-slot="quarter-glyph"
      {...rest}
      className={cx("fg-pr", rest.className)}
    />
  );
}
