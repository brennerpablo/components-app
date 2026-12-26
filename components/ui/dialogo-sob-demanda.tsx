"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

import { useJaAbriu } from "@/lib/use-ja-abriu";

export function dialogoSobDemanda<P extends { open: boolean }>(carregar: () => Promise<ComponentType<P>>) {
  const Dialogo = dynamic<P>(carregar);
  return function DialogoSobDemanda(props: P) {
    const jaAbriu = useJaAbriu(props.open);
    return jaAbriu ? <Dialogo {...props} /> : null;
  };
}
