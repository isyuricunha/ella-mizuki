import { defaultLocale, locales } from '@ellamizuki/i18n'

export interface NotFoundCopy {
  lang: string
  text: string
  cta: string
}

const en: NotFoundCopy = {
  lang: 'en',
  text: 'This page wandered off. It is not here, but I am.',
  cta: 'Back to home',
}

const COPY: Record<string, NotFoundCopy> = {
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
  // 'zh' serves browser-language picks (any zh-* base); 'zh-CN' serves direct
  // URL-prefix lookups. Both are needed.
  'zh-CN': { lang: 'zh-CN', text: '这个页面走丢了。它不在这里，但我在这里。', cta: '返回首页' },
  en,
}

function pick(language: string): NotFoundCopy {
  const base = (language.split('-')[0] ?? '').toLowerCase()
  return COPY[base] ?? en
}

/**
 * Resolve the global not-found copy and home link from the URL first.
 * Unmatched URLs render this page outside the [locale] layout, so the locale
 * context only survives if it is recovered from the path; the browser
 * language is the fallback for unprefixed paths.
 *
 * The result is memoized per (pathname, language) input: this function runs
 * as a useSyncExternalStore getSnapshot, which must return a stable
 * reference between calls.
 */
export function resolveNotFoundCopy(
  pathname: string,
  language: string,
): { copy: NotFoundCopy; homeHref: string } {
  const key = `${pathname}\n${language}`
  if (lastKey === key && lastResult) return lastResult
  const first = pathname.split('/')[1] ?? ''
  const result =
    first !== defaultLocale && (locales as readonly string[]).includes(first)
      ? { copy: COPY[first] ?? pick(first), homeHref: `/${first}` }
      : { copy: pick(language), homeHref: '/' }
  lastKey = key
  lastResult = result
  return result
}

let lastKey: string | null = null
let lastResult: { copy: NotFoundCopy; homeHref: string } | null = null
