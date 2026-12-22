import type { ReactNode } from "react";
import { getImageProps } from "next/image";

export type VarianteFundo = "equipe" | "profissional" | "claro";

// Imagens por variante. `equipe`: foto do grupo (login). `profissional`: enfermeira com tablet
// (cadastro de profissional). `claro`: arte de círculos de vidro, sem rostos (demais telas).
const IMAGENS: Record<VarianteFundo, { desktop: [string, number, number]; mobile: [string, number, number] }> = {
  equipe: { desktop: ["/img/auth/auth-desktop.webp", 2000, 1125], mobile: ["/img/auth/auth-mobile.webp", 800, 1344] },
  profissional: {
    desktop: ["/img/auth/profissional-desktop.webp", 2000, 1125],
    mobile: ["/img/auth/claro-mobile.webp", 800, 1344],
  },
  claro: { desktop: ["/img/auth/claro-desktop.webp", 2000, 1125], mobile: ["/img/auth/claro-mobile.webp", 800, 1344] },
};

function FotoDeFundo({ variante }: { variante: VarianteFundo }) {
  // Desktop: foto da equipe com a metade esquerda livre para o cartão. Celular: arte abstrata da
  // marca (sem rostos para o cartão cobrir). getImageProps mantém a otimização do next/image
  // dentro de um <picture>.
  const comum = { alt: "", sizes: "100vw", priority: true };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...comum, src: IMAGENS[variante].desktop[0], width: IMAGENS[variante].desktop[1], height: IMAGENS[variante].desktop[2], quality: 72 });
  const {
    props: { srcSet: mobile, ...resto },
  } = getImageProps({ ...comum, src: IMAGENS[variante].mobile[0], width: IMAGENS[variante].mobile[1], height: IMAGENS[variante].mobile[2], quality: 70 });

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktop} />
      <source media="(max-width: 1023px)" srcSet={mobile} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props vêm do getImageProps; foto decorativa */}
      <img {...resto} className="absolute inset-0 h-full w-full object-cover object-center" />
    </picture>
  );
}

/**
 * Fundo das telas de entrada e cadastro, para o `.vidro` do cartão ter o que desfocar. A imagem é
 * decorativa (alt vazio) e fica atrás do conteúdo. No desktop (lg+) o cartão fica à esquerda, sobre a
 * área clara da foto, e a equipe aparece à direita. Ver docs/decisions/0001-regra-de-vidro.md.
 */
export function FundoAuth({
  children,
  className = "",
  variante = "equipe",
  comCabecalho = false,
}: {
  children: ReactNode;
  className?: string;
  variante?: VarianteFundo;
  /** Há uma barra fixa no topo (Header): reserva o espaço e alinha o cartão ao alto. */
  comCabecalho?: boolean;
}) {
  // `claro` não tem rostos nem área reservada: o cartão fica no centro. As outras variantes deixam
  // o lado esquerdo livre no desktop.
  const posicao = variante === "claro" ? "" : "lg:items-start lg:pl-[8vw]";
  const alto = comCabecalho ? "justify-start pt-20" : "justify-center";
  return (
    <main
      className={`relative isolate flex-1 flex flex-col items-center ${alto} overflow-hidden bg-[#1b1238] min-h-screen px-gutter pb-space-xl ${comCabecalho ? "" : "py-space-xl"} ${posicao} ${className}`}
    >
      <div aria-hidden="true" className="fixed inset-0 -z-10">
        <FotoDeFundo variante={variante} />
      </div>
      {children}
    </main>
  );
}
