"use client"

import * as React from "react"

export type ChartDataKind = "series" | "composition" | "pie"

export type ChartData = {
  kind: ChartDataKind
  rows: readonly Record<string, unknown>[]
  /** Key in each row that holds its label. */
  index: string
  indexTitle?: string
  /** Keys in each row that hold the numbers. */
  series: readonly string[]
  format: (value: number) => string
}

export type RegisterChartData = (id: string, data: ChartData | null) => void

const ChartDataContext = React.createContext<RegisterChartData | null>(null)

export const ChartDataProvider = ChartDataContext.Provider

/**
 * Hands the chart's data to the card around it, which uses it to offer the
 * expand button and to build the data table. A no-op outside a `ChartCard`.
 */
export function useRegisterChartData({ kind, rows, index, indexTitle, series, format }: ChartData) {
  const register = React.useContext(ChartDataContext)
  const id = React.useId()
  const seriesKey = series.join("\u0000")

  React.useEffect(() => {
    if (!register) return
    const names = seriesKey ? seriesKey.split("\u0000") : []
    const empty = rows.length === 0 || names.length === 0
    register(id, empty ? null : { kind, rows, index, indexTitle, series: names, format })
  }, [register, id, kind, rows, index, indexTitle, seriesKey, format])

  React.useEffect(() => () => register?.(id, null), [register, id])
}
