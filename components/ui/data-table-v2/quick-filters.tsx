"use client";

import type { ColumnFiltersState } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { formatNumberBr } from "./model";
import type { DataTableV2QuickFilter } from "./types";

export type QuickFilterItem = Required<Pick<DataTableV2QuickFilter, "columnId" | "value" | "label">> &
  Pick<DataTableV2QuickFilter, "tone"> & {
  count: number | null;
  active: boolean;
};

function escolhidos(filters: ColumnFiltersState, columnId: string): string[] {
  const valor = filters.find((filter) => filter.id === columnId)?.value;
  return Array.isArray(valor) ? valor.map(String) : [];
}

export function toggleQuickFilter(
  filters: ColumnFiltersState,
  { columnId, value }: Pick<DataTableV2QuickFilter, "columnId" | "value">,
): ColumnFiltersState {
  const atuais = escolhidos(filters, columnId);
  const proximos = atuais.includes(value) ? atuais.filter((v) => v !== value) : [...atuais, value];
  const outros = filters.filter((filter) => filter.id !== columnId);
  return proximos.length ? [...outros, { id: columnId, value: proximos }] : outros;
}

export function quickFilterItems(
  quickFilters: readonly DataTableV2QuickFilter[],
  filters: ColumnFiltersState,
  countOf: (columnId: string, value: string) => number | null,
): QuickFilterItem[] {
  return quickFilters.flatMap(({ columnId, value, label = value, tone = "error", count }) => {
    const total = count ?? countOf(columnId, value);
    const active = escolhidos(filters, columnId).includes(value);
    return total === 0 && !active ? [] : [{ columnId, value, label, tone, count: total, active }];
  });
}

export function QuickFilters({
  items,
  onToggle,
}: {
  items: QuickFilterItem[];
  onToggle: (item: QuickFilterItem) => void;
}) {
  return (
    <div role="group" aria-label="Filtros rápidos" className="flex shrink-0 flex-wrap items-center gap-1.5">
      {items.map((item) => (
        <button
          key={`${item.columnId}:${item.value}`}
          type="button"
          aria-pressed={item.active}
          onClick={() => onToggle(item)}
          className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Badge size="sm" variant={item.tone} className={cn("cursor-pointer", item.active && "ring-1 ring-current")}>
            {item.label}
            {item.count == null ? null : (
              <span className="tabular-nums opacity-70">{formatNumberBr(item.count)}</span>
            )}
          </Badge>
        </button>
      ))}
    </div>
  );
}
