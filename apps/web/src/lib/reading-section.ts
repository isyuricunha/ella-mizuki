/** Percent root margins resolve against width, even on the vertical axis. */
export function readingMargin(height: number) {
  const inset = Math.floor(height * 0.4)
  return `-${inset}px 0px -${inset}px 0px`
}

export function observeReadingSection(onSection: (section: HTMLElement) => void) {
  const sections = document.querySelectorAll<HTMLElement>('[data-loom-section]')
  let observer: IntersectionObserver | undefined
  let previousHeight = -1
  const install = () => {
    if (window.innerHeight === previousHeight) return
    previousHeight = window.innerHeight
    observer?.disconnect()
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) onSection(entry.target)
        }
      },
      { rootMargin: readingMargin(previousHeight) },
    )
    sections.forEach((section) => observer?.observe(section))
  }
  install()
  window.addEventListener('resize', install)
  return () => {
    window.removeEventListener('resize', install)
    observer?.disconnect()
  }
}
