/**
 * Conta as telas abertas dentro do app nesta aba (navegação do cliente), para o "voltar" do
 * `Header` saber se a tela anterior é do próprio SaúdeConecta. Vive só na memória: depois de um
 * recarregamento ou de chegar por link externo, a contagem recomeça e o voltar usa o destino fixo.
 */
let ultimaRota: string | null = null;
let telasVisitadas = 0;

/** Registra a rota atual. Repetir a mesma rota (ex.: efeito duplo do modo estrito) não conta. */
export function registrarTela(rota: string): void {
  if (rota === ultimaRota) return;
  ultimaRota = rota;
  telasVisitadas += 1;
}

/** Há uma tela do app antes desta na pilha do navegador. */
export function podeVoltarNoApp(): boolean {
  return telasVisitadas > 1;
}

/** Só para testes. */
export function zerarHistoricoInterno(): void {
  ultimaRota = null;
  telasVisitadas = 0;
}
