import { useEffect, useRef } from 'react'

/**
 * Adiciona a classe "is-visible" a um elemento quando ele entra na viewport.
 * Usado em conjunto com a classe utilitária ".reveal" (fade + slide-up discreto).
 */
export default function useReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return ref
}
