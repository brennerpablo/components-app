import "@tanstack/react-table"

import type { CellContext, CellData, HeaderContext, RowData, TableFeatures } from "@tanstack/react-table"
import type { ReactNode } from "react"

declare module "@tanstack/react-table" {
   
  interface ColumnMeta<
    TFeatures extends TableFeatures,
    TData extends RowData,
    TValue extends CellData = CellData,
  > {
    className?: string
    displayName: string
    filterOnly?: boolean
    /** The metadata column's renderers, called by the stable cell/header of `columnBuilder`. */
    renderCell?: (props: CellContext<TFeatures, TData, TValue>) => ReactNode
    renderHeader?: (props: HeaderContext<TFeatures, TData, TValue>) => ReactNode
  }
}
