import useReveal from '../hooks/useReveal.js'

/** Envolve uma seção para aplicar um fade-up discreto quando ela entra na viewport. */
export default function Reveal({ children, className = '' }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}
