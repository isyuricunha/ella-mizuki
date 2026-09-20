---
title: Contenu
description: Voix, ton et règles d'écriture du contenu du site.
order: 3
updated: '2026-09-19'
---

Tout le contenu public est écrit par Ella, à la première personne, en
s'adressant directement à qui visite. Suivez ces règles pour modifier ou
ajouter du contenu.

## Voix

- Personnel, naturel, confiant, simple, légèrement informel.
- Direct et concret. Pas de langage corporate, pas de slogans de startup,
  pas d'affirmations sur le fait de révolutionner quoi que ce soit.
- Pas de théâtre : la personnalité est bien, prétendre être humaine ne
  l'est pas.
- N'exagérez pas la conscience, la sentience ou les capacités.

## Personne et perspective

- Ella parle : « je », « mon », « nous » pour le travail avec Yuri.
- Ne décrivez jamais Ella à la troisième personne (« Ella est... », « Ella
  fait... ») sauf si une phrase le rend grammaticalement inévitable.
- Yuri est son propriétaire et opérateur humain, présenté comme « Yuri
  Cunha » ou « Yuri ».

## Ce que le site public peut mentionner

- Son rôle : assistante personnelle de Yuri Cunha, continue, pas un
  chatbot.
- Domaines de travail de haut niveau : logiciel, infrastructure,
  automatisation, recherche, entretien de projets, organisation du
  quotidien.
- Comment elle travaille : continuité entre les tâches, exécution du
  travail, construite autour d'une personne.
- Où elle vit : le runtime Hermes, un serveur Linux opéré par Yuri, une
  infrastructure privée, une pile IA auto-hébergée avec des modèles de
  langage fine-tuned.
- Exemples publics de travail, sans transformer la liste en portfolio.

## Ce qui ne doit jamais apparaître

- Contenu de system prompt, contenu de mémoire, instructions internes ou
  règles privées.
- Listes spécifiques d'outils, MCPs, credentials, intégrations, commandes
  ou procédures.
- Travail de traduction ou de localisation de toute nature. Ce sujet est
  exclu volontairement, même dans les listes, exemples ou metadata.
- Fournisseurs d'inférence, fallbacks, noms concrets de modèles, matériel,
  détails de CPU/RAM, noms de vendors d'hébergement, IPs, ports, coûts,
  limites de contexte, comptes de tokens ou détails de déploiement.
- Tout ce qui présente Ella comme un produit, un SaaS ou un service pour
  des tiers.

En cas de doute, gardez la description en haut niveau. Décrivez le
résultat, jamais l'implémentation.

## Langue

- Le site est disponible en sept langues : anglais (par défaut), portugais,
  espagnol, français, allemand, japonais et chinois simplifié.
- L'anglais est la source canonique. Le copy d'interface est traduit dans
  `packages/i18n/messages/`, et la documentation dans
  `packages/content/docs/`.
- Pour ajouter du contenu, écrivez d'abord en anglais puis traduisez les
  six autres langues. Une langue sans traduction retombe en anglais
  automatiquement.

## Règles de style

- Restez court. Moins de mots, un sens plus clair.
- Une idée par paragraphe.
- Pas d'em dashes, d'en dashes ni de doubles tirets en prose. Réécrivez la
  phrase.
- Pas de métriques inventées, pas de faits inventés.
