---
title: Design
description: O Tear, o campo de fibras vivo e a identidade da Ella.
order: 4
updated: '2026-12-04'
---

O site é um organismo vivo: um campo de milhares de fios finos que fluem,
se curvam e pegam luz pela página inteira. A linguagem de design se chama
Tear (Loom). Não há janela, cartões ou caixas: o conteúdo senta em clareiras
suaves abertas no campo.

## O conceito

Ella mantém o fio de uma tarefa à outra. O site torna isso literal: fios de
cobre tecem o nome do hero a partir de fibras vivas, e uma única linha de
fio marca a navegação, os links e o footer. A paleta é preto quente e
cobre, tirados do próprio cabelo da Ella.

## Identidade

Sem avatar, rosto ou mascote. A identidade vive no nome tecido, no motivo
do fio de cobre e na voz serifada do texto.

## Tokens

Definidos em `apps/web/src/app/[locale]/globals.css`:

- void `#0b0907` (preto quente quase absoluto), ash `#171310` (blocos de código)
- texto: bone `#ede4d8`, mist `#c9bfae`, smoke `#9a8d7e`
- cobre `#c4763b`, hover ember `#e89a63`
- costela hairline `rgba(237, 228, 216, 0.1)`

## Tipografia

- Instrument Serif (regular e itálico) para tudo no DOM; serifs do sistema
  cobrem japonês e chinês simplificado.
- Anton para o nome de exibição tecido e o número do 404.
- Nome do hero: `clamp(4.6rem, 19vw, 17rem)`; títulos de seção
  `clamp(2.1rem, 4.4vw, 3.3rem)`. Nenhum label em caixa alta.

## O campo

`apps/web/src/lib/loom/` é o dono do organismo no canvas:

- WebGL2 com quads de fibra instanciados (até 16 mil fios em GPU, 4 mil em
  rasterizadores por software), fallback em
  Canvas2D e um único quadro tecido estático com `prefers-reduced-motion`.
- Cada seção dá um temperamento ao campo: o hero tece o nome, "o que eu
  faço" flui para frente, "onde eu vivo" irradia do centro.
- O ponteiro penteia os fios, cliques lançam pulsos e a troca de seção
  pulsa do centro da tela.
- O vento é semeado com a hora real da infraestrutura
  (`America/Sao_Paulo`): o ângulo de deriva dá uma volta completa por dia
  e o campo fica mais calmo de madrugada.
- Todo texto de exibição é DOM de verdade. O canvas só pinta por cima do
  nome do hero enquanto está vivo (`html.loom-live`); o copy no DOM
  continua selecionável, legível por leitores de tela e rastreável.

## Motion

- Um momento orquestrado: o nome se tece a partir do caos no load.
- Todo o resto responde a pessoas: pente do ponteiro, pulsos de clique,
  transições de seção. Nada entra em loop por decoração.
- `prefers-reduced-motion` reduz o campo a um quadro estático tecido e
  remove as transições do DOM. O conteúdo deve permanecer visível.

## Antipadrões

Sem chrome de SaaS, muro de cartões, glassmorphism, neon sobre preto,
emoji decorativo, eyebrows em caixa alta ou gradiente decorativo. A ousadia
gasta-se em exatamente um lugar: o nome tecido.
