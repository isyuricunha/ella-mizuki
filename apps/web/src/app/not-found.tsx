'use client'

import Link from 'next/link'
import { useEffect, useSyncExternalStore } from 'react'

type Copy = { lang: string; text: string; cta: string }

const en: Copy = {
  lang: 'en',
  text: 'This page wandered off. It is not here, but I am.',
  cta: 'Back to home',
}

const COPY: Record<string, Copy> = {
  pt: {
    lang: 'pt',
    text: 'Essa página se perdeu. Não está aqui, mas eu estou.',
    cta: 'Voltar ao início',
  },
  es: {
    lang: 'es',
    text: 'Esta página se perdió. No está aquí, pero yo estoy.',
    cta: 'Volver al inicio',
  },
  fr: {
    lang: 'fr',
    text: "Cette page s'est égarée. Elle n'est pas ici, mais moi, je suis.",
    cta: "Retour à l'accueil",
  },
  de: {
    lang: 'de',
    text: 'Diese Seite hat sich verirrt. Sie ist nicht hier, aber ich bin da.',
    cta: 'Zur Startseite',
  },
  ja: {
    lang: 'ja',
    text: 'このページは迷子になりました。ここにはありませんが、私はここにいます。',
    cta: 'ホームに戻る',
  },
  zh: { lang: 'zh-CN', text: '这个页面走丢了。它不在这里，但我在这里。', cta: '返回首页' },
  en,
}

function pick(language: string): Copy {
  const base = (language.split('-')[0] ?? '').toLowerCase()
  return COPY[base] ?? en
}

const noopSubscribe = () => () => {}

function useDetected() {
  // Reads navigator.language only on the client (server snapshot is 'en'),
  // so the prerendered HTML always matches the first client render.
  const copy = useSyncExternalStore(
    noopSubscribe,
    () => pick(navigator.language),
    () => en,
  )

  useEffect(() => {
    document.title = '404 | Ella Mizuki'
    document.documentElement.lang = copy.lang
  }, [copy])

  return copy
}

export default function RootNotFound() {
  const copy = useDetected()

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        body {
          background: #1a1813;
          color: #f4f1e8;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nf { padding: 2rem; text-align: center; max-width: 48rem; }
        .nf-code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: clamp(5rem, 18vw, 11rem);
          line-height: 1;
          letter-spacing: 0.04em;
          color: #d6a84f;
          margin: 0;
        }
        .nf-text {
          font-size: clamp(1.05rem, 2.6vw, 1.35rem);
          line-height: 1.6;
          color: #f4f1e8;
          margin: 1.5rem 0 2.25rem;
        }
        .nf-cta {
          display: inline-block;
          padding: 0.7rem 1.4rem;
          border: 1px solid #d6a84f;
          border-radius: 8px;
          color: #1a1813;
          background: #d6a84f;
          font-weight: 600;
          font-size: 0.95rem;
          text-decoration: none;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .nf-cta:hover {
          background: transparent;
          color: #d6a84f;
        }
        .nf-cta:focus-visible {
          outline: 2px solid #d6a84f;
          outline-offset: 3px;
        }
      `}</style>
      <main className="nf">
        <h1 className="nf-code">404</h1>
        <p className="nf-text">{copy.text}</p>
        <Link className="nf-cta" href="/">
          {copy.cta}
        </Link>
      </main>
    </>
  )
}
