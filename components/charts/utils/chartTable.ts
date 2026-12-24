import type { ChartData } from "./chartData"

export type ChartTableRow = {
  id: string
  label: string
  /** ISO date when the label reads as one, so the column sorts in time. */
  order: string
  share: number | null
  [series: `s${number}`]: number | null
}

export type ChartTable = {
  axis: "date" | "month" | "text"
  rows: ChartTableRow[]
}

const MONTHS = [
  ["january", "janeiro"],
  ["february", "fevereiro"],
  ["march", "março"],
  ["april", "abril"],
  ["may", "maio"],
  ["june", "junho"],
  ["july", "julho"],
  ["august", "agosto"],
  ["september", "setembro"],
  ["october", "outubro"],
  ["november", "novembro"],
  ["december", "dezembro"],
]

const isMonth = (month: string) => Number(month) >= 1 && Number(month) <= 12

/**
 * Reads ISO dates (`2026-03-31`, `2026-03`) and month names with a year
 * (`Mar 26`, `mar/2026`). Slashed numeric dates are left as text: `03/04/2026`
 * is a different day in each locale.
 */
function readLabel(label: string): { axis: "date" | "month"; iso: string } | null {
  const text = label.trim().toLowerCase()

  const iso = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(text)
  if (iso && isMonth(iso[2])) return iso[3] ? { axis: "date", iso: text } : { axis: "month", iso: `${text}-01` }

  const named = /^([a-zç]{3,9})\.?(?:\s*\/\s*|\s+de\s+|\s+)(\d{4}|\d{2})$/.exec(text)
  if (!named) return null
  // Whole name or its 3-letter form only, so "Sector 12" is not September 2012.
  const month = MONTHS.findIndex((names) => names.some((name) => name === named[1] || name.slice(0, 3) === named[1]))
  if (month < 0) return null
  const year = named[2].length === 2 ? `20${named[2]}` : named[2]
  return { axis: "month", iso: `${year}-${String(month + 1).padStart(2, "0")}-01` }
}

const SCALES: Record<string, number> = { K: 1e3, M: 1e6, B: 1e9, T: 1e12, mil: 1e3, mi: 1e6, bi: 1e9, tri: 1e12 }

/** Axis formatters abbreviate (`$1.2M`, `R$ 1,2 mi`); a table shows the whole number. */
export function fullValue(value: number, format: (value: number) => string): string {
  const text = format(value)
  const match = /^(-?)(\D*?)(-?)[\d.,]+\s?(mil|mi|bi|tri|K|M|B|T)$/.exec(text)
  if (!match || Math.abs(value) < SCALES[match[4]] * 0.99) return text
  const locale = /^[KMBT]$/.test(match[4]) ? "en-US" : "pt-BR"
  const digits = Number.isInteger(value) ? 0 : 2
  const number = new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
  return `${value < 0 ? "-" : ""}${match[2]}${number.format(Math.abs(value))}`
}

function toNumber(value: unknown): number | null {
  if (value == null || value === "") return null
  const number = Number(value)
  return Number.isFinite(number) ? number : null
}

/** Time series come newest first; compositions and pies come largest first. */
export function buildChartTable({ kind, rows, index, series }: ChartData): ChartTable {
  const labels = rows.map((row) => String(row[index] ?? ""))
  const read = kind === "series" ? labels.map(readLabel) : []
  const first = read[0]?.axis
  const temporal = first != null && read.every((label) => label?.axis === first)
  const withShare = kind !== "series"
  const total = rows.reduce((sum, row) => sum + (toNumber(row[series[0]]) ?? 0), 0)

  const built = rows.map((row, i): ChartTableRow => {
    const values = series.map((key) => toNumber(row[key]))
    return {
      id: String(i),
      label: labels[i],
      order: (temporal && read[i]?.iso) || labels[i],
      share: withShare && total > 0 && values[0] != null ? values[0] / total : null,
      ...Object.fromEntries(values.map((value, s) => [`s${s}`, value])),
    }
  })
  if (temporal) built.reverse()
  if (withShare) built.sort((a, b) => (b.s0 ?? 0) - (a.s0 ?? 0))

  return { axis: temporal ? first : "text", rows: built }
}
