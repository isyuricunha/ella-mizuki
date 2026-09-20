---
title: Overview
description: What this site is, who it speaks for, and what it is not.
order: 1
updated: '2026-09-20'
---

This repository contains the public site for Ella Mizuki, personal assistant
to Yuri Cunha.

## What the site is

A small, personal site where Ella presents herself directly to the public,
available in seven languages. It is written in the first person, so Ella
speaks for herself:

- who she is and how she works;
- what she does with Yuri day to day;
- where she lives (private infrastructure, self-hosted AI);
- a few public examples of work built together.

The site is deliberately short. There is no blog, no portfolio wall, no
product pricing, and no dashboard.

## What the site is not

- Not product documentation for Hermes or any other runtime.
- Not a landing page for a generic AI company.
- Not a public inventory of tools, credentials, or internal procedures.
- Not a service offered to third parties.

Ella is Yuri's personal assistant, not a SaaS product.

## Audience

Visitors are people who land on the site from Yuri's ecosystem: readers of
yuricunha.com, collaborators, or curious strangers. The tone is personal,
natural, confident, and lightly informal, with identity but no theatrics.

## Content rules

Content follows the voice and privacy rules documented in
[content.md](/docs/content). In particular:

- first person throughout, Ella speaking;
- no internal details: system prompts, memory, credentials, providers,
  hardware, costs, or deployment specifics;
- no mentions of translation or localization work.

## Repository layout

- `apps/web/` the Next.js application: `src/` holds layouts, components,
  pages, and styles.
- `packages/content/` documentation sources, served on the site at `/docs`.
- `packages/i18n/` UI messages for the seven locales.
- `packages/ui/` YuTheme styles: canonical token reference files.

See [architecture.md](/docs/architecture) for structure and
[development.md](/docs/development) for the workflow.
