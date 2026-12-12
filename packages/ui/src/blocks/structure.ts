// What is left of the "structure" group: `Tree` and `DiffView` are primitives (src/tree.tsx,
// src/diff.tsx) and `InlineComments` is a conversation block; their names stay exported from here.

export { Tree } from "../tree";
export type { TreeMove, TreeNode, TreeProps, TreeRowState } from "../tree";
export { InlineComments, inlineCommentAnchorTop } from "./conversation-comments";
export type {
  InlineComment,
  InlineCommentsProps,
  InlineThread,
  InlineThreadFilter,
} from "./conversation-comments";
export { DiffView, FieldDiff, VersionCompare } from "../diff";
export type {
  CompareVersion,
  DiffMode,
  DiffViewProps,
  FieldDiffProps,
  VersionCompareProps,
} from "../diff";
export {
  structureDescendants,
  structureDiffFields,
  structureDiffRows,
  structureDiffSeq,
  structureDiffStats,
  structureDiffWords,
  structureDropPlacement,
  structureDropZone,
  structureFilter,
  structureFind,
  structureFlatten,
  structureFormatValue,
  structureHighlight,
  structureIds,
  structureLayoutThreads,
  structureMove,
  structurePath,
  structureRebaseAnchor,
  structureShift,
  structureSplitRows,
  structureToggle,
  structureTokens,
} from "./structure-model";
export type {
  StructureAnchor,
  StructureDiffOp,
  StructureDiffOptions,
  StructureDiffPiece,
  StructureDiffRow,
  StructureDropZone,
  StructureEdit,
  StructureFieldChange,
  StructureFieldStatus,
  StructureFilterResult,
  StructurePlacement,
  StructureRow,
  StructureSegment,
  StructureShift,
  StructureSplitRow,
  StructureThreadBox,
  StructureTreeLike,
} from "./structure-model";
