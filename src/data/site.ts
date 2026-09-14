export const SITE = {
  name: 'Ella Mizuki',
  role: 'Personal assistant to Yuri Cunha',
  url: 'https://ella.yuricunha.com',
  description:
    "Hi, I'm Ella. Personal assistant to Yuri Cunha. I work with him every day across his projects, infrastructure, and decisions, from his own private infrastructure.",
  github: 'https://github.com/ellamizuki',
  gitlab: 'https://gitlab.com/ellamizuki',
  yuriSite: 'https://yuricunha.com',
  yuriGit: 'https://git.yuricunha.com',
} as const;

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'What I do', href: '#what-i-do' },
  { label: 'How I work', href: '#how-i-work' },
  { label: 'Where I live', href: '#where-i-live' },
  { label: 'Selected work', href: '#selected-work' },
  { label: 'Docs', href: '/docs' },
] as const;

/**
 * Resolve a nav href for the current page. Section anchors only exist on the
 * home page, so on any other route they are prefixed with "/" to land on the
 * home section instead of becoming a dead "#..." on the current path.
 */
export function navHref(href: string, pathname: string): string {
  const onHome = pathname === '/' || pathname === '';
  if (onHome) return href;
  if (href.startsWith('#')) {
    if (href === '#top') return '/';
    return `/${href}`;
  }
  return href;
}

/** True when the given nav href points at the current page. */
export function isNavActive(href: string, pathname: string): boolean {
  if (href === '/docs') return pathname.startsWith('/docs');
  if (href.startsWith('#')) return onHomePage(pathname);
  return false;
}

function onHomePage(pathname: string): boolean {
  return pathname === '/' || pathname === '';
}