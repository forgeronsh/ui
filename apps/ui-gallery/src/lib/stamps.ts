import data from "./stamps.json";

// A sample of the Stamps: the colour icons, 24 by 24 pixels, one character of a row per pixel.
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

/** A few of them: the whole set has its own site. */
export const stamps = data.stamps.map((s) => ({ id: s.id, name: s.name, paths: paths(s.rows) }));
