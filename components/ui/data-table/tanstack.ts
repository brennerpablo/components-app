import {
  type Cell as TanstackCell,
  type CellContext as TanstackCellContext,
  type CellData,
  type Column as TanstackColumn,
  type ColumnDef as TanstackColumnDef,
  columnFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  createExpandedRowModel,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  type FilterFn as TanstackFilterFn,
  filterFn_arrIncludes,
  filterFn_equals,
  filterFn_includesString,
  filterFn_inDateRange,
  filterFn_inNumberRange,
  filterFn_weakEquals,
  globalFilteringFeature,
  type Header as TanstackHeader,
  type HeaderContext as TanstackHeaderContext,
  type Row as TanstackRow,
  type RowData,
  rowExpandingFeature,
  type RowModel as TanstackRowModel,
  rowPaginationFeature,
  rowPinningFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  type SortFnOption as TanstackSortFnOption,
  type Table as TanstackTable,
  tableFeatures,
} from "@tanstack/react-table";
export const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowPinningFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    arrIncludes: filterFn_arrIncludes,
    equals: filterFn_equals,
    inDateRange: filterFn_inDateRange,
    inNumberRange: filterFn_inNumberRange,
    includesString: filterFn_includesString,
    weakEquals: filterFn_weakEquals,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

export type DataTableFeatures = typeof dataTableFeatures;

export type { RowData };

export type Cell<TData extends RowData, TValue extends CellData = CellData> = TanstackCell<
  DataTableFeatures,
  TData,
  TValue
>;
export type CellContext<TData extends RowData, TValue extends CellData = CellData> = TanstackCellContext<
  DataTableFeatures,
  TData,
  TValue
>;
export type Column<TData extends RowData, TValue extends CellData = CellData> = TanstackColumn<
  DataTableFeatures,
  TData,
  TValue
>;
export type ColumnDef<TData extends RowData, TValue extends CellData = CellData> = TanstackColumnDef<
  DataTableFeatures,
  TData,
  TValue
>;
export type FilterFn<TData extends RowData> = TanstackFilterFn<DataTableFeatures, TData>;
export type Header<TData extends RowData, TValue extends CellData = CellData> = TanstackHeader<
  DataTableFeatures,
  TData,
  TValue
>;
export type HeaderContext<TData extends RowData, TValue extends CellData = CellData> = TanstackHeaderContext<
  DataTableFeatures,
  TData,
  TValue
>;
export type Row<TData extends RowData> = TanstackRow<DataTableFeatures, TData>;
export type RowModel<TData extends RowData> = TanstackRowModel<DataTableFeatures, TData>;
export type SortFnOption<TData extends RowData> = TanstackSortFnOption<DataTableFeatures, TData>;
export type Table<TData extends RowData> = TanstackTable<DataTableFeatures, TData>;
