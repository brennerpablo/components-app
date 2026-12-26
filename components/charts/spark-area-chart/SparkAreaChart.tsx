import { useId } from "react";

import { cn } from "@/lib/utils";

import { type ChartColor, chartColorToCss } from "../utils/chartColors";
import { areaDoTrecho, curvaDoTrecho, dominioDaSerie, numeroDaSerie, trechosDaSerie } from "./curva";

export interface SparkAreaChartProps {
  data: Record<string, unknown>[];
  index: string;
  categories: string[];
  colors?: (ChartColor | string)[];
  showGradient?: boolean;
  strokeWidth?: number;
  className?: string;
}

const VERDE = ["emerald"];

export function SparkAreaChart({
  data,
  categories,
  colors = VERDE,
  showGradient = true,
  strokeWidth = 2,
  className,
}: SparkAreaChartProps) {
  const baseId = useId();
  const series = categories.map((category) => data.map((row) => numeroDaSerie(row[category])));
  const dominio = dominioDaSerie(series.flat().filter((valor) => valor != null));

  if (data.length < 2 || !dominio) {
    return <div className={cn("h-full w-full rounded bg-muted/40", className)} />;
  }

  return (
    <div className={cn("h-full w-full", className)}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="block size-full overflow-visible">
        {series.map((valores, posicao) => {
          const cor = chartColorToCss(colors[posicao % colors.length]);
          const degrade = `${baseId}-${posicao}`;
          return (
            <g key={categories[posicao]}>
              {showGradient ? (
                <linearGradient id={degrade} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={cor} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={cor} stopOpacity={0} />
                </linearGradient>
              ) : null}
              {trechosDaSerie(valores, dominio).map((trecho) => (
                <g key={trecho[0].x}>
                  {showGradient ? <path d={areaDoTrecho(trecho)} fill={`url(#${degrade})`} /> : null}
                  <path
                    d={curvaDoTrecho(trecho)}
                    fill="none"
                    stroke={cor}
                    strokeWidth={strokeWidth}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
