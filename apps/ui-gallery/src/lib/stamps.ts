import data from "./stamps.json";

// The Stamps: the colour icons, 24 by 24 pixels, one character of a row per pixel.
const palette = data.palette as Record<string, string>;

/** One path per colour, whole pixels only. */
function paths(rows: string[]): Array<[fill: string, d: string]> {
  const d: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const c = row.charAt(x);
      let n = 1;
      while (row.charAt(x + n) === c) n++;
      if (c !== ".") d[c] = `${d[c] ?? ""}M${x} ${y}h${n}v1h-${n}z`;
      x += n;
    }
  });
  return Object.entries(d).map(([c, path]) => [palette[c] ?? "currentColor", path]);
}

export const families = [...new Set(data.stamps.map((s) => s.group))].map((name) => ({
  name,
  stamps: data.stamps
    .filter((s) => s.group === name)
    .map((s) => ({ id: s.id, name: s.name, paths: paths(s.rows) })),
}));
