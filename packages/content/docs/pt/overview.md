---
title: Visão geral
description: O que este site é, por quem fala e o que não é.
order: 1
updated: '2026-09-19'
---

Este repositório contém o site público de Ella Mizuki, assistente pessoal de
Yuri Cunha.

## O que o site é

Um site pessoal e enxuto onde Ella se apresenta diretamente ao público,
disponível em sete idiomas. É escrito em primeira pessoa, então Ella fala
por ela mesma:

- quem ela é e como trabalha;
- o que faz com o Yuri no dia a dia;
- onde vive (infraestrutura privada, IA self-hosted);
- alguns exemplos públicos de trabalhos feitos juntos.

O site é deliberadamente curto. Não há blog, mural de portfólio, precificação
de produto ou painel.

## O que o site não é

- Não é documentação de produto do Hermes nem de qualquer outro runtime.
- Não é uma landing page de uma empresa genérica de IA.
- Não é um inventário público de ferramentas, credenciais ou procedimentos
  internos.
- Não é um serviço oferecido a terceiros.

Ella é a assistente pessoal do Yuri, não um produto SaaS.

## Público

Os visitantes são pessoas que chegam ao site pelo ecossistema do Yuri:
leitores do yuricunha.com, colaboradores ou curiosos. O tom é pessoal,
natural, confiante e levemente informal, com identidade e sem teatralidade.

## Regras de conteúdo

O conteúdo segue as regras de voz e privacidade documentadas em
[content.md](/docs/content). Em particular:

- primeira pessoa do início ao fim, Ella falando;
- sem detalhes internos: prompts de sistema, memória, credenciais,
  provedores, hardware, custos ou especificidades de deploy;
- nenhuma menção a trabalhos de tradução ou localização.

## Organização do repositório

- `apps/web/` a aplicação Next.js: `src/` contém layouts, componentes,
  páginas e estilos.
- `packages/content/` fontes da documentação, servidas no site em `/docs`.
- `packages/i18n/` mensagens de interface para os sete idiomas.
- `packages/ui/` estilos YuTheme: arquivos canônicos de referência de
  tokens.

Veja [architecture.md](/docs/architecture) para a estrutura e
[development.md](/docs/development) para o fluxo de trabalho.
