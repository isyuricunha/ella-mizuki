'use client'

import { useEffect, useRef } from 'react'

import { mountStarfieldDepth } from '@ellamizuki/ui/effects/starfield'

/**
 * YuTheme Starfield Depth on the fixed background layer behind the desktop
 * frame. The layer is decorative: pointer-events none, aria-hidden, mounted
 * once and disposed on unmount. The effect renders a static frame when the
 * user prefers reduced motion.
 */
export function Starfield() {
  const layerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return
    return mountStarfieldDepth(layer)
  }, [])

  return <div id="background-layer" ref={layerRef} className="starfield-layer" aria-hidden="true" />
}
