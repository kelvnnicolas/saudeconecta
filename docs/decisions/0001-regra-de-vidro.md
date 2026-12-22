# 0001 · Regra de vidro (Liquid Glass) para botões, barras e cartões sobre imagem

**Data:** 2026-10-12 · **Estado:** adotada · revisão da fundação visual (T-018)

## Problema

Na landing no celular, cartões brancos e opacos ficavam sobre a foto escura do hero e quebravam o visual. A regra de cada componente era decidida na hora.

## Decisão

As superfícies flutuantes usam as famílias de vidro definidas em [`globals.css`](../../apps/web/app/globals.css), seguindo as variáveis de tema. Os componentes de conteúdo utilizam superfícies sólidas. O acabamento de aro, a lente de seleção e os fallbacks de acessibilidade seguem os padrões do Válise One e as [diretrizes de material da Apple](https://developer.apple.com/design/human-interface-guidelines/materials), adaptadas à web.

| Classe | Onde usar | Aparência |
|---|---|---|
| `.vidro` (`.vidro-topo`, `.vidro-base` para barras fixas) | Sobre a superfície do tema | Tinta adequada ao tema, desfoque de 16 px, borda fina iluminada e profundidade discreta |
| `.vidro-painel` junto de `.vidro` | Menu ou diálogo com texto | Variante mais opaca para preservar a leitura sobre o conteúdo |
| `.vidro-midia` | Sobre foto ou fundo escuro (hero) | Branco a 10%, texto sempre branco |
| `.vidro-acento` | A ação principal de uma área | Cor de destaque quase sólida, aro sutil e texto `accent-ink` |
| `.vidro-selecao` | Rota ativa na navegação | Lente violeta sobre a barra; a seleção é definida pela rota e `aria-current` |

## Regras

1. **Conteúdo permanece sólido.** Cards, listas e campos usam os níveis semânticos de superfície. Mídia escura precisa de controles com legibilidade própria.
2. **Uma ação principal por área**, em `.vidro-acento`. As demais são `.vidro` ou `.vidro-midia`.
3. **Texto sobre foto:** branco, com degradê escuro por baixo (mínimo de 70% de opacidade na faixa do texto) e contraste AA.
4. **Movimento:** transições funcionais de curta duração, usando os tokens `--duracao-ui` e `--duracao-rapida` nos componentes compartilhados atualizados. Hover acompanha ponteiros precisos. Movimento reduzido preserva apenas o feedback necessário.
5. **Compatibilidade e acessibilidade:** os materiais têm uma base sólida e habilitam desfoque por `@supports`. Preferências de transparência reduzida, contraste elevado e cores forçadas também utilizam preenchimentos sólidos; a seleção permanece visível.
6. **Tema:** claro e escuro usam as mesmas classes; só mudam as variáveis `--vidro-*`. Qualquer tela nova tem que ser conferida nos dois temas.

## Consequências

- Os dois temas utilizam os mesmos componentes e os tokens semânticos de [DESIGN.md](../../DESIGN.md).
- A implementação da fundação é baseada em CSS. Refração por filtros ópticos e efeitos de ponteiro adicionais exigem avaliação própria de custo e desempenho (T-017).
