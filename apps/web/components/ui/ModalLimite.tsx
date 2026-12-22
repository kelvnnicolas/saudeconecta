"use client";

import { useEffect, type ReactElement } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AvisoLimite, carregarPlanos } from "./AvisoLimite";
import { MaterialIcon } from "./MaterialIcon";
import type { ContextoLimite, PlanoResumo } from "@/lib/limite-plano";
import type { UsoMensal } from "@/lib/types";

/** Aviso de limite antes de abrir um formulário que a pessoa não poderia enviar. */
export function ModalLimite({
  gatilho,
  uso,
  plano,
  contexto,
}: {
  gatilho: ReactElement;
  uso: UsoMensal;
  plano: PlanoResumo | null;
  contexto: ContextoLimite;
}) {
  useEffect(() => {
    void carregarPlanos();
  }, []);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{gatilho}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-fundo fixed inset-0 z-[70] flex items-end justify-center bg-black/50 p-gutter sm:items-center">
          <Dialog.Content aria-modal="true" className="modal-painel relative max-h-full w-full max-w-sm overflow-y-auto rounded-2xl dialogo-sombra">
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Fechar aviso"
                className="absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <MaterialIcon name="close" />
              </button>
            </Dialog.Close>
            <AvisoLimite
              uso={uso}
              plano={plano}
              contexto={contexto}
              dialogo={{ Titulo: Dialog.Title, Descricao: Dialog.Description, Fechar: Dialog.Close }}
            />
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
