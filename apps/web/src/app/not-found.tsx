'use client'

import Link from 'next/link'
import { useEffect, useSyncExternalStore } from 'react'

import { resolveNotFoundCopy } from '@/lib/not-found-copy'

const EN_COPY = {
  lang: 'en',
  text: 'This page wandered off. It is not here, but I am.',
  cta: 'Back to home',
}

const noopSubscribe = () => () => {}

function useDetected() {
  // The locale comes from the URL path first: unmatched URLs render this
  // page outside the [locale] layout, so the locale context only survives
  // if it is recovered from the path. The browser language is the fallback
  // for unprefixed paths, and the server snapshot is English so the
  // prerendered HTML always matches the first client render.
  const { copy, homeHref } = useSyncExternalStore(
    noopSubscribe,
    () => resolveNotFoundCopy(window.location.pathname, navigator.language),
    () => ({ copy: EN_COPY, homeHref: '/' }),
  )

  useEffect(() => {
    document.title = '404 | Ella Mizuki'
    document.documentElement.lang = copy.lang
  }, [copy])

  return { copy, homeHref }
}

export default function RootNotFound() {
  const { copy, homeHref } = useDetected()

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        body {
          background: #000000;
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
          color: #15130f;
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
        <Link className="nf-cta" href={homeHref}>
          {copy.cta}
        </Link>
      </main>
    </>
  )
}
