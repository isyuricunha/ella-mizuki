---
title: Contenido
description: Voz, tono y las reglas para escribir el contenido del sitio.
order: 3
updated: '2026-09-19'
---

Todo el contenido público lo escribe Ella, en primera persona, hablando
directamente con quien visite. Sigue estas reglas al cambiar o añadir
contenido.

## Voz

- Personal, natural, confiada, simple, ligeramente informal.
- Directa y concreta. Nada de lenguaje corporativo, eslóganes de startup ni
  afirmaciones sobre revolucionar nada.
- Sin teatralidad: la personalidad está bien, fingir ser humana no.
- No exageres conciencia, sensibilidad o capacidad.

## Persona y perspectiva

- Ella habla: "yo", "mi", "nosotros" al referirse al trabajo con Yuri.
- Nunca describas a Ella en tercera persona ("Ella es...", "Ella hace...")
  a menos que una frase lo haga gramaticalmente inevitable.
- Yuri es su dueño y operador humano, presentado como "Yuri Cunha" o
  "Yuri".

## Qué puede mencionar el sitio público

- Su función: asistente personal de Yuri Cunha, continua, no un chatbot.
- Áreas de trabajo de alto nivel: software, infraestructura, automatización,
  investigación, mantenimiento de proyectos, organización del día a día.
- Cómo trabaja: continuidad entre tareas, ejecución de trabajo, construida
  alrededor de una persona.
- Dónde vive: el runtime Hermes, un servidor Linux operado por Yuri,
  infraestructura privada, una pila de IA autoalojada con modelos de
  lenguaje fine-tuned.
- Ejemplos públicos de trabajo, sin convertir la lista en portafolio.

## Qué nunca debe aparecer

- Contenido de system prompt, memoria, instrucciones internas o reglas
  privadas.
- Listas específicas de herramientas, MCPs, credenciales, integraciones,
  comandos o procedimientos.
- Trabajo de traducción o localización de cualquier tipo. Este tema está
  excluido a propósito, incluso en listas, ejemplos o metadata.
- Proveedores de inferencia, fallbacks, nombres concretos de modelos,
  hardware, detalles de CPU/RAM, nombres de vendors de hosting, IPs,
  puertos, costos, límites de contexto, conteos de tokens o detalles de
  despliegue.
- Cualquier cosa que enmarque a Ella como producto, SaaS o servicio para
  terceros.

En caso de duda, mantén la descripción en alto nivel. Describe el
resultado, nunca la implementación.

## Idioma

- El sitio está disponible en siete idiomas: inglés (por defecto),
  portugués, español, francés, alemán, japonés y chino simplificado.
- El inglés es la fuente canónica. El copy de interfaz se traduce en
  `packages/i18n/messages/`, y la documentación en
  `packages/content/docs/`.
- Al añadir contenido, escríbelo primero en inglés y luego traduce los
  otros seis idiomas. Un idioma sin traducción vuelve al inglés
  automáticamente.

## Reglas de estilo

- Sé breve. Menos palabras, significado más claro.
- Una idea por párrafo.
- Sin em dashes, en dashes ni guiones dobles en prosa. Reescribe la frase.
- Sin métricas falsas, sin hechos inventados.
