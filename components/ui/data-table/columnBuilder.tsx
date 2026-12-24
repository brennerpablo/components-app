"use client"

import type { ReactNode } from "react"

import type { CellContext, ColumnDef, FilterFn, HeaderContext, Row, RowData } from "@/components/ui/data-table/tanstack"
import { cn } from "@/lib/utils"

import { DataTableColumnHeader } from "./DataTableColumnHeader"
import type { ConditionFilter, DateRangeFilter, PercentageRangeFilter } from "./DataTableFilter"
import { ColumnMetadata } from "./types"

/**
 * Label dictionary for `inferOptions`. The values offered by an inferred filter
 * always come from the data — never from this map — so a value the caller did
 * not foresee (a legacy spelling, a new enum member) still gets an entry and no
 * row becomes unfilterable. Declared `options` only supply the display label;
 * anything missing falls back to the raw value, which is what the column showed
 * before a dictionary was passed.
 */
export function buildOptionLabelLookup<TData extends RowData>(
  col: ColumnMetadata<TData>,
): (value: string) => string {
  if (!col.options?.length) return (value) => value;
  const labels = new Map(col.options.map((o) => [o.value, o.label]));
  return (value) => labels.get(value) ?? value;
}

export function percentageRangeFilterFn<TData extends RowData>(
  row: Row<TData>,
  columnId: string,
  filterValue: PercentageRangeFilter,
): boolean {
  const value = row.getValue(columnId) as number
  const [min, max] = filterValue
  return value >= min && value <= max
}

/** Checkbox filter for a text cell or a list cell. Empty cells match the `""` option. */
export function checkboxIncludesSomeFilterFn<TData extends RowData>(
  row: Row<TData>,
  columnId: string,
  filterValue: string[],
): boolean {
  if (!filterValue?.length) return true
  const value = row.getValue(columnId)
  const values = Array.isArray(value) ? value : [value]
  return values.some((item) => filterValue.includes(String(item ?? "")))
}

export function numberConditionFilterFn<TData extends RowData>(
  row: Row<TData>,
  columnId: string,
  filterValue: ConditionFilter,
): boolean {
  const value = row.getValue(columnId) as number
  const [min, max] = filterValue.value as [number, number]

  switch (filterValue.condition) {
    case "is-equal-to":
      return value == min
    case "is-between":
      return value >= min && value <= max
    case "is-greater-than":
      return value > min
    case "is-less-than":
      return value < min
    default:
      return true
  }
}

export function parseDateValue(raw: unknown): Date | null {
  if (raw instanceof Date) return raw
  if (typeof raw !== "string") return null
  // DD/MM/YYYY or DD/MM/YYYY HH:mm
  const ddmmyyyy = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})/)
  if (ddmmyyyy) return new Date(+ddmmyyyy[3], +ddmmyyyy[2] - 1, +ddmmyyyy[1])
  // Date-only ISO (YYYY-MM-DD) as local midnight — new Date(raw) would parse it as
  // UTC and mismatch the local-midnight bounds coming from the calendar picker
  const isoDateOnly = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (isoDateOnly) return new Date(+isoDateOnly[1], +isoDateOnly[2] - 1, +isoDateOnly[3])
  const d = new Date(raw)
  return isNaN(d.getTime()) ? null : d
}

export function dateRangeFilterFn<TData extends RowData>(
  row: Row<TData>,
  columnId: string,
  filterValue: DateRangeFilter,
): boolean {
  const date = parseDateValue(row.getValue(columnId))
  if (!date) return true
  const { from, to } = filterValue
  if (from && date < from) return false
  if (to) {
    const endOfDay = new Date(to)
    endOfDay.setHours(23, 59, 59, 999)
    if (date > endOfDay) return false
  }
  return true
}

export function dateSingleFilterFn<TData extends RowData>(
  row: Row<TData>,
  columnId: string,
  filterValue: Date | undefined,
): boolean {
  if (!(filterValue instanceof Date)) return true
  const date = parseDateValue(row.getValue(columnId))
  if (!date) return true
  return (
    date.getFullYear() === filterValue.getFullYear() &&
    date.getMonth() === filterValue.getMonth() &&
    date.getDate() === filterValue.getDate()
  )
}

export function createMultiColumnTextFilterFn<TData extends RowData>(extraColumnIds: string[]): FilterFn<TData> {
  const filterFn: FilterFn<TData> = (row: Row<TData>, columnId: string, filterValue: string) => {
    if (!filterValue) return true
    const needle = filterValue.toLowerCase()
    const data = row.original as Record<string, unknown>
    return [columnId, ...extraColumnIds].some((id) =>
      String(data[id] ?? "").toLowerCase().includes(needle)
    )
  }
  filterFn.autoRemove = (val) => !val
  return filterFn
}

/**
 * The cell and the header of every metadata column are these two components;
 * the column's own renderer travels in `meta`. flexRender mounts a function
 * renderer as a component, so a renderer rebuilt with the metadata — an inline
 * `cell` in a useMemo with a volatile dependency, or the default renderer
 * below, a new closure on every build — was a new component TYPE, and React
 * unmounted and remounted every cell of the column (with any chart inside it).
 * With one stable type the cell re-renders in place and reads the newest
 * renderer from `meta`.
 *
 * The renderer is CALLED, not mounted, so it must not call a hook in its own
 * body. A cell that needs a hook returns a component element instead.
 */
function MetadataCell<TData extends RowData>(props: CellContext<TData, unknown>): ReactNode {
  return props.column.columnDef.meta?.renderCell?.(props) ?? null
}

function MetadataHeader<TData extends RowData>(props: HeaderContext<TData, unknown>): ReactNode {
  return props.column.columnDef.meta?.renderHeader?.(props) ?? null
}

export function buildColumnsFromMetadata<TData extends RowData>(
  metadata: readonly ColumnMetadata<TData>[],
): ColumnDef<TData>[] {
  return metadata.map((col) => {
    const colDef: ColumnDef<TData> = {
      id: col.columnId,
      accessorKey: col.columnId,
      enableSorting: col.sortable ?? false,
      enableHiding: col.filterOnly ? false : (col.hideable ?? true),
      meta: {
        displayName: col.title,
        filterOnly: col.filterOnly,
        className: cn(
          col.aligned === "right" && "text-right",
          col.aligned === "center" && "text-center",
          col.aligned === "left" && "text-left",
          col.columnClassName,
        ),
        renderHeader: col.header
          ? col.header
          : ({ column }) => (
              <DataTableColumnHeader column={column} title={col.title} subtitle={col.subtitle} description={col.description} />
            ),
        renderCell: col.cell
          ? col.cell
          : ({ getValue }) => {
              const value = getValue()
              if (col.formatter) return col.formatter(value)
              return String(value ?? "")
            },
      },
      header: MetadataHeader,
      cell: MetadataCell,
    }

    if (col.filters?.number) {
      colDef.filterFn = numberConditionFilterFn
    } else if (col.filters?.checkbox || col.filters?.checkboxSearch) {
      colDef.filterFn = checkboxIncludesSomeFilterFn
    } else if (col.filters?.percentage) {
      colDef.filterFn = percentageRangeFilterFn
    } else if (col.filters?.date) {
      colDef.filterFn = dateRangeFilterFn
    } else if (col.filters?.dateSingle) {
      colDef.filterFn = dateSingleFilterFn
    } else if (col.filters?.text && col.filters.textColumns?.length) {
      colDef.filterFn = createMultiColumnTextFilterFn<TData>(col.filters.textColumns)
    }

    return colDef
  })
}
