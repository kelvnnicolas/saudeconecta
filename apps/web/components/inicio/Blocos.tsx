"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { hrefDaBusca, ATALHOS_DE_ESPECIALIDADE } from "@/lib/especialidades";
import { linkInterno } from "@/lib/navegacao";
import type { ContatoRead, NotificacaoRead, TipoNotificacao } from "@/lib/types";

export const CARTAO = "cartao-superficie p-space-md flex flex-col gap-space-sm";

export function TituloDeBloco({ id, children, href, rotuloLink }: { id: string; children: React.ReactNode; href?: string; rotuloLink?: string }) {
  return (
    <div className="flex items-center justify-between gap-space-sm">
      <h2 id={id} className="font-title-md text-title-md text-on-surface">
        {children}
      </h2>
      {href && (
        <Link href={href} className="font-label-sm text-label-sm text-primary min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1">
          {rotuloLink ?? "Ver todas"}
        </Link>
      )}
    </div>
  );
}

function iconeDaNotificacao(tipo: TipoNotificacao) {
  return tipo === "nova_mensagem" ? "forum" : "mark_email_unread";
}

/**
 * O que pede resposta agora: notificações não lidas dos tipos que exigem uma ação da pessoa.
 * A mais recente vira o cartão de destaque (a ação principal da área, em `.vidro-acento`); as
 * demais ficam numa lista discreta logo abaixo.
 */
export function Atencao({ notificacoes, tipos }: { notificacoes: NotificacaoRead[]; tipos: TipoNotificacao[] }) {
  const pendentes = notificacoes.filter((n) => !n.lida_em && tipos.includes(n.tipo)).slice(0, 4);
  const [destaque, ...demais] = pendentes;
  if (!destaque) return null;
  return (
    <section aria-labelledby="inicio-atencao" className="flex flex-col gap-space-sm">
      <TituloDeBloco id="inicio-atencao">Precisa da sua atenção</TituloDeBloco>
      <Link
        href={linkInterno(destaque.link)}
        className="vidro-acento rounded-2xl p-space-md flex items-center gap-space-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <span className="w-11 h-11 flex-shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent-ink)_16%,transparent)] flex items-center justify-center">
          <MaterialIcon name={iconeDaNotificacao(destaque.tipo)} className="text-[22px]" />
        </span>
        <span className="flex flex-col min-w-0 flex-1">
          <span className="font-title-md text-title-md">{destaque.titulo}</span>
          <span className="font-body-md text-body-md line-clamp-2">{destaque.corpo}</span>
        </span>
        <MaterialIcon name="arrow_forward" className="text-[22px] flex-shrink-0" />
      </Link>
      {demais.length > 0 && (
        <ul className="cartao-superficie p-space-xs flex flex-col gap-space-xs" aria-label="Outras pendências">
          {demais.map((n) => (
            <li key={n.id}>
              <Link
                href={linkInterno(n.link)}
                className="min-h-[44px] rounded-xl p-space-sm flex items-start gap-space-sm hover:bg-primary-fixed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <MaterialIcon name={iconeDaNotificacao(n.tipo)} className="text-[20px] text-primary mt-0.5" />
                <span className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface">{n.titulo}</span>
                  <span className="font-caption text-caption text-on-surface-variant line-clamp-1">{n.corpo}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Campo de busca do Início: leva à busca pública com o termo digitado. */
export function BuscaDoInicio() {
  const router = useRouter();
  const [termo, setTermo] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(hrefDaBusca(termo));
      }}
      className="relative w-full"
    >
      <span className="absolute inset-y-0 left-0 pl-space-md flex items-center pointer-events-none text-outline">
        <MaterialIcon name="search" className="text-[20px]" />
      </span>
      <input
        type="search"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        enterKeyHint="search"
        aria-label="Buscar profissionais por nome ou especialidade"
        placeholder="Nome ou especialidade"
        className="w-full h-12 pl-11 pr-12 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-outline neu-inset-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="absolute inset-y-0 right-1 w-11 flex items-center justify-center rounded-full text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <MaterialIcon name="arrow_forward" className="text-[20px]" />
      </button>
    </form>
  );
}

/** Atalhos de especialidade em ícones redondos: rolagem lateral no celular, uma linha no desktop. */
export function FileiraDeEspecialidades() {
  return (
    <ul
      aria-label="Especialidades"
      className="-mx-gutter px-gutter scroll-px-gutter flex gap-space-xs overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible"
    >
      {ATALHOS_DE_ESPECIALIDADE.map((a) => (
        <li key={a.q} className="snap-start flex-shrink-0">
          <Link
            href={hrefDaBusca(a.q)}
            className="group w-20 lg:w-full min-h-[44px] flex flex-col items-center gap-space-xs rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="w-14 h-14 rounded-full bg-primary-fixed text-primary flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-on-primary">
              <MaterialIcon name={a.icon} className="text-[26px]" />
            </span>
            <span className="font-label-sm text-label-sm text-on-surface text-center">{a.curto}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ConversasRecentes({
  contatos,
  carregando,
  nomeDaOutraParte,
}: {
  contatos: ContatoRead[];
  carregando: boolean;
  nomeDaOutraParte: (c: ContatoRead) => string;
}) {
  const recentes = contatos.slice(0, 3);
  return (
    <section aria-labelledby="inicio-conversas" className={CARTAO}>
      <TituloDeBloco id="inicio-conversas" href={contatos.length > 0 ? "/contatos" : undefined} rotuloLink="Abrir mensagens">
        Conversas recentes
      </TituloDeBloco>
      {carregando && <p className="font-caption text-caption text-on-surface-variant">Carregando...</p>}
      {!carregando && recentes.length === 0 && (
        <p className="font-body-md text-body-md text-on-surface-variant">Você ainda não tem conversas.</p>
      )}
      <ul className="flex flex-col gap-space-xs">
        {recentes.map((c) => (
          <li key={c.id}>
            <Link
              href={`/contatos/${c.id}`}
              className="min-h-[44px] rounded-xl px-space-sm py-space-xs flex flex-col hover:bg-primary-fixed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="font-label-md text-label-md text-on-surface truncate">{nomeDaOutraParte(c)}</span>
              <span className="font-caption text-caption text-on-surface-variant line-clamp-1">{c.mensagem}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
