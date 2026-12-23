import Image from "next/image";
import Link from "next/link";
import type { ProfissionalSearchResult } from "@/lib/types";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { StarRating } from "@/components/ui/StarRating";

// Só usa campos que GET /profissionais de fato devolve (ProfissionalSearchResult).
// Removido de propósito, em relação ao mockup original: registro profissional,
// distância em km e "Disponível hoje" — nenhum desses vem da API hoje. Ver
// docs/design/telas/MANIFEST.md.
export function ProfessionalCard({ profissional }: { profissional: ProfissionalSearchResult }) {
  return (
    <Link
      href={`/profissional/${profissional.user_id}`}
      className="cartao-superficie group p-space-sm sm:p-space-md neu-pressable active:scale-[0.99] flex items-center gap-space-sm sm:gap-space-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative flex-shrink-0">
        {profissional.avatar_url ? (
          <Image
            src={profissional.avatar_url}
            alt={profissional.nome}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover bg-surface-variant"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
            <MaterialIcon name="person" />
          </div>
        )}
        {profissional.verificado && (
          <span
            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center border-2 border-surface-container-lowest"
            title="Registro conferido pelo SaúdeConecta"
          >
            <MaterialIcon name="verified" filled className="text-[12px] text-on-secondary-container" />
            <span className="sr-only">Registro conferido pelo SaúdeConecta</span>
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <h3 className="font-title-md text-title-md text-on-surface truncate group-hover:text-primary transition-colors">
          {profissional.nome}
        </h3>
        {profissional.bio && (
          <p className="font-label-sm text-label-sm text-on-surface-variant line-clamp-1">
            {profissional.bio}
          </p>
        )}
        <div className="flex items-center gap-space-sm flex-wrap">
          {profissional.nota_media != null && (
            <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface">
              <StarRating nota={profissional.nota_media} />
              {profissional.nota_media.toFixed(1)}
            </span>
          )}
          {(profissional.cidade || profissional.estado) && (
            <span className="inline-flex items-center gap-1 font-caption text-caption text-on-surface-variant">
              <MaterialIcon name="near_me" className="text-[14px]" />
              {[profissional.cidade, profissional.estado].filter(Boolean).join(", ")}
            </span>
          )}
        </div>
      </div>
      <div className="flex-shrink-0 flex items-center gap-1 self-stretch">
        <span className="flex flex-col items-end text-right">
          <span className="sr-only">Valor base</span>
          <span className="font-label-md text-label-md text-on-surface tabular-nums whitespace-nowrap">
            {profissional.preco_hora != null ? `R$ ${profissional.preco_hora}` : "A combinar"}
          </span>
          {profissional.preco_hora != null && (
            <span className="font-caption text-caption text-on-surface-variant">por hora</span>
          )}
        </span>
        <MaterialIcon name="chevron_right" className="text-[22px] text-on-surface-variant group-hover:text-primary transition-colors" />
      </div>
    </Link>
  );
}
