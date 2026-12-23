# Design System — SaúdeConecta

## Overview

Interface de saúde acolhedora, precisa e serena. O contratante precisa encontrar um profissional ou publicar uma demanda com segurança; o profissional precisa localizar oportunidades e compreender seus próprios estados de perfil e contato. A identidade roxo, azul e teal do [material original](docs/design/telas/_assets/identidade_visual.png) orienta o produto. O Válise One serve como referência de materialidade, navegação, controles e legibilidade, adaptados ao uso deste marketplace.

## Colors

Os valores oficiais ficam em [`globals.css`](apps/web/app/globals.css) e os nomes das classes em [`tailwind.config.ts`](apps/web/tailwind.config.ts). Ambos os temas usam os mesmos tokens semânticos.

| Papel | Token | Uso |
|---|---|---|
| Marca e ação | `primary`, `on-primary` | Ação principal, links e seleção |
| Seleção | `primary-fixed`, `on-primary-fixed` | Lente ativa e destaque contextual |
| Positivo | `secondary`, `secondary-container`, `on-secondary-container` | Registro conferido e estados positivos existentes |
| Atenção e avaliação | `tertiary`, `tertiary-container` | Avisos e estrelas |
| Erro | `error`, `on-error`, `error-container`, `on-error-container` | Falha, ação destrutiva e erro de formulário |
| Conteúdo | `on-surface`, `on-surface-variant`, `outline` | Texto principal, auxiliar e metadados |
| Limites | `outline-variant`, `outline-control` | Divisória decorativa e limite de campo ou controle |

Os níveis `surface-container-lowest`, `-low`, `surface-container`, `-high` e `-highest` formam cinco superfícies distintas, além do fundo `surface`. O primeiro acolhe cartões e campos; os seguintes organizam linhas agrupadas, áreas de ênfase e controles. As cores de texto legível são testadas sobre todos esses níveis.

## Typography

Inter é a fonte operacional, incluindo títulos, rótulos, dados e controles. Quicksand é reservada à marca e à comunicação da landing, por meio de `font-brand` e `--font-titulo`. As fontes são locais.

A escala existente em rem mantém títulos entre 1,25 e 2 rem, títulos de seção em 1,125 rem, corpo em 0,875–1 rem e metadados em 0,75 rem. Campos mobile usam pelo menos 1 rem. Valores, datas e contagens que precisam de alinhamento usam `tabular-nums`.

## Layout

- A navegação é definida por papel em [`navegacao.ts`](apps/web/lib/navegacao.ts). Em telas mobile e tablet ficam a barra superior e a barra inferior; a partir de 1024 px, a navegação principal fica no topo.
- A busca pública e o painel usam um conteúdo de até `max-w-5xl`. A barra desktop pode chegar a `max-w-6xl` para acomodar seus controles. No mobile, as barras respeitam as safe areas.
- Espaçamentos seguem a escala de 4, 8, 16, 24 e 32 px. Os controles de interação priorizam uma área mínima de 44 × 44 px.

## Elevation & Depth

Cartões, listas e campos usam superfícies sólidas acetinadas. O vidro pertence à navegação, ações e sobreposições. As variantes, fallback e regras de uso ficam no [ADR 0001](docs/decisions/0001-regra-de-vidro.md).

As classes `neu-*` existentes continuam disponíveis para compatibilidade, com elevação discreta e limite de controle perceptível. Para cartões novos dentro de fluxos autorizados, usar `.cartao-superficie`. O design mantém contraste e focos visíveis quando sombras ou transparências forem reduzidas pelo sistema.

## Shapes

Raios de 12 px nos campos, 16 px nos cartões, pílulas nos controles compactos e cantos arredondados maiores nas barras flutuantes. Ícones usam Material Symbols; `MaterialIcon` aceita um tamanho explícito quando ele é variável.

## Components

| Padrão de referência do Válise One | Implementação do SaúdeConecta |
|---|---|
| AppShell, Topbar e seleção em vidro | `CascaDaNavegacao`, `BarraSuperior`, `BarraInferior`, `.vidro-selecao` |
| PageHeader e SectionHeader | `Header`, `TituloDeBloco` |
| Cartões de conteúdo | `.cartao-superficie`, `ProfessionalCard`, `DemandCard`, `CARTAO` dos blocos do início |
| StatusIndicator | `StatusBadge`, `Contador` |
| LoadingState | `Skeleton` e cartões de esqueleto |
| ConfirmDialog e feedback importante | `ConfirmarAcao`, `AvisoDialogo`, `ModalLimite` (Radix Dialog, painel sólido adaptado ao mobile) |
| Material e movimento | Tokens CSS `--vidro-*`, `--duracao-*`, `--ease-ui`; comportamento nativo ou Radix conforme o componente |

As rotas, ações, dados e permissões vêm da implementação existente e do [escopo contratado](docs/escopo-planos.md). Os padrões acima são os componentes já presentes na interface.

## Relação com o kit Apple

O kit Apple Design (e o Liquid Glass das diretrizes de materiais da Apple) é referência de acabamento, não de identidade. Onde ele diverge do SaúdeConecta, vale a regra do nicho: quem usa está trabalhando (plantão, escala, família procurando cuidado) e precisa ler dados de saúde com rapidez e confiança. Conferido em 2026-12-22.

| Aspecto | Kit Apple | SaúdeConecta | Por quê |
|---|---|---|---|
| Cor de destaque | Azul único (`#0071E3`) | Roxo da marca na ação, teal no positivo | Identidade do [material original](docs/design/telas/_assets/identidade_visual.png) |
| Fundo e superfícies | Branco/preto puros e três degraus | `surface` lavanda e cinco níveis de superfície | Agrupar listas e estados de painel sem caixas extras |
| Fonte e ícones | SF Pro e SF Symbols | Inter (operação), Quicksand (marca) e Material Symbols | Fontes locais e licença livre na web |
| Vidro | Translúcido sobre o conteúdo | `.vidro` a 88% sobre o tema; translúcido só sobre foto (`.vidro-midia`) | Texto legível sobre dados; o vidro fica na navegação e nas ações (ADR 0001) |
| Cartões | Fundo, borda e sombra | Igual: `.cartao-superficie`, sólido | Converge |
| Raios | Mínimo de 8 px | 12 px em campos, 16 px em cartões | Converge |
| Curva | `cubic-bezier(0.25, 0.1, 0.25, 1)` em tudo | `--ease-ui` (saída suave) e `--mola` (diálogos e controle segmentado) | Mantidas: já respondem ao toque e combinam com o vidro |
| Duração | 0,3 a 0,6 s; tema em 0,4 s em todos os elementos | 150 ms (`--duracao-rapida`) e 240 ms (`--duracao-ui`), só nas superfícies | Ação frequente e celular lento (T-017); durações soltas ainda a trocar por tokens (T-034) |
| Toque | Botão encolhe ao pressionar | `.vidro-acento` a 97% | Converge |
| Hover que eleva cartão, conteúdo que surge ao rolar, entrada em sequência, transição entre páginas | Presentes | Ausentes | A avaliar com o app construído (F-039); no painel, só o que ajudar a entender estado |
| Movimento reduzido | Respeitado | Respeitado, com transparência e contraste do sistema | Converge |

## Do's and Don'ts

- Usar cores semânticas e texto acompanhado de ícone nos estados relevantes. A verificação pública usa a expressão “Registro conferido pelo SaúdeConecta” conforme o F-031.
- Preservar contraste AA para textos comuns e contraste de 3:1 nos limites que identificam controles.
- Usar movimento para feedback de estado, com redução de movimento, transparência e alto contraste respeitados.
- Manter os planos, mensagens e informações fiéis às capacidades reais do aplicativo.
- Evitar vidro sobre listas, cartões de profissionais e detalhes de demandas; priorizar o conteúdo dessas superfícies.
