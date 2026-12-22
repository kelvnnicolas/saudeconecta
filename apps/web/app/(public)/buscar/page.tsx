"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { Logo } from "@/components/ui/Logo";
import { ListaEsqueleto } from "@/components/ui/Skeleton";
import { BotaoEntrar } from "@/components/ui/BotaoEntrar";
import { ProfessionalCard } from "@/components/busca/ProfessionalCard";
import { api } from "@/lib/api";
import { useCurrentUser } from "@/lib/use-current-user";
import type { ProfissionalSearchResult } from "@/lib/types";
import { ATALHOS_DE_ESPECIALIDADE } from "@/lib/especialidades";

// A landing manda `?esp=<slug>`; cada slug vira o termo de busca que a tela já usa
// (a busca por texto `q` casa o nome da especialidade). Slug desconhecido é ignorado.
const TERMO_POR_ESPECIALIDADE: Record<string, string> = {
  enfermagem: "enfermagem",
  fisioterapia: "fisioterapia",
  fonoaudiologia: "fonoaudiologia",
  medicos: "medicina",
  nutricao: "nutrição",
  psicologia: "psicologia",
  cuidadores: "cuidador",
};

function termoInicial(params: URLSearchParams) {
  const q = params.get("q");
  if (q !== null) return q;
  const esp = params.get("esp");
  return (esp && Object.hasOwn(TERMO_POR_ESPECIALIDADE, esp) ? TERMO_POR_ESPECIALIDADE[esp] : "") ?? "";
}

export default function BuscarPage() {
  const searchParams = useSearchParams();
  const { papel, session, loading } = useCurrentUser();
  // Publicar demanda é de empresa; visitantes ainda veem e caem no login.
  const ehProfissional = !!session && papel === "profissional";
  const [query, setQuery] = useState(() => termoInicial(searchParams));
  const [resultados, setResultados] = useState<ProfissionalSearchResult[]>([]);
  const [apenasConferidos, setApenasConferidos] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const termo = query.trim();
    setCarregando(true);
    const id = setTimeout(() => {
      api
        .searchProfissionais({ ...(termo ? { q: termo } : {}), ...(apenasConferidos ? { verificado: true } : {}) })
        .then((resposta) => {
          setResultados(resposta.items);
          setErro(null);
        })
        .catch((e) => setErro(e instanceof Error ? e.message : "Não foi possível buscar."))
        .finally(() => setCarregando(false));
    }, 300);
    return () => clearTimeout(id);
  }, [query, apenasConferidos]);

  return (
    <>
      <main className={`flex-1 pt-space-md ${session ? "pb-24 lg:pb-space-xl" : "pb-space-xl"} mx-auto w-full max-w-5xl px-gutter flex flex-col gap-space-md bg-surface min-h-screen`}>
        {/* Quem está logado já tem a barra de navegação do app; visitante tem "Entrar". */}
        {!loading && !session && (
          <div className="flex items-center justify-between">
            <Logo />
            <BotaoEntrar />
          </div>
        )}
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          Encontre profissionais de saúde para o que você precisa.
        </h1>

        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-space-md flex items-center pointer-events-none text-outline">
            <MaterialIcon name="search" className="text-[20px]" />
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            aria-label="Buscar por nome ou especialidade"
            placeholder="Buscar por nome ou especialidade..."
            className="w-full h-12 pl-11 pr-12 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-outline neu-inset-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpar busca"
              className="absolute inset-y-0 right-1 w-11 flex items-center justify-center rounded-full text-on-surface-variant"
            >
              <MaterialIcon name="close" className="text-[20px]" />
            </button>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <h2 className="font-title-md text-title-md text-on-surface">Especialidades</h2>
            <Link href="/buscar" className="inline-flex items-center min-h-11 px-1 rounded-lg font-label-sm text-label-sm text-primary">Ver todas</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-space-sm">
            {ATALHOS_DE_ESPECIALIDADE.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setQuery(cat.q)}
                aria-pressed={query.trim().toLowerCase() === cat.q}
                className={`min-h-11 flex items-center gap-space-xs px-space-sm py-space-sm rounded-xl border text-left ${
                  query.trim().toLowerCase() === cat.q ? "bg-primary-fixed border-primary ring-1 ring-primary" : "bg-surface-container-lowest border-outline-control"
                }`}
              >
                <MaterialIcon name={cat.icon} className="text-primary text-[20px]" />
                <span className="font-label-sm text-label-sm text-on-surface">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {!ehProfissional && (
          <Link
            href="/demandas/nova"
            className="vidro-acento flex items-center justify-between rounded-2xl p-space-md"
          >
            <div className="flex items-center gap-space-sm">
              <MaterialIcon name="emergency" className="text-[24px]" />
              <span className="font-title-md text-title-md">Precisa com urgência? Publicar demanda</span>
            </div>
            <MaterialIcon name="arrow_forward" />
          </Link>
        )}

        <div>
          <h2 className="font-title-md text-title-md text-on-surface mb-1">Profissionais em destaque</h2>
          <p className="font-caption text-caption text-on-surface-variant mb-space-sm">
            {resultados.length} resultado(s)
          </p>
          <button
            type="button"
            onClick={() => setApenasConferidos((v) => !v)}
            aria-pressed={apenasConferidos}
            className={`mb-space-sm inline-flex items-center gap-1 h-11 px-space-sm rounded-full border font-label-sm text-label-sm ${
              apenasConferidos ? "bg-secondary-container border-secondary text-on-secondary-container" : "bg-surface-container-lowest border-outline-control text-on-surface"
            }`}
          >
            <MaterialIcon name="verified" className="text-[16px]" />
            Só com registro conferido
          </button>
          {erro && <p className="font-caption text-caption text-error bg-error-container rounded-lg p-space-sm mb-space-sm">{erro}</p>}
          <div className="flex flex-col gap-space-sm">
            {carregando && <ListaEsqueleto quantidade={4} />}
            {!carregando && resultados.map((p) => (
              <ProfessionalCard key={p.user_id} profissional={p} />
            ))}
            {!carregando && resultados.length === 0 && !erro && (
              <p className="font-body-md text-body-md text-on-surface-variant text-center py-space-lg">
                Nenhum profissional encontrado para &quot;{query}&quot;.
              </p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
