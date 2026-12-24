"use client"

import { ChartArea, ChartPie, Hourglass, Wallet } from "lucide-react"

import { DemoBreadcrumb } from "@/app/_components/DemoBreadcrumb"
import { AreaChart } from "@/components/charts/area-chart"
import { ChartCard } from "@/components/charts/chart-card"
import { CompositionBar } from "@/components/charts/composition-bar"
import { DonutChart } from "@/components/charts/donut-chart"

import { channelData, compactCurrency, receivablesData, revenueData } from "./data"
import { ChartCardDocs } from "./docs"

const PERIOD = [
  { label: "Period", value: "Jan to Dec 2026" },
  { label: "Company", value: "Northwind Trading" },
]

export default function ChartCardPage() {
  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <DemoBreadcrumb />
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">Chart Card</h1>
        <p className="mb-10 text-muted-foreground">
          The card around every chart, with the same actions in the same places. The title opens the detail screen, and
          the last icon opens a window with the chart and its data.
        </p>

        <div className="space-y-12">
          <section>
            <h2 className="mb-4 text-base font-medium">With a detail screen</h2>
            <ChartCard
              icon={<ChartArea />}
              title="Revenue by month"
              value="$918K"
              valueNote="Dec 2026"
              info="Invoiced revenue, net of returns."
              detailHref="/charts/area-chart"
              expand={{ attributes: PERIOD }}
              contentClassName="h-72"
            >
              <AreaChart
                data={revenueData}
                index="month"
                categories={["Subscriptions", "Services"]}
                valueFormatter={compactCurrency}
              />
            </ChartCard>
          </section>

          <section>
            <h2 className="mb-4 text-base font-medium">Pie and composition</h2>
            <div className="grid gap-6 lg:grid-cols-2">
              <ChartCard icon={<ChartPie />} title="Revenue by channel" value="$7.5M" expand={{ attributes: PERIOD }}>
                <div className="flex h-full justify-center">
                  <DonutChart data={channelData} category="channel" value="amount" valueFormatter={compactCurrency} />
                </div>
              </ChartCard>
              <ChartCard icon={<Hourglass />} title="Receivables by age" value="$2.3M" contentClassName="h-auto">
                <CompositionBar
                  data={receivablesData}
                  category="bucket"
                  value="amount"
                  colors={["emerald", "amber", "orange", "red"]}
                  valueFormatter={compactCurrency}
                />
              </ChartCard>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-base font-medium">Empty and loading</h2>
            <div className="grid gap-6 lg:grid-cols-2">
              <ChartCard icon={<Wallet />} title="Refunds" emptyMessage="No refunds in this period">
                {null}
              </ChartCard>
              <ChartCard icon={<Wallet />} title="Expenses" loading>
                {null}
              </ChartCard>
            </div>
          </section>
        </div>

        <ChartCardDocs />
      </div>
    </main>
  )
}
