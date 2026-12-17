import { createHighlighter, type ThemeRegistration } from "shiki";

// Code in Trame's colours, read from the theme of the page (light or dark): names in ink, strings in
// --ok, numbers in --info, keywords and punctuation in the greys. Build time only.

const trame: ThemeRegistration = {
  name: "trame",
  type: "light",
  colors: { "editor.background": "transparent", "editor.foreground": "var(--ink-2)" },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "var(--ink-3)" },
    },
    {
      scope: ["keyword", "storage", "keyword.control", "storage.type", "storage.modifier"],
      settings: { foreground: "var(--ink-3)" },
    },
    { scope: ["string", "string.quoted"], settings: { foreground: "var(--ok)" } },
    // A command line reads in ink: its arguments are words, not strings.
    { scope: ["string.unquoted"], settings: { foreground: "var(--ink)" } },
    {
      scope: ["entity.name.tag", "support.class.component", "entity.name.function"],
      settings: { foreground: "var(--ink)" },
    },
    { scope: ["entity.other.attribute-name"], settings: { foreground: "var(--ink-2)" } },
    { scope: ["constant.numeric", "constant.language"], settings: { foreground: "var(--info)" } },
    { scope: ["punctuation", "meta.brace"], settings: { foreground: "var(--ink-3)" } },
    { scope: ["variable", "meta.definition.variable"], settings: { foreground: "var(--ink)" } },
  ],
};

const highlighter = await createHighlighter({
  themes: [trame],
  langs: ["tsx", "shellscript", "css", "jsonc"],
});

export function highlight(
  code: string,
  lang: "tsx" | "shellscript" | "css" | "jsonc" = "tsx",
): string {
  return highlighter.codeToHtml(code.trimEnd(), { lang, theme: "trame" });
}
