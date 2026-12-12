// Blocks of the "dashboard" group: the grid of widgets and the frame around one (the charts
// themselves live in charts/). App-agnostic: nothing here knows what is measured. Each block lives in its own file next to this one; this barrel re-exports them.

export {
  DASHBOARD_COLUMNS,
  dashboardBoxText,
  dashboardClampBox,
  dashboardCollides,
  dashboardCompact,
  dashboardDragBox,
  dashboardKeyBox,
  dashboardNextSlot,
  dashboardPlace,
  dashboardRows,
  dashboardSameLayout,
  dashboardStackOrder,
  dashboardSync,
} from "./dashboard-model";
export type {
  DashboardMetrics,
  DashboardPlaceOptions,
  DashboardSyncOptions,
  WidgetLayout,
  WidgetLimits,
} from "./dashboard-model";
export {
  useWidgetFrame,
  WidgetFrame,
  WidgetFrameBody,
  WidgetFrameContent,
  WidgetFrameExpand,
  WidgetFrameFooter,
  WidgetFrameGrip,
  WidgetFrameHeader,
  WidgetFrameMenu,
  WidgetFrameSubtitle,
  WidgetFrameTitle,
  WidgetFrameTitles,
  WidgetFrameTools,
} from "./dashboard-widget-frame";
export type { WidgetFrameProps } from "./dashboard-widget-frame";
export {
  useWidgetGrid,
  WidgetGrid,
  WidgetGridCanvas,
  WidgetGridContent,
  WidgetGridEditBar,
  WidgetGridGrab,
  WidgetGridItem,
  WidgetGridRemove,
  WidgetGridResize,
  WidgetGridStatus,
} from "./dashboard-widget-grid";
export type {
  DashboardWidget,
  WidgetGridCanvasProps,
  WidgetGridItemProps,
  WidgetGridProps,
} from "./dashboard-widget-grid";
