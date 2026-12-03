import { useEffect, useRef, useState } from 'react'

/**
 * Tracks scroll position:
 * - writes page progress (0..1) straight to the bar element's transform (no re-render per frame)
 * - returns the id of the section whose top has passed the reading line (40% down the viewport)
 */
export function useScrollSpy(ids: string[], line = 0.4) {
  const [active, setActive] = useState<string | null>(null)
  const barRef = useRef<HTMLDivElement>(null)
  // After a nav click, keep that item highlighted until the smooth scroll settles.
  const lockRef = useRef<{ id: string; timer: number } | null>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`

      const lock = lockRef.current
      if (lock) {
        window.clearTimeout(lock.timer)
        lock.timer = window.setTimeout(() => (lockRef.current = null), 200)
        return
      }

      let current: string | null = null
      if (max > 0 && window.scrollY >= max - 4) {
        current = ids[ids.length - 1] // at the very bottom, the last section wins
      } else {
        for (const id of ids) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= window.innerHeight * line) current = id
        }
      }
      setActive((prev) => (prev === current ? prev : current))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, line])

  const select = (id: string) => {
    if (lockRef.current) window.clearTimeout(lockRef.current.timer)
    lockRef.current = { id, timer: window.setTimeout(() => (lockRef.current = null), 1000) }
    setActive(id)
  }

  return { active, barRef, select }
}
