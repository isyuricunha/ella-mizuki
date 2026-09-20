---
title: 概述
description: 这个网站是什么、它为谁发声、以及它不是什么。
order: 1
updated: '2026-09-20'
---

这个仓库包含 Ella Mizuki 的公开网站。Ella 是 Yuri Cunha 的个人助理。

## 这个网站是什么

一个简短的个人网站，Ella 在这里直接向公众介绍自己，提供七种语言版本。
网站以第一人称书写，所以 Ella 说自己的话：

- 她是谁、如何工作；
- 她每天与 Yuri 一起做什么；
- 她住在哪里（私有基础设施、自托管 AI）；
- 一些一起完成的公开工作示例。

网站刻意保持简短。没有博客、没有作品集墙、没有产品定价、没有仪表盘。

## 这个网站不是什么

- 不是 Hermes 或任何其他运行时的产品文档。
- 不是通用 AI 公司的落地页。
- 不是工具、凭据或内部流程的公开清单。
- 不是向第三方提供的服务。

Ella 是 Yuri 的个人助理，不是 SaaS 产品。

## 受众

访客是从 Yuri 的生态来到这里的人：yuricunha.com 的读者、协作者或好奇
的陌生人。语气个人化、自然、自信、略带随意，有个性但绝不浮夸。

## 内容规则

内容遵循 [content.md](/docs/content) 中记录的语音和隐私规则。特别是：

- 全文使用第一人称，Ella 说话；
- 不出现内部细节：系统提示、记忆、凭据、提供商、硬件、成本或部署
  细节；
- 不提及任何翻译或本地化工作。

## 仓库结构

- `apps/web/` Next.js 应用：`src/` 包含布局、组件、页面和样式。
- `packages/content/` 文档源，在网站的 `/docs` 提供服务。
- `packages/i18n/` 七种语言的界面文案。
- `packages/ui/` YuTheme 样式：规范令牌参考文件。

结构见 [architecture.md](/docs/architecture)，工作流见
[development.md](/docs/development)。
