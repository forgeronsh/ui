import { PIXEL_LOADER_PATTERNS, PixelLoader } from "@forgeron/ui";

export default function Patterns() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, auto)", gap: "18px 26px" }}>
      {PIXEL_LOADER_PATTERNS.map((pattern) => (
        <div key={pattern} style={{ display: "grid", justifyItems: "center", gap: 8 }}>
          <PixelLoader pattern={pattern} cells={5} size="lg" />
          <span className="text-caption">{pattern}</span>
        </div>
      ))}
    </div>
  );
}
