import { beforeEach, describe, expect, it } from "vitest";
import { podeVoltarNoApp, registrarTela, zerarHistoricoInterno } from "./historico-interno";

describe("historico-interno", () => {
  beforeEach(() => zerarHistoricoInterno());

  it("primeira tela da aba: não há para onde voltar dentro do app", () => {
    registrarTela("/empresa/planos");
    expect(podeVoltarNoApp()).toBe(false);
  });

  it("a mesma rota registrada duas vezes conta uma só", () => {
    registrarTela("/profissional/1");
    registrarTela("/profissional/1");
    expect(podeVoltarNoApp()).toBe(false);
  });

  it("depois de navegar para outra tela, o voltar fica no app", () => {
    registrarTela("/demandas");
    registrarTela("/profissional/1");
    expect(podeVoltarNoApp()).toBe(true);
  });
});
