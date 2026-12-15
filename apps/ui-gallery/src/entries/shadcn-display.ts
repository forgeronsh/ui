import type { Atom } from "../types";

/** Gallery entries of the shadcn components new in the "display" group (D-156). */
export const entries: ReadonlyArray<Atom> = [
  {
    slug: "card",
    name: "Card",
    summary: "A framed block with a header, a body and a footer, as shadcn composes it.",
    imports: [
      "Card",
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardAction",
      "CardContent",
      "CardFooter",
    ],
    props: [
      {
        name: "size (Card)",
        type: `"default" | "sm"`,
        default: `"default"`,
        description: "Tighter padding with sm.",
      },
      {
        name: "parts",
        type: "CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter",
        description:
          "Compose them in that order; CardAction sits at the top right of the header. Every part takes className and div props.",
      },
    ],
  },
  {
    slug: "alert",
    name: "Alert",
    summary:
      "Trame's alert: a slab tinted in its hue, in the flow of the page. The bold first words say what happened.",
    imports: ["Alert", "AlertTitle", "AlertDescription"],
    props: [
      {
        name: "tone",
        type: `"info" | "success" | "warning" | "danger" | "neutral"`,
        default: `"info"`,
        description: "The hue and the icon. Warning and danger are announced at once.",
      },
      { name: "title", type: "ReactNode", description: "The bold first words." },
      { name: "icon", type: "IconDefinition | null", description: "Replaces the tone's icon." },
      {
        name: "parts",
        type: "AlertTitle, AlertDescription",
        description: "The bold words and the rest of the sentence, in place of title.",
      },
    ],
  },
];
