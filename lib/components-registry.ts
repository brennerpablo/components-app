import type { LucideIcon } from "lucide-react";
import { Activity, AreaChart as AreaChartIcon, BarChart2, BarChart3, BarChart4, BarChartHorizontal, CalendarDays, CalendarRange, ChartGantt, ChevronDown, GaugeCircle, Grid3X3, ListChecks, ListFilter, PanelTop, PieChart, Sheet, Sigma, Square, TableProperties, Tag } from "lucide-react";

export type ComponentEntry = {
  title: string;
  href: string;
  description: string;
  shortDescription: string;
  icon: LucideIcon;
  tags: string[];
};

export type ComponentSection = {
  title: string;
  compact?: boolean;
  horizontal?: boolean;
  components: ComponentEntry[];
};

export const COMPONENT_SECTIONS: ComponentSection[] = [
  {
    title: "Rich Components",
    components: [
      {
        title: "Data Table",
        href: "/data-table",
        description:
          "A powerful, feature-rich table with sorting, filtering, pagination, bulk editing, and drag-and-drop column reordering.",
        shortDescription: "Sortable, filterable data grid",
        icon: TableProperties,
        tags: ["TanStack Table", "Drag & Drop", "Filters"],
      },
      {
        title: "Data Table v2",
        href: "/data-table-v2",
        description:
          "A metadata-driven table with one filter grammar: a funnel on each header opens that column's card, applied filters sit in a strip of chips, and a panel edits them all, each Apply button counting the rows it will show. Search, multi-sort, totals, selection with bulk shortcuts, pinned columns, trees, details, sections, card grids and server pagination in one call.",
        shortDescription: "Metadata table with column filter cards",
        icon: ListFilter,
        tags: ["TanStack Table", "Filter chips", "Trees", "pt-BR"],
      },
      {
        title: "Data Grid",
        href: "/data-grid",
        description:
          "A virtualized, spreadsheet-style grid for very large datasets. Excel-style per-column filters, cell/row/column selection with clipboard copy and a right-click menu, drag-to-reorder and resize columns (double-click to autofit), user-driven frozen columns, find-in-grid, row density, undo/redo, saved views, CSV/XLSX export, and en/pt chrome.",
        shortDescription: "Virtualized spreadsheet grid",
        icon: Sheet,
        tags: ["Virtualized", "Excel-style", "Frozen columns", "Undo/redo"],
      },
      {
        title: "Editable Grid",
        href: "/editable-grid",
        description:
          "An Excel-like spreadsheet component for editing structured datasets. Supports typed cells (text, number, date, select, checkbox), readonly columns, keyboard navigation, and per-cell validation.",
        shortDescription: "Excel-like editable spreadsheet",
        icon: Grid3X3,
        tags: ["Spreadsheet", "Inline Edit", "Validation"],
      },
      {
        title: "Gantt",
        href: "/gantt",
        description:
          "A tree-and-timeline chart with a sticky column pane, collapsible group rows that roll their children into a summary track, overlapping bars packed into lanes, milestones, non-working shading, a now line, and scales from hourly to yearly.",
        shortDescription: "Tree + timeline scheduling chart",
        icon: ChartGantt,
        tags: ["Timeline", "date-fns", "Rollups"],
      },
      {
        title: "Formula Builder",
        href: "/formula-builder",
        description:
          "A drag-and-drop formula builder for composing expressions from variable blocks and math operators. Supports validation and controlled value.",
        shortDescription: "Drag & drop equation composer",
        icon: Sigma,
        tags: ["Drag & Drop", "Formula", "Interactive"],
      },
    ],
  },
  {
    title: "Data Visualization",
    horizontal: true,
    components: [
      {
        title: "StatusMap",
        href: "/status-map",
        description:
          "A grid-based status map that renders rows × dates cells, each colored by a status key. Useful for operational dashboards.",
        shortDescription: "Matrix of coloured status cells",
        icon: BarChart2,
        tags: ["StatusMap", "date-fns", "Dark Mode"],
      },
      {
        title: "Area Chart",
        href: "/charts/area-chart",
        description:
          "A responsive area chart with single and multi-series support, gradient/solid fill, stacked and percentage modes, and interactive legend.",
        shortDescription: "Multi-series area chart",
        icon: AreaChartIcon,
        tags: ["Recharts", "Tremor", "Interactive"],
      },
      {
        title: "Bar Chart",
        href: "/charts/bar-chart",
        description:
          "A responsive bar chart with vertical and horizontal layouts, stacked and percentage modes, interactive legend, and click events.",
        shortDescription: "Vertical & horizontal bar chart",
        icon: BarChart3,
        tags: ["Recharts", "Tremor", "Interactive"],
      },
      {
        title: "Donut Chart",
        href: "/charts/donut-chart",
        description:
          "A donut and pie chart for visualizing part-to-whole relationships. Supports center labels, click interactions, and custom tooltips.",
        shortDescription: "Donut & pie chart",
        icon: PieChart,
        tags: ["Recharts", "Tremor", "Interactive"],
      },
      {
        title: "Spark Area Chart",
        href: "/charts/spark-area-chart",
        description:
          "A compact decorative sparkline for stat cards and dense lists — no axes, legend, or tooltip. Gradient fill by default; fills its parent container.",
        shortDescription: "Sparkline for stat cards",
        icon: Activity,
        tags: ["Recharts", "Tremor", "Sparkline"],
      },
      {
        title: "Waterfall Chart",
        href: "/charts/waterfall-chart",
        description:
          "A waterfall chart explaining how a starting total becomes an ending total through additions and subtractions, with dashed connectors and sign-based colors.",
        shortDescription: "Total-to-total bridge chart",
        icon: BarChart4,
        tags: ["Recharts", "Interactive"],
      },
      {
        title: "Chart Card",
        href: "/charts/chart-card",
        description:
          "The card around every chart, with one place for each action: the title links to the detail screen and the last icon opens a window with the chart and a searchable, exportable table of its data.",
        shortDescription: "Card with title link and data window",
        icon: PanelTop,
        tags: ["Dialog", "Data table", "Export"],
      },
      {
        title: "Composition Bar",
        href: "/charts/composition-bar",
        description:
          "A single horizontal stacked bar showing how a total breaks down across categories, with an aligned legend of values and shares. Pure CSS — no charting library.",
        shortDescription: "Stacked share-of-total bar",
        icon: BarChartHorizontal,
        tags: ["Tremor", "No deps", "Interactive"],
      },
      {
        title: "Progress Bar",
        href: "/charts/progress-bar",
        description:
          "A Tremor-style horizontal progress bar with semantic color variants (default, neutral, success, warning, error), optional animation, and an optional label.",
        shortDescription: "Semantic progress indicator",
        icon: GaugeCircle,
        tags: ["Tremor", "Semantic", "Animation"],
      },
    ],
  },
  {
    title: "UI",
    compact: true,
    components: [
      {
        title: "Tabs",
        href: "/ui/tabs",
        description:
          "Accessible tabbed navigation with line and solid variants. Supports icons, disabled states, and keyboard navigation.",
        shortDescription: "Accessible tabbed navigation",
        icon: PanelTop,
        tags: ["Radix UI", "Line", "Solid"],
      },
      {
        title: "Badge",
        href: "/ui/badge",
        description:
          "A small label component for displaying status, categories, or counts. Five semantic variants with light and dark mode support.",
        shortDescription: "Semantic status label",
        icon: Tag,
        tags: ["Status", "Semantic", "Dark Mode"],
      },
      {
        title: "Select",
        href: "/ui/select",
        description:
          "A dropdown select component built on Radix UI Select. Supports groups, labels, separators, disabled states, and multiple sizes.",
        shortDescription: "Dropdown select input",
        icon: ChevronDown,
        tags: ["Radix UI", "Form", "Dropdown"],
      },
      {
        title: "MultiSelect",
        href: "/multi-select",
        description:
          "A multi-item select with checkboxes, search input, and chip display for selected values. Consumers render MultiSelectItem children; the component manages selection state internally.",
        shortDescription: "Multi-item select with chips",
        icon: ListChecks,
        tags: ["Command", "Popover", "Form"],
      },
      {
        title: "DatePicker",
        href: "/date-picker",
        description:
          "A date picker input with popover calendar. Supports single date, date range, and date + time selection modes with i18n.",
        shortDescription: "Date & time picker input",
        icon: CalendarDays,
        tags: ["react-day-picker", "date-fns", "Popover"],
      },
      {
        title: "MonthPicker",
        href: "/month-picker",
        description:
          "A year/month picker with popover. Select a year from a dropdown and a month from a button grid. Supports navigation arrows and i18n.",
        shortDescription: "Year & month picker input",
        icon: CalendarRange,
        tags: ["date-fns", "Popover", "Form"],
      },
      {
        title: "Card",
        href: "/ui/card",
        description:
          "A fundamental layout primitive for grouping content. Supports asChild for semantic HTML rendering. Tremor-inspired.",
        shortDescription: "Layout container primitive",
        icon: Square,
        tags: ["Layout", "Tremor", "asChild"],
      },
    ],
  },
];

export function isActiveRoute(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
