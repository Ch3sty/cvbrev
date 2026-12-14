'use client'

/**
 * De fyra delarna: klick (eller Enter) på en del i listan markerar samma
 * del i exempelbrevet. Markeringen är bara utseende; all text står i
 * serverns HTML.
 */
import { useEffect } from 'react'

export default function FyraDelarVal({ id }: { id: string }) {
  useEffect(() => {
    const rot = document.getElementById(id)
    if (!rot) return
    const valj = (n: string) => {
      rot.querySelectorAll<HTMLElement>('[data-d]').forEach((el) => {
        if (el.dataset.d === n) el.setAttribute('data-aktiv', '')
        else el.removeAttribute('data-aktiv')
      })
    }
    const klick = (e: Event) => {
      const li = (e.target as HTMLElement).closest<HTMLElement>('.pbm-delar li[data-d]')
      if (!li || (e.target as HTMLElement).closest('a')) return
      if (e instanceof KeyboardEvent && e.key !== 'Enter' && e.key !== ' ') return
      if (e instanceof KeyboardEvent) e.preventDefault()
      valj(li.dataset.d!)
    }
    rot.addEventListener('click', klick)
    rot.addEventListener('keydown', klick)
    return () => {
      rot.removeEventListener('click', klick)
      rot.removeEventListener('keydown', klick)
    }
  }, [id])
  return null
}
