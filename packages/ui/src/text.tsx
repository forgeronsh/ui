// Text (UI-39): the type scale as a primitive. Until now the scale was only CSS classes
// (`text-body`, `text-small`...) in tokens.css; `Text` names a step and draws it on the right tag.
// No new token: `scale` maps to the existing `text-*` class.

import { part, type PartProps } from "./part";

/** The steps of the type scale, as in tokens.css (`text-<step>`). */
export type TextScale =
  | "pixel-hero"
  | "pixel-h2"
  | "pixel-h3"
  | "title-1"
  | "title-2"
  | "title-3"
  | "lead"
  | "body"
  | "small"
  | "caption"
  | "code"
  | "code-inline"
  | "eyebrow"
  | "bit";

export interface TextProps extends Omit<PartProps<"span">, "ref"> {
  /** The step of the scale. Default `body`. */
  scale?: TextScale;
  /** The tag drawn. Default `span`. */
  as?: "span" | "p" | "div" | "strong" | "em" | "code" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

/** Text on a step of the type scale. */
export function Text({ scale = "body", as = "span", ...rest }: TextProps) {
  return part(as, "text", `text-${scale}`, rest, { "data-scale": scale });
}
