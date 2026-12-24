import { ReactNode } from "react"

import type { CellContext, HeaderContext, RowData } from "@/components/ui/data-table/tanstack"

export function resolveAccentColor(accentColor?: string): string {
  if (!accentColor) return "var(--color-zinc-800)";
  if (
    accentColor.startsWith("#") ||
    accentColor.startsWith("rgb") ||
    accentColor.startsWith("hsl")
  ) {
    return accentColor;
  }
  return `var(--color-${accentColor})`;
}

export type OptionItem = {
  value: string
  label: string
}

export type FilterConfig = {
  text?: boolean                                     // debounced text search input
  textColumns?: string[]                             // additional data field keys searched alongside the primary column (supports fields not declared as columns)
  select?: boolean                                   // single-value dropdown filter
  checkbox?: boolean                                 // multi-value checkbox filter (checkboxIncludesSomeFilterFn)
  checkboxSearch?: boolean | { multiple?: boolean }  // checkbox list with search; multiple defaults to true
  number?: boolean                                   // condition + value filter (only for type "number")
  percentage?: boolean                               // min/max range slider filter (0–100)
  date?: boolean                                     // date range calendar filter (start/end dates)
  dateSingle?: boolean                               // single-date calendar filter; with inferOptions/options only dates present in the data are selectable
}

export type ColumnType = "text" | "number" | "date"

type ColumnTypeMap = { text: string; number: number; date: Date }

export type InferRowType<T extends readonly ColumnMetadata[]> = {
  [K in T[number] as K["columnId"]]: K["type"] extends keyof ColumnTypeMap
    ? ColumnTypeMap[K["type"]]
    : unknown
}

export type ColumnMetadata<TData extends RowData = Record<string, unknown>> = {
  columnId: keyof TData & string
  title: string
  subtitle?: string
  description?: string
  type: ColumnType
  sortable?: boolean
  hideable?: boolean
  /**
   * Filter choices. Alone, this is the whole list. Combined with `inferOptions`
   * it degrades to a label dictionary: the list still comes from the data, and
   * each value shows the matching label — falling back to the raw value — so an
   * incomplete dictionary loses no rows.
   */
  options?: OptionItem[]
  /** Derive the filter choices from the values present in the data. */
  inferOptions?: boolean
  filters?: FilterConfig
  /** Filter-only column: hidden from table and column options menu, but filter still shows in toolbar. */
  filterOnly?: boolean
  aligned?: "left" | "center" | "right"
  /** Classes aplicadas ao `<th>` e `<td>` desta coluna (ex.: `max-w-*`, `whitespace-normal`). */
  columnClassName?: string
  formatter?: (value: unknown) => ReactNode
  filterValueFormatter?: (value: number) => string
  cell?: (props: CellContext<TData, unknown>) => ReactNode
  header?: (props: HeaderContext<TData, unknown>) => ReactNode
}
