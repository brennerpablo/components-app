"use client"

import { ChevronRight, Info, Maximize2 } from "lucide-react"
import dynamic from "next/dynamic"
import Link from "next/link"
import * as React from "react"

import {
  type ChartData,
  type ChartDataKind,
  ChartDataProvider,
  type RegisterChartData,
} from "@/components/charts/utils/chartData"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

import { type ChartCardLabels, DEFAULT_LABELS } from "./labels"

const ChartDataTable = dynamic(() => import("./ChartDataTable").then((m) => m.ChartDataTable))

export type ChartCardExpand = {
  /** What the numbers refer to (period, account, date), listed on top of the window. */
  attributes?: readonly { label: string; value: React.ReactNode }[]
  /** Replaces the data table. Also turns the button on for content that is not a chart. */
  content?: React.ReactNode
  /** Formats the table's numbers. Defaults to the chart's formatter, unabbreviated. */
  format?: (value: number) => string
}

export interface ChartCardProps {
  title: string
  icon?: React.ReactNode
  value?: React.ReactNode
  /** Small text beside the value: a change, a date. */
  valueNote?: React.ReactNode
  /** Tooltip behind an info icon, beside the title. */
  info?: React.ReactNode
  /** The screen that details this chart. Turns the title into its link. */
  detailHref?: string
  /** The chart's own controls, on the right, before the expand button. */
  controls?: React.ReactNode
  expand?: ChartCardExpand | false
  loading?: boolean
  /** Rendered in place of the chart, which also hides the expand button. */
  emptyMessage?: string
  footer?: React.ReactNode
  labels?: Partial<ChartCardLabels>
  /** Classes for the chart's slot, which carries the height (default `h-60`). */
  contentClassName?: string
  className?: string
  children: React.ReactNode
}

const iconButton =
  "flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"

type Kinds = ReadonlyMap<string, ChartDataKind>
const NO_CHARTS: Kinds = new Map()

export function ChartCard({
  title,
  icon,
  value,
  valueNote,
  info,
  detailHref,
  controls,
  expand,
  loading = false,
  emptyMessage,
  footer,
  labels: labelsProp,
  contentClassName,
  className,
  children,
}: ChartCardProps) {
  const labels = React.useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp])
  const [kinds, setKinds] = React.useState(NO_CHARTS)
  const register = React.useCallback<RegisterChartData>((id, data) => {
    setKinds((current) => {
      if (current.get(id) === data?.kind) return current
      const next = new Map(current)
      if (data) next.set(id, data.kind)
      else next.delete(id)
      return next
    })
  }, [])

  const hasContent = !loading && emptyMessage == null
  const canExpand = expand !== false && hasContent && (kinds.size > 0 || expand?.content != null)

  return (
    <Card className={cn("flex flex-col p-0", className)}>
      <div className="flex min-h-11 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-border py-1.5 ps-5 pe-3">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {icon != null && (
            <span className="flex shrink-0 items-center text-muted-foreground [&_svg]:size-4">{icon}</span>
          )}
          {detailHref ? (
            <TitleLink title={title} href={detailHref} />
          ) : (
            <p className="min-w-0 text-sm font-medium text-foreground">{title}</p>
          )}
          {info != null && (
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button type="button" aria-label={`${labels.about} ${title}`} className={iconButton}>
                    <Info className="size-3.5" aria-hidden />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="max-w-80 text-xs leading-relaxed">{info}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        {!loading && controls != null && <div className="min-w-0">{controls}</div>}
        {canExpand && (
          <ChartWindow
            title={title}
            icon={icon}
            value={value}
            valueNote={valueNote}
            detailHref={detailHref}
            controls={controls}
            expand={expand}
            kinds={kinds}
            labels={labels}
          >
            {children}
          </ChartWindow>
        )}
      </div>
      <div className="flex min-h-0 flex-1 flex-col px-5 pt-4 pb-5">
        <ValueRow value={value} note={valueNote} />
        <div className={cn("h-60", contentClassName)}>
          {loading ? (
            <div className="size-full animate-pulse rounded-md bg-muted" />
          ) : emptyMessage != null ? (
            <p className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
              {emptyMessage}
            </p>
          ) : (
            <ChartDataProvider value={register}>{children}</ChartDataProvider>
          )}
        </div>
      </div>
      {footer != null && hasContent && (
        <div className="border-t border-border px-5 py-2 text-xs text-muted-foreground">{footer}</div>
      )}
    </Card>
  )
}

function TitleLink({ title, href }: { title: string; href: string }) {
  // The chevron stays glued to the last word when the title wraps.
  const cut = title.lastIndexOf(" ") + 1
  return (
    <Link
      href={href}
      className="group/title min-w-0 rounded text-sm font-medium text-foreground outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring"
    >
      {title.slice(0, cut)}
      <span className="whitespace-nowrap">
        {title.slice(cut)}
        <ChevronRight
          aria-hidden
          className="ms-0.5 mb-0.5 inline size-3.5 text-muted-foreground transition-colors group-hover/title:text-foreground"
        />
      </span>
    </Link>
  )
}

function ValueRow({ value, note }: { value?: React.ReactNode; note?: React.ReactNode }) {
  if (value == null && note == null) return null
  return (
    <div className="mb-3 flex min-h-7 flex-wrap items-baseline gap-x-2 gap-y-0.5">
      {value != null && <div className="text-xl leading-7 font-semibold tabular-nums">{value}</div>}
      {note != null && <div className="text-xs text-muted-foreground tabular-nums">{note}</div>}
    </div>
  )
}

type ChartWindowProps = Pick<
  ChartCardProps,
  "title" | "icon" | "value" | "valueNote" | "detailHref" | "controls" | "children"
> & { expand?: ChartCardExpand; kinds: Kinds; labels: ChartCardLabels }

function ChartWindow({ title, icon, detailHref, controls, kinds, labels, ...body }: ChartWindowProps) {
  const hasSeries = [...kinds.values()].includes("series")
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`${labels.expand} ${title}`}
          title={labels.expand}
          className={iconButton}
        >
          <Maximize2 className="size-3.5" aria-hidden />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className={cn(
          "flex max-h-[calc(100dvh-3rem)] flex-col gap-0 p-0",
          hasSeries ? "sm:max-w-[min(80rem,calc(100%-2rem))]" : "sm:max-w-[min(60rem,calc(100%-2rem))]",
        )}
      >
        <div className="flex min-h-14 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-border py-2 ps-5 pe-12">
          <DialogTitle className="flex min-w-0 flex-1 items-center gap-2.5 text-base">
            {icon != null && (
              <span className="flex shrink-0 items-center text-muted-foreground [&_svg]:size-4.5">{icon}</span>
            )}
            <span className="truncate">{title}</span>
          </DialogTitle>
          {controls}
          {detailHref && (
            <Button variant="ghost" size="sm" asChild>
              <Link href={detailHref}>
                {labels.openDetail}
                <ChevronRight aria-hidden />
              </Link>
            </Button>
          )}
        </div>
        <ChartWindowBody title={title} kinds={kinds} hasSeries={hasSeries} labels={labels} {...body} />
      </DialogContent>
    </Dialog>
  )
}

function ChartWindowBody({
  title,
  value,
  valueNote,
  expand,
  kinds,
  hasSeries,
  labels,
  children,
}: Omit<ChartWindowProps, "icon" | "detailHref" | "controls"> & { hasSeries: boolean }) {
  const [charts, setCharts] = React.useState<ReadonlyMap<string, ChartData>>(new Map())
  const register = React.useCallback<RegisterChartData>((id, data) => {
    setCharts((current) => {
      const next = new Map(current)
      if (data) next.set(id, data)
      else next.delete(id)
      return next
    })
  }, [])

  return (
    <div className="flex min-h-0 flex-col gap-5 overflow-y-auto p-5">
      {expand?.attributes?.length ? (
        <dl className="grid shrink-0 grid-cols-2 gap-x-5 gap-y-3 rounded-lg bg-muted/50 px-4 py-3 sm:grid-cols-3">
          {expand.attributes.map((attribute) => (
            <div key={attribute.label} className="flex min-w-0 flex-col gap-0.5">
              <dt className="text-xs text-muted-foreground">{attribute.label}</dt>
              <dd className="min-w-0 text-sm break-words text-foreground">{attribute.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div className="shrink-0">
        <ValueRow value={value} note={valueNote} />
        {kinds.size > 0 && (
          <div className={hasSeries ? "h-80" : [...kinds.values()].includes("pie") ? "h-60" : "h-auto"}>
            <ChartDataProvider value={register}>{children}</ChartDataProvider>
          </div>
        )}
      </div>
      <div className="flex shrink-0 flex-col gap-5">
        {expand?.content ??
          [...charts].map(([id, data]) => (
            <ChartDataTable key={id} title={title} data={data} format={expand?.format} labels={labels} />
          ))}
      </div>
    </div>
  )
}
