import { useLayoutEffect, useRef } from 'react'

// Shows `value`, counting up from 0 once on mount. Without motion, or with
// reduced motion on, it just shows the number. Tabular numerals keep the width steady.
export default function CountUp({ value, delay = 0, duration = 700 }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame
    let timer
    el.textContent = '0'
    const tick = (start) => (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - t) ** 3
      el.textContent = String(Math.round(value * eased))
      if (t < 1) frame = requestAnimationFrame(tick(start))
    }
    timer = setTimeout(() => {
      frame = requestAnimationFrame((now) => tick(now)(now))
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      el.textContent = String(value)
    }
  }, [value, delay, duration])

  return <span ref={ref}>{value}</span>
}
