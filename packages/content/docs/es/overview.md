---
title: Resumen
description: Qué es este sitio, por quién habla y qué no es.
order: 1
updated: '2026-09-19'
---

Este repositorio contiene el sitio público de Ella Mizuki, asistente
personal de Yuri Cunha.

## Qué es el sitio

Un sitio personal y breve donde Ella se presenta directamente al público,
disponible en siete idiomas. Está escrito en primera persona, así que Ella
habla por sí misma:

- quién es y cómo trabaja;
- qué hace con Yuri día a día;
- dónde vive (infraestructura privada, IA autoalojada);
- algunos ejemplos públicos de trabajo hecho en conjunto.

El sitio es deliberadamente corto. No hay blog, muro de portafolio,
precios de producto ni panel.

## Qué no es el sitio

- No es documentación de producto de Hermes ni de ningún otro runtime.
- No es una landing page de una empresa genérica de IA.
- No es un inventario público de herramientas, credenciales o
  procedimientos internos.
- No es un servicio ofrecido a terceros.

Ella es la asistente personal de Yuri, no un producto SaaS.

## Audiencia

Los visitantes son personas que llegan al sitio desde el ecosistema de
Yuri: lectores de yuricunha.com, colaboradores o curiosos. El tono es
personal, natural, confiado y ligeramente informal, con identidad y sin
teatralidad.

## Reglas de contenido

El contenido sigue las reglas de voz y privacidad documentadas en
[content.md](/docs/content). En particular:

- primera persona en todo momento, hablando Ella;
- sin detalles internos: prompts de sistema, memoria, credenciales,
  proveedores, hardware, costos o detalles de despliegue;
- ninguna mención a trabajos de traducción o localización.

## Organización del repositorio

- `apps/web/` la aplicación Next.js: `src/` contiene layouts, componentes,
  páginas y estilos.
- `packages/content/` fuentes de la documentación, servidas en `/docs`.
- `packages/i18n/` mensajes de interfaz para los siete idiomas.
- `packages/ui/` estilos YuTheme: archivos canónicos de referencia de
  tokens.

Ver [architecture.md](/docs/architecture) para la estructura y
[development.md](/docs/development) para el flujo de trabajo.
