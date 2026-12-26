import type { ReactNode } from "react";

import { Badge, type BadgeProps } from "@/components/ui/badge";

export function ValorComReferencia({
  valor,
  referencia,
  fora,
  tom = "error",
  sempre = false,
}: {
  valor: ReactNode;
  referencia?: ReactNode;
  fora: boolean;
  tom?: BadgeProps["variant"];
  sempre?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 tabular-nums">
      {fora ? <Badge size="sm" variant={tom}>{valor}</Badge> : <span>{valor}</span>}
      {referencia != null && (fora || sempre) ? (
        <span className="text-xs text-muted-foreground">{referencia}</span>
      ) : null}
    </span>
  );
}
