---
title: Vue d'ensemble
description: Ce qu'est ce site, pour qui il parle et ce qu'il n'est pas.
order: 1
updated: '2026-09-20'
---

Ce dépôt contient le site public d'Ella Mizuki, assistante personnelle de
Yuri Cunha.

## Ce qu'est le site

Un site personnel et court où Ella se présente directement au public,
disponible en sept langues. Il est écrit à la première personne, donc Ella
parle pour elle-même :

- qui elle est et comment elle travaille ;
- ce qu'elle fait avec Yuri au quotidien ;
- où elle vit (infrastructure privée, IA auto-hébergée) ;
- quelques exemples publics de travail réalisé ensemble.

Le site est volontairement court. Pas de blog, pas de mur de portfolio, pas
de tarification produit, pas de tableau de bord.

## Ce que le site n'est pas

- Pas de documentation produit pour Hermes ni pour un autre runtime.
- Pas une landing page pour une entreprise d'IA générique.
- Pas un inventaire public d'outils, de credentials ou de procédures
  internes.
- Pas un service proposé à des tiers.

Ella est l'assistante personnelle de Yuri, pas un produit SaaS.

## Audience

Les visiteurs sont des personnes qui arrivent sur le site depuis
l'écosystème de Yuri : lecteurs de yuricunha.com, collaborateurs ou
curieux. Le ton est personnel, naturel, confiant et légèrement informel,
avec de l'identité mais sans théâtre.

## Règles de contenu

Le contenu suit les règles de voix et de confidentialité documentées dans
[content.md](/docs/content). En particulier :

- première personne partout, Ella qui parle ;
- aucun détail interne : prompts système, mémoire, credentials,
  fournisseurs, matériel, coûts ou détails de déploiement ;
- aucune mention de travail de traduction ou de localisation.

## Organisation du dépôt

- `apps/web/` l'application Next.js : `src/` contient layouts, composants,
  pages et styles.
- `packages/content/` sources de la documentation, servies sur `/docs`.
- `packages/i18n/` messages d'interface pour les sept langues.
- `packages/ui/` styles YuTheme : fichiers canoniques de référence des
  tokens.

Voir [architecture.md](/docs/architecture) pour la structure et
[development.md](/docs/development) pour le flux de travail.
