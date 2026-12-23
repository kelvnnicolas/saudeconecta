/**
 * Atalhos de especialidade usados na busca e no Início. Agrupamento só do frontend:
 * GET /profissionais não tem "categoria", cada atalho faz uma busca de texto (`q`) que casa o
 * nome da especialidade. Ver docs/design/telas/MANIFEST.md.
 */
export interface AtalhoEspecialidade {
  icon: string;
  /** Nome completo, para a grade da busca. */
  label: string;
  /** Nome de uma palavra, para a fileira compacta do Início. */
  curto: string;
  q: string;
}

export const ATALHOS_DE_ESPECIALIDADE: AtalhoEspecialidade[] = [
  { icon: "medical_services", label: "Enfermagem & Técnicos", curto: "Enfermagem", q: "enfermagem" },
  { icon: "stethoscope", label: "Médicos & Plantonistas", curto: "Médicos", q: "medicina" },
  { icon: "accessibility_new", label: "Fisioterapia", curto: "Fisioterapia", q: "fisioterapia" },
  { icon: "volunteer_activism", label: "Cuidadores Home Care", curto: "Cuidadores", q: "cuidador" },
  { icon: "nutrition", label: "Nutrição Clínica", curto: "Nutrição", q: "nutrição" },
  { icon: "psychology", label: "Psicologia & Fono", curto: "Psicologia", q: "psicologia" },
];

/** Destino da busca para um termo (vazio leva à busca sem filtro). */
export function hrefDaBusca(termo: string): string {
  const q = termo.trim();
  return q ? `/buscar?q=${encodeURIComponent(q)}` : "/buscar";
}
