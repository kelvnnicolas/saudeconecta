import { describe, expect, it } from "vitest";
import { ATALHOS_DE_ESPECIALIDADE, hrefDaBusca } from "./especialidades";

describe("especialidades", () => {
  it("monta a busca com o termo codificado e sem espaços nas pontas", () => {
    expect(hrefDaBusca("  nutrição ")).toBe("/buscar?q=nutri%C3%A7%C3%A3o");
  });

  it("termo vazio leva à busca sem filtro", () => {
    expect(hrefDaBusca("   ")).toBe("/buscar");
  });

  it("cada atalho tem nome curto de uma palavra e termo único", () => {
    const termos = ATALHOS_DE_ESPECIALIDADE.map((a) => a.q);
    expect(new Set(termos).size).toBe(termos.length);
    for (const a of ATALHOS_DE_ESPECIALIDADE) expect(a.curto).not.toMatch(/\s/);
  });
});
