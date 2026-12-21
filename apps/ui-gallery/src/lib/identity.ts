import tokens from "../../../../assets/design-system/tokens.json";

// The Identity pages read the source of the tokens (assets/design-system/tokens.json), the same
// file packages/ui/tokens/tokens.css is generated from: what is shown is what ships.

export interface ColorToken {
  name: string;
  value: { dark: string; light: string };
  usage: string;
}

export interface PlainToken {
  name: string;
  value: string | { dark: string; light: string };
  usage: string;
}

export const colors = tokens.color.tokens as ColorToken[];
export const scales: Array<{ title: string; note?: string; tokens: PlainToken[] }> = [
  { title: "Spacing", tokens: tokens.spacing.tokens as PlainToken[] },
  { title: "Layout", tokens: tokens.layout.tokens as PlainToken[] },
  { title: "Corners", tokens: tokens.radius.tokens as PlainToken[] },
  { title: "Borders", tokens: tokens.border.tokens as PlainToken[] },
  { title: "Motion", note: tokens.motion.note, tokens: tokens.motion.tokens as PlainToken[] },
  { title: "Relief", note: tokens.shadow.note, tokens: tokens.shadow.tokens as PlainToken[] },
];
