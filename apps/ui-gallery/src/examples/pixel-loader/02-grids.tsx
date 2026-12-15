import { PixelLoader } from "@forgeron/ui";

export default function Grids() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <PixelLoader pattern="orbit" cells={3} size="xl" />
      <PixelLoader pattern="spiral" cells={4} size="xl" />
      <PixelLoader pattern="radar" cells={5} size="xl" />
      <PixelLoader pattern="rain" cells={7} size="xl" />
    </div>
  );
}
