import { useEffect, useRef, useState } from 'react'
import { ORG } from './format'

/** Sets the browser tab title for the current page. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${ORG.name}` : `${ORG.name} | Jobs Abroad & Further Education`
  }, [title])
}

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Counts from 0 up to `target` once the returned ref scrolls into view.
 * Returns [ref, displayedValue]; the value is null until the target is known.
 */
export function useCountUp(target, duration = 1400) {
  const ref = useRef(null)
  const [value, setValue] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (!('IntersectionObserver' in window)) { setVisible(true); return undefined }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect() }
    }, { threshold: 0.3 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (target == null || !visible) return undefined
    if (reducedMotion() || target === 0) { setValue(target); return undefined }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setValue(Math.round(target * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, visible, duration])

  return [ref, value]
}

/** Cycles through `items`, advancing every `interval` ms. */
export function useRotatingIndex(length, interval = 2800) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (length < 2 || reducedMotion()) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % length), interval)
    return () => clearInterval(id)
  }, [length, interval])
  return index
}
