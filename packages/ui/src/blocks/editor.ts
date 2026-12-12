// Blocks of the "editor chrome" group: the pure-UI pieces around any canvas-like or document editor
// (tool dock, style panels, shortcuts sheet). Nothing here imports an editor: they are driven by
// props and callbacks so any editor can adopt them. Each block lives in
// its own file next to this one; this barrel re-exports them.

export {
  EDITOR_CAPS,
  EDITOR_DASHES,
  EDITOR_FILL_PATTERNS,
  EDITOR_PATTERN_NAMES,
  editorDashArray,
  editorEntryKeys,
  editorGroupShortcuts,
  editorInkOn,
  editorOpacityText,
  editorPatternCells,
  editorPatternDensity,
  editorShortcutEntries,
} from "./editor-model";
export type {
  EditorCap,
  EditorDash,
  EditorShortcutEntry,
  EditorShortcutSection,
} from "./editor-model";
export {
  CanvasToolbar,
  CanvasToolbarRedo,
  CanvasToolbarSeparator,
  CanvasToolbarTool,
  CanvasToolbarTools,
  CanvasToolbarUndo,
} from "./editor-canvas-toolbar";
export type { CanvasToolbarProps, EditorTool, EditorToolVariant } from "./editor-canvas-toolbar";
export {
  FillPicker,
  FillPickerColor,
  FillPickerOpacity,
  FillPickerPatterns,
  FillPickerType,
  PatternSwatch,
  StrokePicker,
  StrokePickerCap,
  StrokePickerColor,
  StrokePickerDash,
  StrokePickerOpacity,
  StrokePickerPreview,
  StrokePickerWidth,
  StyleRow,
} from "./editor-style-pickers";
export type {
  EditorFill,
  EditorStroke,
  FillPickerProps,
  StrokeField,
  StrokePickerProps,
} from "./editor-style-pickers";
export {
  ShortcutsSheet,
  ShortcutsSheetContent,
  ShortcutsSheetFooter,
  ShortcutsSheetRow,
  ShortcutsSheetSearch,
  ShortcutsSheetSection,
  ShortcutsSheetSections,
} from "./editor-shortcuts-sheet";
export type { ShortcutsSheetContentProps, ShortcutsSheetProps } from "./editor-shortcuts-sheet";
