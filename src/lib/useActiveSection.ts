import { useEffect, useState } from 'react'

/** The id of the section now crossing the upper part of the screen. */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!enabled) {
      setActive('')
      return
    }
    const onScroll = () => {
      const line = window.innerHeight * 0.35
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(atEnd ? ids[ids.length - 1] : current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, enabled])
  return active
}
