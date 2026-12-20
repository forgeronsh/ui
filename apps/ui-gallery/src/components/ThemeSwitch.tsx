const THEMES = [
  { v: "system", label: "System" },
  { v: "light", label: "Light" },
  { v: "dark", label: "Dark" },
];

/** The theme control of the foot. Static markup: `lib/view.ts` wires the buttons (`#theme button`). */
export function ThemeSwitch() {
  return (
    <div className="fg-seg fg-seg-sm" id="theme" role="group" aria-label="Theme">
      {THEMES.map((t) => (
        <button
          key={t.v}
          type="button"
          className="fg-seg-item"
          data-v={t.v}
          aria-pressed={t.v === "system"}
          data-pressed={t.v === "system" ? "" : undefined}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
