// Small pixel marks drawn on the 12-pixel grid, for the properties of a record: the status of an
// issue, its priority, its size, a quarter. Taken from the Tasks prototype. "#" is the main tone,
// "o" the secondary one (38%, as Trame).

import { useEffect, useRef, useState, type SVGAttributes } from "react";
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
  // In review: three quarters filled (Linear's progression, in pixels): half for in progress, three
  // quarters for in review, full with its tick for done.
  review: [
    "....####....",
    "..##..####..",
    ".#....#####.",
    ".#....#####.",
    "#.....######",
    "#.....######",
    "############",
    "############",
    ".##########.",
    ".##########.",
    "..########..",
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
  // Canceled: the same disc as done, a cross through it.
  canceled: [
    "....####....",
    "..########..",
    ".##########.",
    ".##.####.##.",
    "####.##.####",
    "#####..#####",
    "#####..#####",
    "####.##.####",
    ".##.####.##.",
    ".##########.",
    "..########..",
    "....####....",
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

/** Linear's estimate triangle, in pixels: apex up, base down; the size fills it from the base. */
const inTri = (x: number, y: number) =>
  y >= 1 && y <= 10 && Math.abs(x - 5.5) <= 0.5 + (y - 1) * 0.5;
const triEdge = (x: number, y: number) =>
  inTri(x, y) && (!inTri(x - 1, y) || !inTri(x + 1, y) || !inTri(x, y - 1) || !inTri(x, y + 1));
const triangle = (level: number): Rows =>
  grid((x, y) => {
    if (!inTri(x, y)) return "";
    // no estimate: the outline dotted, the same on both sides
    if (level === 0) return triEdge(x, y) && (y + Math.min(x, 11 - x)) % 2 === 0 ? "o" : "";
    if (y >= 11 - level * 2) return "#";
    return triEdge(x, y) ? "o" : "";
  });

const SIZE: Record<SizeLevel, Rows> = {
  0: triangle(0),
  1: triangle(1),
  2: triangle(2),
  3: triangle(3),
  4: triangle(4),
  5: triangle(5),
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

/** The order a status walks through when it changes, as in Trame (fx.js, Trame.status). */
const WALK: ReadonlyArray<StatusKind> = ["backlog", "todo", "progress", "review", "done"];

/** Every cell that some status lights, so that one set of pixels can morph between them. */
const CELLS: ReadonlyArray<readonly [number, number]> = (() => {
  const on: Array<readonly [number, number]> = [];
  for (let y = 0; y < 12; y++)
    for (let x = 0; x < 12; x++)
      if (Object.values(STATUS).some((rows) => rows[y]?.[x] !== ".")) on.push([x, y]);
  return on;
})();

function cellOpacity(rows: Rows, x: number, y: number): number {
  const c = rows[y]?.[x];
  return c === "#" ? 1 : c === "o" ? 0.38 : 0;
}

/** The statuses shown one after the other to go from one status to another. */
export function statusWalk(from: StatusKind, to: StatusKind): StatusKind[] {
  const a = WALK.indexOf(from);
  const b = WALK.indexOf(to);
  if (from === to) return [];
  if (a < 0 || b < 0) return [to];
  const path: StatusKind[] = [];
  for (let k = a; k !== b;) {
    k += b > a ? 1 : -1;
    const next = WALK[k];
    if (next) path.push(next);
  }
  return path;
}

/** The pixels of done's tick: holes in the disc, from its start (left) to its tip (top right). */
const isTick = (x: number, y: number) =>
  STATUS.done[y]?.[x] === "." && STATUS.review[y]?.[x] === "#";

/** Where a pixel sits clockwise from twelve o'clock, 0 to 1: fills sweep with it, unfills against it. */
const turn = (x: number, y: number) => {
  const a = Math.atan2(x - 5.5, -(y - 5.5)) / (Math.PI * 2);
  return a < 0 ? a + 1 : a;
};

export interface StatusFrame {
  status: StatusKind;
  rows: Rows;
}

function chunks<T>(list: T[], parts: number): T[][] {
  const size = Math.max(1, Math.ceil(list.length / parts));
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/**
 * The frames of a change of status, pixel art in steps: between each pair of statuses on the walk,
 * the disc fills clockwise or unfills against the clock, and done's tick is drawn from its start to
 * its tip (or erased from its tip back to its start) after the fill, or before the unfill.
 */
export function statusFrames(from: StatusKind, to: StatusKind): StatusFrame[] {
  const walk = statusWalk(from, to);
  const per = walk.length > 2 ? 2 : 3;
  const frames: StatusFrame[] = [];
  let grid = STATUS[from].map((row) => row.split(""));
  let prev = from;
  for (const next of walk) {
    const target = STATUS[next];
    const changed = CELLS.filter(([x, y]) => grid[y]?.[x] !== target[y]?.[x]);
    const tick = changed.filter(([x, y]) => isTick(x, y));
    const rest = changed.filter(([x, y]) => !isTick(x, y));
    const darker = rest
      .filter(([x, y]) => (target[y]?.[x] ?? ".") === ".")
      .sort((p, q) => turn(q[0], q[1]) - turn(p[0], p[1]));
    const lighter = rest
      .filter(([x, y]) => (target[y]?.[x] ?? ".") !== ".")
      .sort((p, q) => turn(p[0], p[1]) - turn(q[0], q[1]));
    const sweep = [...darker, ...lighter];
    // erasing goes from the tip (right) back to the start; drawing from the start to the tip
    const tickOrder = tick.sort((p, q) => (prev === "done" ? q[0] - p[0] : p[0] - q[0]));
    // the tick keeps done's colour while it is erased; the disc keeps the colour it had while it
    // fills up to done, and turns green as the tick is drawn
    const phases: Array<[Array<readonly [number, number]>, StatusKind]> =
      prev === "done"
        ? [
            [tickOrder, prev],
            [sweep, next],
          ]
        : next === "done"
          ? [
              [sweep, prev],
              [tickOrder, next],
            ]
          : [[sweep, next]];
    for (const [phase, tone] of phases) {
      for (const chunk of chunks(phase, per)) {
        for (const [x, y] of chunk) {
          const row = grid[y];
          if (row) row[x] = target[y]?.[x] ?? ".";
        }
        frames.push({ status: tone, rows: grid.map((row) => row.join("")) });
      }
    }
    grid = target.map((row) => row.split(""));
    prev = next;
  }
  return frames;
}

/** One step of a change of status: short and even, a clack per frame. */
const FRAME_MS = 34;

/**
 * The status of an issue, in its colour: in progress amber, in review blue, done green.
 * When `status` changes, the glyph plays its change in pixel steps (statusFrames): the disc fills
 * or unfills, the tick is drawn or erased, through every status in between. No bounce at the end.
 * With reduced motion it changes at once.
 */
export function StatusGlyph({
  status,
  className,
  size = 12,
  ...rest
}: GlyphProps & { status: StatusKind }) {
  const [frame, setFrame] = useState<StatusFrame | null>(null);
  const last = useRef(status);
  useEffect(() => {
    const from = last.current;
    last.current = status;
    if (from === status) return;
    if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const frames = statusFrames(from, status);
    const timers: ReturnType<typeof setTimeout>[] = [];
    frames.forEach((f, i) => {
      timers.push(setTimeout(() => setFrame(f), i * FRAME_MS));
    });
    timers.push(setTimeout(() => setFrame(null), frames.length * FRAME_MS));
    return () => {
      for (const t of timers) clearTimeout(t);
      setFrame(null);
    };
  }, [status]);
  const shown = frame?.status ?? status;
  const rows = frame?.rows ?? STATUS[status];
  return (
    <svg
      data-slot="status-glyph"
      {...rest}
      className={cx("fg-glyph fg-status-glyph", `fg-st-${shown}`, className)}
      viewBox="0 0 12 12"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {CELLS.map(([x, y]) => {
        const o = cellOpacity(rows, x, y);
        return o ? (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={1}
            height={1}
            fill="currentColor"
            opacity={o}
          />
        ) : null;
      })}
    </svg>
  );
}

/**
 * The frames between two drawings of the same glyph, pixel art in steps: the pixels that go out
 * leave from the top, those that come in arrive from the base, left to right, in `parts` steps.
 */
export function sweepFrames(from: Rows, to: Rows, parts = 3): Rows[] {
  const cells: Array<readonly [number, number]> = [];
  for (let y = 0; y < 12; y++)
    for (let x = 0; x < 12; x++) if (from[y]?.[x] !== to[y]?.[x]) cells.push([x, y]);
  const weight = (c: string | undefined) => (c === "#" ? 2 : c === "o" ? 1 : 0);
  const out = cells
    .filter(([x, y]) => weight(to[y]?.[x]) < weight(from[y]?.[x]))
    .sort((p, q) => p[1] - q[1] || q[0] - p[0]);
  const into = cells
    .filter(([x, y]) => weight(to[y]?.[x]) >= weight(from[y]?.[x]))
    .sort((p, q) => q[1] - p[1] || p[0] - q[0]);
  const grid = from.map((row) => row.split(""));
  const frames: Rows[] = [];
  for (const phase of [out, into])
    for (const chunk of chunks(phase, parts)) {
      for (const [x, y] of chunk) {
        const row = grid[y];
        if (row) row[x] = to[y]?.[x] ?? ".";
      }
      frames.push(grid.map((row) => row.join("")));
    }
  return frames;
}

/** Plays `make(from, to)` one frame every FRAME_MS when `key` changes; null at rest. */
function useStepFrames<K, F>(key: K, make: (from: K, to: K) => F[]): F | null {
  const [frame, setFrame] = useState<F | null>(null);
  const last = useRef(key);
  useEffect(() => {
    const from = last.current;
    last.current = key;
    if (Object.is(from, key)) return;
    if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const frames = make(from, key);
    const timers = frames.map((f, i) => setTimeout(() => setFrame(() => f), i * FRAME_MS));
    timers.push(setTimeout(() => setFrame(null), frames.length * FRAME_MS));
    return () => {
      for (const t of timers) clearTimeout(t);
      setFrame(null);
    };
    // `make` is a pure table lookup: only the key starts a change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return frame;
}

const priorityFrames = (a: PriorityLevel, b: PriorityLevel) =>
  sweepFrames(PRIORITY[a], PRIORITY[b]);
const sizeFrames = (a: SizeLevel, b: SizeLevel) => sweepFrames(SIZE[a], SIZE[b]);

/** Priority bars; urgent is a filled square with an exclamation mark, in ink. */
export function PriorityGlyph({ level, ...rest }: GlyphProps & { level: PriorityLevel }) {
  const frame = useStepFrames(level, priorityFrames);
  return (
    <Glyph
      rows={frame ?? PRIORITY[level]}
      data-slot="priority-glyph"
      {...rest}
      className={cx(level === 1 ? "fg-pr-urgent" : "fg-pr", rest.className)}
    />
  );
}

/** An estimate: Linear's triangle, filled from its base as the size grows; a change fills or empties it in steps. */
export function SizeGlyph({ level, ...rest }: GlyphProps & { level: SizeLevel }) {
  const frame = useStepFrames(level, sizeFrames);
  return (
    <Glyph
      rows={frame ?? SIZE[level]}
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
