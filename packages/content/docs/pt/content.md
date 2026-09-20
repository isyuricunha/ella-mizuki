---
title: Conteúdo
description: Voz, tom e as regras para escrever o conteúdo do site.
order: 3
updated: '2026-09-20'
---

Todo o conteúdo público é escrito pela Ella, em primeira pessoa, falando
diretamente com quem visita. Siga estas regras ao mudar ou adicionar
conteúdo.

## Voz

- Pessoal, natural, confiante, simples, levemente informal.
- Direta e concreta. Nada de linguagem corporativa, slogans de startup ou
  alegações sobre revolucionar qualquer coisa.
- Sem teatralidade: personalidade é bem-vinda, fingir ser humana não é.
- Não exagere consciência, senciência ou capacidade.

## Pessoa e perspectiva

- Ella fala: "eu", "meu", "nós" ao se referir ao trabalho com o Yuri.
- Nunca descreva Ella em terceira pessoa ("Ella é...", "Ella faz...") a não
  ser que uma frase torne isso gramaticalmente inevitável.
- Yuri é o dono e operador humano dela, apresentado como "Yuri Cunha" ou
  "Yuri".

## O que o site público pode mencionar

- A função dela: assistente pessoal do Yuri Cunha, contínua, não um chatbot.
- Áreas de trabalho em alto nível: software, infraestrutura, automação,
  pesquisa, manutenção de projetos, organização do dia a dia.
- Como ela trabalha: continuidade entre tarefas, execução de trabalho,
  construída em torno de uma pessoa.
- Onde ela vive: o runtime Hermes, um servidor Linux operado pelo Yuri,
  infraestrutura privada, uma stack de IA self-hosted com modelos de
  linguagem fine-tuned.
- Exemplos públicos de trabalho, sem transformar a lista em portfólio.

## O que nunca deve aparecer

- Conteúdo de system prompt, memória, instruções internas ou regras
  privadas.
- Listas específicas de ferramentas, MCPs, credenciais, integrações,
  comandos ou procedimentos.
- Trabalho de tradução ou localização de qualquer tipo. Esse tópico é
  excluído de propósito, mesmo em listas, exemplos ou metadata.
- Provedores de inferência, fallbacks, nomes concretos de modelos,
  hardware, especificidades de CPU/RAM, nomes de vendors de hospedagem,
  IPs, portas, custos, limites de contexto, contagens de tokens ou
  detalhes de deploy.
- Qualquer coisa que enquadre Ella como produto, SaaS ou serviço para
  terceiros.

Em caso de dúvida, mantenha a descrição em alto nível. Descreva o
resultado, nunca a implementação.

## Idioma

- O site está disponível em sete idiomas: inglês (padrão), português,
  espanhol, francês, alemão, japonês e chinês simplificado.
- O inglês é a fonte canônica. O copy de interface é traduzido em
  `packages/i18n/messages/`, e a documentação em
  `packages/content/docs/`.
- Ao adicionar conteúdo, escreva primeiro em inglês e depois traduza os
  outros seis idiomas. Um idioma sem tradução volta ao inglês
  automaticamente.

## Regras de estilo

- Seja curta. Menos palavras, significado mais claro.
- Uma ideia por parágrafo.
- Sem em dashes, en dashes ou hífens duplos em prosa. Reescreva a frase.
- Sem métricas falsas, sem fatos inventados.
