# Auditoria de Cores Velmo Black

Referência técnica inspecionada em 02/07/2026:

https://velmoblackoficial.com.br/

As cores abaixo foram extraídas por varredura do HTML/CSS público e por estilos computados no navegador.

| Variável | HEX | RGB/RGBA | Origem na referência | Aplicação no projeto |
| --- | --- | --- | --- | --- |
| `--velmo-background-primary` | `#000000` | `rgb(0, 0, 0)` | Fundo e seções escuras | `body`, hero, footer, navegação |
| `--velmo-background-secondary` | `#0e0e0e` | `rgb(14, 14, 14)` | Gradiente computado de seção | superfícies escuras e foco |
| `--velmo-background-tertiary` | `#0a171b` | `rgb(10, 23, 27)` | Gradiente computado `linear-gradient(115deg...)` | gradiente de seções escuras |
| `--velmo-surface-primary` | `#07090b` | `rgb(7, 9, 11)` | superfície escura computada | trust bar e menus |
| `--velmo-surface-secondary` | `#0d161a` | `rgb(13, 22, 26)` | superfície computada em cards/seções | marca, painéis escuros |
| `--velmo-surface-soft` | `#161616` | `rgb(22, 22, 22)` | superfície escura computada | lightbox e galeria |
| `--velmo-accent-primary` | `#2bdee3` | `rgb(43, 222, 227)` | cor computada recorrente de destaque | botões principais, títulos auxiliares, foco |
| `--velmo-accent-secondary` | `#62bfb8` | `rgb(98, 191, 184)` | CSS/HTML da referência | gradientes, bordas e iluminação |
| `--velmo-accent-tertiary` | `#3eb7b1` | `rgb(62, 183, 177)` | CSS/HTML da referência | detalhes e labels |
| `--velmo-accent-muted` | `#53bcbb` | `rgb(83, 188, 187)` | estilo computado | variação sutil de acento |
| `--velmo-accent-deep` | `#16c0bf` | `rgb(22, 192, 191)` | estilo computado | reserva de estado ativo |
| `--velmo-text-primary` | `#ffffff` | `rgb(255, 255, 255)` | textos e botões | textos principais |
| `--velmo-text-secondary` | derivado | `rgba(255,255,255,.86)` | estilo computado | textos secundários em fundo escuro |
| `--velmo-text-muted` | `#d8d8d8` | `rgb(216, 216, 216)` | estilo computado | footer e textos auxiliares |
| `--velmo-text-dark` | `#333333` | `rgb(51, 51, 51)` | texto base computado | textos em cards claros |
| `--velmo-surface-light` | `#f5f5f5` | `rgb(245, 245, 245)` | estilo computado | superfícies claras |
| `--velmo-surface-light-secondary` | `#e9e9e9` | `rgb(233, 233, 233)` | estilo computado | gradientes de cards |
| `--velmo-border` | derivado | `rgba(255,255,255,.12)` | transparência aplicada no projeto a partir do branco exato | bordas iOS/glass |
| `--velmo-overlay` | derivado | `rgba(7,7,7,.64)` | estilo computado da referência | overlays |
| `--velmo-shadow-reference` | derivado | `rgba(0,0,0,.22) 0 40px 10px -8px` | sombra computada da referência | referência de sombra |
| `--velmo-whatsapp` | `#42a047` | `rgb(66, 160, 71)` | CSS/HTML da referência | botão WhatsApp |
| `--velmo-alert` | `#c52928` | `rgb(197, 41, 40)` | CSS/HTML da referência | cor de alerta reservada |
| `--velmo-orange` | `#ee7c30` | `rgb(238, 124, 48)` | CSS/HTML da referência | acento de apoio reservado |

Confirmações:

- O verde-lima anterior foi removido.
- `#9dcb5d`, `#b8f05a` e `#cafa80` não são mais usados no CSS.
- Cores fora do `:root` foram substituídas por variáveis ou por `rgba()` derivado de variáveis RGB.
- O botão principal usa o ciano/turquesa real `#2bdee3` e `#62bfb8`.
