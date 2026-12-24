import { ComponentDoc } from "@/components/ui/component-doc"

export function ChartCardDocs() {
  return (
    <ComponentDoc
      title="ChartCard"
      description="The card around every chart, with one place for each action: the title links to the detail screen, the chart's controls sit on the right, and the last icon opens a window with the chart and a searchable, exportable table of its data. The button shows up only when there is data."
      usage={`import { ChartCard } from "@/components/charts/chart-card"
import { AreaChart } from "@/components/charts/area-chart"

// The expand button appears by itself once the chart has data
<ChartCard
  icon={<ChartArea />}
  title="Revenue by month"
  value="$918K"
  valueNote="Dec 2026"
  detailHref="/revenue"
  expand={{ attributes: [{ label: "Period", value: "Jan to Dec 2026" }] }}
>
  <AreaChart
    data={data}
    index="month"
    categories={["Subscriptions", "Services"]}
    valueFormatter={compactCurrency}
  />
</ChartCard>

// Content that is not a chart of the kit
<ChartCard title="Routes" expand={{ content: <RoutesTable /> }}>
  <RoutesMap />
</ChartCard>`}
      propSections={[
        {
          title: "ChartCard Props",
          props: [
            {
              name: "title",
              type: "string",
              required: true,
              description:
                "Name of the chart. Also the window's title and the exported file's name.",
            },
            {
              name: "children",
              type: "React.ReactNode",
              required: true,
              description:
                "The chart. Any chart of the kit hands its data to the card by itself.",
            },
            {
              name: "icon",
              type: "React.ReactNode",
              description:
                "Icon before the title.",
            },
            {
              name: "value",
              type: "React.ReactNode",
              description:
                "Headline number, above the chart.",
            },
            {
              name: "valueNote",
              type: "React.ReactNode",
              description:
                "Small text beside the value: a change, a date.",
            },
            {
              name: "info",
              type: "React.ReactNode",
              description:
                "Tooltip behind an info icon beside the title.",
            },
            {
              name: "detailHref",
              type: "string",
              description:
                "Screen that details the chart. Turns the title into its link and adds «Open detail» to the window.",
            },
            {
              name: "controls",
              type: "React.ReactNode",
              description:
                "The chart's own controls, on the right, before the expand button. Repeated in the window.",
            },
            {
              name: "expand",
              type: "ChartCardExpand | false",
              description:
                "Window options: attributes, content, format. false removes the button.",
            },
            {
              name: "loading",
              type: "boolean",
              default: "false",
              description:
                "Skeleton in place of the chart. Hides the expand button.",
            },
            {
              name: "emptyMessage",
              type: "string",
              description:
                "Text in place of the chart. Hides the expand button.",
            },
            {
              name: "footer",
              type: "React.ReactNode",
              description:
                "Line below the chart.",
            },
            {
              name: "labels",
              type: "Partial<ChartCardLabels>",
              default: "English",
              description:
                "Texts of the buttons and of the table's columns.",
            },
            {
              name: "contentClassName",
              type: "string",
              default: "\"h-60\"",
              description:
                "Classes of the chart's slot, which carries the height.",
            },
            {
              name: "className",
              type: "string",
              description:
                "Additional classes on the card.",
            },
          ],
        },
        {
          title: "ChartCardExpand",
          props: [
            {
              name: "attributes",
              type: "{ label: string; value: React.ReactNode }[]",
              description:
                "What the numbers refer to (period, account, date), on top of the window.",
            },
            {
              name: "content",
              type: "React.ReactNode",
              description:
                "Replaces the data table. Also turns the button on for content that is not a chart.",
            },
            {
              name: "format",
              type: "(value: number) => string",
              description:
                "Formats the table's numbers. Defaults to the chart's formatter, unabbreviated.",
            },
          ],
        },
      ]}
    />
  )
}
