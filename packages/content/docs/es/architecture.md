---
title: Arquitectura
description: Estructura del proyecto, flujo de datos y cómo se construye el sitio.
order: 2
updated: '2026-12-04'
---

El sitio es una aplicación Next.js 16 (App Router) construida como HTML
estático en tiempo de build, estilizada con el lenguaje de diseño Loom (un
campo de fibras vivo en el canvas) y
desplegada en Vercel. No hay runtime de servidor.

## Stack

- Next.js 16 (App Router, generación estática)
- React 19
- TypeScript
- pnpm (gestor de paquetes, versión fijada vía `packageManager`)
- Monorepo Turborepo (`apps/`, `packages/`)
- next-intl para los siete idiomas, `localePrefix: as-needed`
- El lenguaje de diseño Loom (ver [design.md](/docs/design))
- Iconos Lucide vía `lucide-react`
- Fuentes: Anton e Instrument Serif vía `next/font/local`

El JavaScript de cliente es pequeño y deliberado: el motor del campo de
fibras, el scrollspy del header y el reloj en vivo. Todo lo demás es HTML
estático.

## Estructura

```
apps/web/src/
  app/
    [locale]/
      layout.tsx            caparazón del documento, fuentes, metadata, JSON-LD
      page.tsx              home de una sola página
      docs/page.tsx         índice de documentación
      docs/[slug]/page.tsx  páginas individuales de documentación
      globals.css           tokens del Loom, estilos base, motion
    sitemap.ts              sitemap para todos los idiomas
    robots.ts
  components/
    Analytics.tsx           hook Umami, activado por env, inerte por defecto
    Clock.tsx               reloj en vivo de la infraestructura, en el cliente
    Footer.tsx
    Header.tsx              header fijo, scrollspy
    Icon.tsx                mapa de iconos Lucide, nombres tipados
    Loom.tsx                montaje del canvas, observador de secciones, pulsos
    sections/
      Hero.tsx              nombre tejido + líneas de apoyo
      About.tsx
      WhatIDo.tsx           filas de oficios
      HowIWork.tsx
      WhereILive.tsx
      SelectedWork.tsx      lista de trabajo público
  data/site.ts              constantes del sitio: URLs, navegación
  i18n/                     routing, config de request, navegación tipada
  lib/docs.ts               pipeline de markdown de las páginas de docs
  lib/loom/                 el motor del campo
    engine.ts               renderizador WebGL2 de fibras instanciadas
    fallback.ts             renderizador Canvas2D
    mask.ts                 constructor de la máscara de glifos (texto a alfa)
    states.ts               estados de flujo por sección y el viento diurno
packages/
  content/                  fuentes de docs/, leídas por idioma con fallback EN
  i18n/                     lista de idiomas + mensajes de los siete locales
```

## Localización

- Idiomas: en (por defecto, sin prefijo), pt, es, fr, de, ja, zh-CN.
- El copy de interfaz vive en `packages/i18n/messages/<locale>.json`.
- La documentación vive en `packages/content/docs/<locale>/`; cuando un
  idioma no tiene un archivo, se sirve la versión en inglés como fallback.
- Las rutas son estáticas: cada idioma y cada slug de doc se prerenderiza
  en el build mediante `generateStaticParams`.
- Los metadatos y las descripciones JSON-LD están localizados: el schema de
  cada página usa el resumen traducido del idioma.

## Pipeline de docs

Las páginas de documentación leen la carpeta `packages/content/docs/` a
través de `packages/content/src/index.ts`:

- cada doc es un archivo Markdown con frontmatter: `title`, `description`,
  `order`, `updated`;
- la app lo renderiza con remark/rehype (GFM, headings con slug,
  autolinks, HTML saneado) en `/docs/<slug>`, con índice en `/docs`;
- `@ellamizuki/content` se mantiene externo al bundle de la app
  (`serverExternalPackages`) para que las lecturas de filesystem funcionen
  en producción.

Como la colección lee la misma carpeta versionada en el repositorio, las
docs se mantienen sincronizadas: una fuente de verdad, dos vistas (página
del sitio y archivos del repo).

## Flujo de datos

- En el build: Next.js prerenderiza `/`, `/docs`, `/docs/*` para cada
  idioma.
- El contenido está prerenderizado; no hay servidor, API ni datos en
  runtime.
- Analytics (Umami) solo se inyecta cuando `NEXT_PUBLIC_UMAMI_SRC` y
  `NEXT_PUBLIC_UMAMI_WEBSITE_ID` están definidas en el build.

## Convenciones

- HTML semántico con un único `h1` por página.
- Headings de sección en orden (`h2` luego `h3`), sin saltar niveles.
- Los enlaces externos abren en una nueva pestaña con
  `rel="noopener noreferrer"`.
- Los enlaces renderizados por next-intl nunca reciben un href ya
  prefijado; el prefijo del idioma siempre lo añaden los helpers de
  navegación.
- El reduced motion se respeta en todas partes: el campo renderiza un
  cuadro estático y las transiciones del DOM quedan controladas por
  `prefers-reduced-motion`.
