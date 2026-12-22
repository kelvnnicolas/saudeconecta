import type { ReactNode } from "react";
import { Logo } from "./Logo";

/**
 * Cartão de vidro das telas de autenticação: marca, título e o conteúdo (formulário).
 * Usa `.vidro`; o contraste do texto vem das variáveis do tema.
 * `semLogo`: telas que já têm a barra de topo com a marca. `largo`: formulários longos.
 */
export function CartaoVidroAuth({
  titulo,
  children,
  semLogo = false,
  largo = false,
}: {
  titulo: string;
  children: ReactNode;
  semLogo?: boolean;
  largo?: boolean;
}) {
  return (
    <section
      aria-labelledby="titulo-auth"
      className={`vidro vidro-auth w-full ${largo ? "max-w-md" : "max-w-sm"} rounded-3xl p-space-lg flex flex-col gap-space-md`}
    >
      <div className="flex flex-col items-center gap-space-xs text-center">
        {!semLogo && <Logo />}
        <h1 id="titulo-auth" className={semLogo ? "font-headline-md text-headline-md text-on-surface" : "font-headline-lg text-headline-lg text-on-surface"}>
          {titulo}
        </h1>
      </div>
      {children}
    </section>
  );
}
