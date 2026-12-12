import { describe, expect, it } from "vitest";
import { parseRecipientText, parseConversationInline } from "./blocks/conversation-model.js";
import { editorParseZoom } from "./blocks/editor-model.js";
import { parseMinutes } from "./blocks/time-model.js";
import { structureSlug } from "./blocks/structure-model.js";
import { parseMentions, conversationPlainText } from "./composer-model.js";
import { findTokens } from "./template-model.js";
import { parseNumber } from "./numbers.js";
import { highlightJson } from "./json-view.js";

/** Inputs that made the old patterns backtrack: each must stay fast. */
const big = 50_000;
const fast = (run: () => unknown) => {
  const start = performance.now();
  run();
  expect(performance.now() - start).toBeLessThan(1000);
};

describe("patterns that do not backtrack", () => {
  it("reads recipients", () => {
    expect(parseRecipientText('"Léa Martin" <lea@example.com>, bob@example.com')).toEqual([
      { value: "lea@example.com", name: "Léa Martin", valid: true },
      { value: "bob@example.com", valid: true },
    ]);
    expect(parseRecipientText("Ann <ann@example.com>")[0]).toMatchObject({ name: "Ann" });
    expect(parseRecipientText("<a@b.co>")[0]).toMatchObject({ value: "a@b.co" });
    fast(() => parseRecipientText(`${" ".repeat(big)}x <`));
  });

  it("reads inline text and mentions", () => {
    expect(parseConversationInline("see https://a.b/c.),")).toContainEqual({
      kind: "link",
      href: "https://a.b/c",
      text: "https://a.b/c",
    });
    expect(parseMentions("hi @[Léa](u1) and #[Fix](t2)")).toHaveLength(2);
    expect(conversationPlainText("@[Léa](u1)")).toBe("@Léa");
    fast(() => parseConversationInline("@[".repeat(big)));
    fast(() => parseConversationInline("@[a](".repeat(big)));
    fast(() => parseMentions("#[".repeat(big)));
    fast(() => parseConversationInline(`https://a${".".repeat(big)}x`));
  });

  it("reads zoom, minutes, numbers and slugs", () => {
    expect(editorParseZoom("150%")).toBe(1.5);
    expect(editorParseZoom("1,5")).toBe(0.015);
    expect(editorParseZoom("1%%")).toBeNull();
    expect(editorParseZoom("5.")).toBeNull();
    expect(parseMinutes("1h30")).toBe(90);
    expect(parseMinutes("1h 5 min")).toBe(65);
    expect(parseMinutes("2 h")).toBe(120);
    expect(parseNumber("-12.5", "en")).toBe(-12.5);
    expect(parseNumber("-", "en")).toBeNull();
    expect(structureSlug("  --Hello, World!--  ")).toBe("hello-world");
    fast(() => parseMinutes(`1h${" ".repeat(big)}x`));
    fast(() => parseNumber(`${"1".repeat(big)}x`, "en"));
    fast(() => structureSlug("-".repeat(big)));
    fast(() => editorParseZoom(`${"1".repeat(big)}x`));
  });

  it("reads template tokens", () => {
    expect(findTokens("a {{  user.name }} b")).toEqual([{ from: 2, to: 18, path: "user.name" }]);
    fast(() => findTokens(`{{${" ".repeat(big)}`));
  });

  it("highlights JSON", () => {
    const html = (nodes: unknown[]) => JSON.stringify(nodes);
    expect(html(highlightJson('{"a": 1, "b": "x", "c": true, "d": null}'))).toContain("fg-json-k");
    expect(highlightJson('"a\\"b"')).toHaveLength(1);
    fast(() => highlightJson('"\\"'.repeat(big)));
    fast(() => highlightJson("1".repeat(big) + "x"));
  });
});
