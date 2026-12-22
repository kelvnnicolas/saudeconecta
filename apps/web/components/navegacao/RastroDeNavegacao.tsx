"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { registrarTela } from "@/lib/historico-interno";

/** Registra cada tela aberta no app para o "voltar" do `Header` (lib/historico-interno). */
export function RastroDeNavegacao() {
  const pathname = usePathname();
  useEffect(() => {
    registrarTela(pathname);
  }, [pathname]);
  return null;
}
