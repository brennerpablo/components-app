"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { MouseEvent } from "react";

import { cn } from "@/lib/utils";

const CONTROLE = "a, button, input, select, textarea, label, [role=button], [role=menuitem], [contenteditable=true]";

const ALVO =
  "flex size-6 cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function abrirLinha(event: MouseEvent<HTMLTableRowElement>) {
  const clicado = event.target as HTMLElement;
  const linha = event.currentTarget;
  if (event.defaultPrevented || !linha.contains(clicado) || clicado.closest(CONTROLE)) return;
  if (window.getSelection()?.toString()) return;
  const { metaKey, ctrlKey, shiftKey } = event;
  linha
    .querySelector("[data-abrir-linha]")
    ?.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true, metaKey, ctrlKey, shiftKey }));
}

export function RowOpen({ href, onOpen, hidden }: { href?: string | null; onOpen?: () => void; hidden?: boolean }) {
  const comuns = {
    "data-abrir-linha": "",
    "aria-label": "Abrir",
    className: cn(ALVO, hidden && "sr-only focus-visible:not-sr-only"),
    children: <ChevronRight className="size-4" aria-hidden />,
  };
  return href ? <Link href={href} {...comuns} /> : <button type="button" onClick={onOpen} {...comuns} />;
}
