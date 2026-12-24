"use client"

import * as React from "react"

import type { ChartData } from "@/components/charts/utils/chartData"
import { buildChartTable, type ChartTableRow, fullValue } from "@/components/charts/utils/chartTable"
import { DataTableV2, type DataTableV2Column } from "@/components/ui/data-table-v2"

import type { ChartCardLabels } from "./labels"

const percent = (value: number) => `${(value * 100).toFixed(2)}%`

export function ChartDataTable({
  title,
  data,
  format = data.format,
  labels,
}: {
  title: string
  data: ChartData
  format?: (value: number) => string
  labels: ChartCardLabels
}) {
  const table = React.useMemo(() => buildChartTable(data), [data])
  const columns = React.useMemo<DataTableV2Column<ChartTableRow>[]>(() => {
    const temporal = table.axis !== "text"
    const write = (value: unknown) => (value == null ? "—" : fullValue(Number(value), format))
    const single = data.kind !== "series"
    return [
      {
        columnId: "order",
        title: data.indexTitle ?? { date: labels.date, month: labels.month, text: labels.item }[table.axis],
        type: temporal ? "date" : "text",
        sortable: true,
        filters: temporal ? { date: true } : { text: true },
        cell: ({ row }) => row.original.label,
      },
      ...data.series.map(
        (name, i): DataTableV2Column<ChartTableRow> => ({
          columnId: `s${i}`,
          title: single ? labels.value : name,
          type: "number",
          sortable: true,
          formatter: write,
        }),
      ),
      ...(single
        ? [
            {
              columnId: "share",
              title: labels.share,
              type: "number",
              sortable: true,
              formatter: (value) => (value == null ? "—" : percent(Number(value))),
            } satisfies DataTableV2Column<ChartTableRow>,
          ]
        : []),
    ]
  }, [data, format, labels, table.axis])

  return (
    <DataTableV2<ChartTableRow>
      columnsMetadata={columns}
      data={table.rows}
      getRowId={(row) => row.id}
      tableName={title}
      density="compact"
      pageSize={10}
      enableColumnOptions={false}
      enableExport
    />
  )
}
