// The pure part of what is left of the "structure" group: the tree and diff helpers (re-exported
// from their primitives) and the anchoring of comment threads. No React, no DOM.

/* ------------------------------------------------------------------------------- tree */

// The tree helpers are generic: they live with the Tree primitive and are re-exported here.
export {
  structureDescendants,
  structureDropPlacement,
  structureDropZone,
  structureFilter,
  structureFind,
  structureFlatten,
  structureHighlight,
  structureIds,
  structureMove,
  structurePath,
  structureShift,
  structureToggle,
} from "../tree-items-model";
export type {
  StructureDropZone,
  StructureFilterResult,
  StructurePlacement,
  StructureRow,
  StructureSegment,
  StructureShift,
  StructureTreeLike,
} from "../tree-items-model";

/* ------------------------------------------------------------------- comment anchors */

export type StructureAnchor =
  | { kind: "block"; blockId: string }
  | {
      kind: "range";
      blockId: string;
      /** Character offsets in the block's text, `end` excluded. */
      start: number;
      end: number;
      /** The words commented, kept to say what the thread is about. */
      quote?: string;
    };

/** A text edit: `remove` characters from `at` are replaced by `insert` characters. */
export interface StructureEdit {
  blockId: string;
  at: number;
  remove: number;
  insert: number;
}

/**
 * The anchor after an edit of the text. A block anchor never moves. A range moves with the text
 * before it, grows or shrinks with an edit inside it, and is lost (null) when the edit covers all
 * of it.
 */
export function structureRebaseAnchor(
  anchor: StructureAnchor,
  edit: StructureEdit,
): StructureAnchor | null {
  if (anchor.kind === "block" || anchor.blockId !== edit.blockId) return anchor;
  const { at, remove, insert } = edit;
  const delta = insert - remove;
  const cut = at + remove;
  let { start, end } = anchor;
  if (cut <= start) {
    // Before the range, or an insertion at its very start.
    start += delta;
    end += delta;
  } else if (at >= end) {
    // After it, or an insertion at its very end.
  } else if (at <= start && cut >= end) {
    return null;
  } else if (at <= start) {
    // Eats the beginning: what is left starts after the new text.
    start = at + insert;
    end += delta;
  } else if (cut >= end) {
    // Eats the end.
    end = at;
  } else {
    end += delta;
  }
  if (end <= start) return null;
  return { ...anchor, start, end };
}

export interface StructureThreadBox {
  id: string;
  /** Where its anchor is, px from the top of the margin. */
  top: number;
  height: number;
}

/**
 * The tops of the thread cards in the margin: each at its anchor, pushed down by the one above so
 * they never overlap. The `activeId` card stays on its anchor and the others make room around it.
 */
export function structureLayoutThreads(
  boxes: ReadonlyArray<StructureThreadBox>,
  gap = 8,
  activeId?: string | null,
): Map<string, number> {
  const sorted = boxes
    .map((b, order) => ({ ...b, order }))
    .sort((a, b) => a.top - b.top || a.order - b.order);
  const tops = sorted.map((b) => b.top);
  const k = activeId ? sorted.findIndex((b) => b.id === activeId) : -1;
  if (k >= 0)
    for (let i = k - 1; i >= 0; i--)
      tops[i] = Math.min(tops[i]!, tops[i + 1]! - gap - sorted[i]!.height);
  for (let i = 0; i < sorted.length; i++) {
    const floor = i === 0 ? 0 : tops[i - 1]! + sorted[i - 1]!.height + gap;
    tops[i] = Math.max(tops[i]!, floor);
  }
  return new Map(sorted.map((b, i) => [b.id, tops[i]!]));
}

/* -------------------------------------------------------------------------------- diff */

// The diff is generic: it lives with the Diff primitive and is re-exported here.
export {
  structureDiffFields,
  structureDiffRows,
  structureDiffSeq,
  structureDiffStats,
  structureDiffWords,
  structureFormatValue,
  structureSplitRows,
  structureTokens,
} from "../diff-model";
export type {
  StructureDiffOp,
  StructureDiffOptions,
  StructureDiffPiece,
  StructureDiffRow,
  StructureFieldChange,
  StructureFieldStatus,
  StructureSplitRow,
} from "../diff-model";
