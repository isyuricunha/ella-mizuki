'use client'

import { useEffect, useRef, useState } from 'react'

import { createLoom, type LoomHandle } from '@/lib/loom'

/**
 * The living field. Renders a fixed canvas behind the whole site and drives
 * it from real signals: the section in view, the pointer, clicks, and the
 * local hour at the infrastructure. Renders nothing visible itself; the
 * fibers are painted by the engine.
 *
 * If the WebGL context dies (weak or software rasterizers), the canvas is
 * remounted and the engine restarts on the Canvas2D path once.
 */
export function Loom({ maskText }: { maskText: string }) {
  const [generation, setGeneration] = useState(0)
  const forceCpuRef = useRef(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let handle: LoomHandle | null = null
    let cancelled = false
    const cleanups: Array<() => void> = []

    const fontFamily = () => {
      const probe = document.querySelector<HTMLElement>('[data-loom-font-probe]')
      return probe ? getComputedStyle(probe).fontFamily : 'sans-serif'
    }

    createLoom({
      canvas,
      weaveElement: () => document.querySelector<HTMLElement>('[data-loom-weave]'),
      maskText,
      maskFontFamily: fontFamily(),
      initialSection: 'hero',
      kind: forceCpuRef.current ? 'canvas2d' : undefined,
      onContextLost: () => {
        if (cancelled) return
        forceCpuRef.current = true
        setGeneration((gen) => gen + 1)
      },
    }).then((result) => {
      if (cancelled) {
        result?.destroy()
        return
      }
      if (!result) {
        document.documentElement.classList.add('loom-off')
        return
      }
      handle = result
      document.documentElement.classList.add('loom-live')

      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-loom-section]'))
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              handle?.setSection(entry.target.getAttribute('data-loom-section') ?? '')
            }
          }
        },
        { rootMargin: '-40% 0px -40% 0px' },
      )
      sections.forEach((section) => observer.observe(section))
      cleanups.push(() => observer.disconnect())

      const onClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null
        if (target?.closest('a, button, input, textarea, select, [role="button"]')) return
        handle?.pulse(event.clientX, event.clientY)
      }
      window.addEventListener('click', onClick)
      cleanups.push(() => window.removeEventListener('click', onClick))
    })

    return () => {
      cancelled = true
      for (const cleanup of cleanups) cleanup()
      handle?.destroy()
      handle = null
      document.documentElement.classList.remove('loom-live', 'loom-off')
    }
  }, [maskText, generation])

  return (
    <>
      <canvas key={generation} ref={canvasRef} className="loom-canvas" aria-hidden="true" />
      <span data-loom-font-probe aria-hidden="true" className="loom-font-probe" />
    </>
  )
}
