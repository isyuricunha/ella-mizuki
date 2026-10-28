'use client'

import { useEffect } from 'react'

import { decodeFragment } from '@/lib/fragment'

/**
 * Client bootstrap for the document shell: adds the `js` class (used by
 * CSS to gate JS-driven styles) and restores in-page anchors on load.
 */
export function Boot() {
  useEffect(() => {
    document.documentElement.classList.add('js')

    const hash = decodeFragment(window.location.hash.slice(1))
    if (hash) {
      const target = document.getElementById(hash)
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'auto', block: 'start' })
        })
      }
    }
  }, [])

  return null
}
