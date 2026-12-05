---
title: Diseño
description: El Loom, el campo de fibras vivo y la identidad de Ella.
order: 4
updated: '2026-12-04'
---

El sitio es un organismo vivo: un campo de miles de fibras finas que fluyen,
se curvan y atrapan la luz por toda la página. El lenguaje de diseño se
llama Loom. No hay ventanas, tarjetas ni cajas: el contenido reposa en
claros suaves abiertos en el campo.

## El concepto

Ella mantiene el hilo de una tarea a la siguiente. El sitio lo vuelve
literal: hilos de cobre tejen el nombre del hero a partir de fibras vivas,
y una única línea de hilo marca la navegación, los enlaces y el footer. La
paleta es negro cálido y cobre, tomados del propio cabello de Ella.

## Identidad

Sin avatar, rostro ni mascota. La identidad vive en el nombre tejido, el
motivo del hilo de cobre y la voz serifada del texto.

## Tokens

Definidos en `apps/web/src/app/[locale]/globals.css`:

- void `#0b0907` (negro cálido casi absoluto), ash `#171310` (bloques de código)
- texto: bone `#ede4d8`, mist `#c9bfae`, smoke `#9a8d7e`
- cobre `#c4763b`, hover ember `#e89a63`
- costura hairline `rgba(237, 228, 216, 0.1)`

## Tipografía

- Instrument Serif (regular e itálica) para todo el DOM; las serifs del
  sistema cubren japonés y chino simplificado.
- Anton para el nombre tejido y el número del 404.
- Nombre del hero: `clamp(4.6rem, 19vw, 17rem)`; títulos de sección
  `clamp(2.1rem, 4.4vw, 3.3rem)`. Ninguna etiqueta en mayúsculas.

## El campo

`apps/web/src/lib/loom/` es el dueño del organismo en el canvas:

- WebGL2 con quads de fibra instanciados (hasta 16 mil fibras en GPU, 4 mil en
  rasterizadores por software), fallback en
  Canvas2D y un único cuadro tejido estático con `prefers-reduced-motion`.
- Cada sección da un temperamento al campo: el hero teje el nombre, "lo
  que hago" fluye hacia adelante, "donde vivo" irradia desde el centro.
- El puntero peina las fibras, los clics lanzan pulsos y el cambio de
  sección pulsa desde el centro de la pantalla.
- El viento se siembra con la hora real de la infraestructura
  (`America/Sao_Paulo`): el ángulo de deriva da una vuelta completa por
  día y el campo amanece más tranquilo de madrugada.
- Todo el texto de exhibición es DOM real. El canvas solo pinta sobre el
  nombre del hero mientras está vivo (`html.loom-live`); la copia en el
  DOM sigue siendo seleccionable, legible por lectores de pantalla y
  rastreable.

## Motion

- Un momento orquestado: el nombre se teje desde el caos al cargar.
- Todo lo demás responde a personas: peinado del puntero, pulsos de clic,
  transiciones de sección. Nada queda en bucle por decoración.
- `prefers-reduced-motion` reduce el campo a un cuadro estático tejido y
  elimina las transiciones del DOM. El contenido debe seguir visible.

## Antipatrones

Sin chrome de SaaS, muro de tarjetas, glassmorphism, neón sobre negro,
emoji decorativo, eyebrows en mayúsculas ni gradiente decorativo. La
osadía se gasta en exactamente un lugar: el nombre tejido.
