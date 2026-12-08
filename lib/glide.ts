/** Eased scroll to an element; duration grows gently with distance. */
export function glideTo(el: HTMLElement, offset = 0) {
  const start = scrollY
  const target = el.getBoundingClientRect().top + scrollY - offset
  const dist = target - start
  const duration = Math.min(2200, 700 + Math.abs(dist) * 0.25)
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const t0 = performance.now()
  let cancelled = false
  const stop = () => (cancelled = true)
  addEventListener('wheel', stop, { passive: true, once: true })
  addEventListener('touchstart', stop, { passive: true, once: true })
  const step = (now: number) => {
    if (cancelled) return
    const t = Math.min(1, (now - t0) / duration)
    scrollTo(0, start + dist * ease(t))
    if (t < 1) requestAnimationFrame(step)
    else {
      removeEventListener('wheel', stop)
      removeEventListener('touchstart', stop)
    }
  }
  requestAnimationFrame(step)
}

export const GLIDE_KEY = 'glide-to'
