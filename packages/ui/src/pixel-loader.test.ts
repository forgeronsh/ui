import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PIXEL_LOADER_PATTERNS, PixelLoader, pixelLoaderCells } from "./pixel-loader";

describe("pixelLoaderCells", () => {
  it("gives every cell of an n by n grid a moment between 0 and 1", () => {
    for (const pattern of PIXEL_LOADER_PATTERNS) {
      for (const n of [3, 4, 5, 7]) {
        const cells = pixelLoaderCells(pattern, n);
        expect(cells).toHaveLength(n * n);
        const lit = cells.filter((d): d is number => d !== null);
        expect(lit.every((d) => d >= 0 && d <= 1)).toBe(true);
      }
    }
  });

  it("lights the centre of a wave first and leaves the centre of an orbit dark", () => {
    expect(pixelLoaderCells("wave", 3)[4]).toBe(0);
    expect(pixelLoaderCells("orbit", 3)[4]).toBeNull();
    expect(pixelLoaderCells("radar", 5)[12]).toBeNull();
  });

  it("walks a snake row by row, turning at each end", () => {
    const cells = pixelLoaderCells("snake", 3);
    expect(cells.slice(0, 3)).toEqual([0, 0.111, 0.222]);
    expect(cells.slice(3, 6)).toEqual([0.556, 0.444, 0.333]);
  });

  it("keeps the grid between 2 and 9 cells a side", () => {
    expect(pixelLoaderCells("wave", 1)).toHaveLength(4);
    expect(pixelLoaderCells("wave", 20)).toHaveLength(81);
  });
});

describe("PixelLoader", () => {
  it("is decorative without a label and a status with one", () => {
    expect(renderToStaticMarkup(h(PixelLoader))).toContain('aria-hidden="true"');
    const out = renderToStaticMarkup(h(PixelLoader, { label: "Loading", cells: 5, size: "lg" }));
    expect(out).toContain('role="status"');
    expect(out).toContain('aria-label="Loading"');
    expect(out).toContain('class="fg-pxl fg-pxl-lg"');
    expect(out.match(/<i /g)).toHaveLength(25);
  });
});
