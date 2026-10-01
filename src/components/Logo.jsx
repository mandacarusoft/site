import logo from '../assets/logo.png'

/**
 * Logo oficial da MandacaruSoft.
 * Não altere o arquivo de origem, cores ou proporções — apenas o tamanho de exibição.
 */
export default function Logo({ className = 'h-12', withWordmark = true }) {
  return (
    <a href="#inicio" className="flex items-center gap-3 shrink-0" aria-label="MandacaruSoft — início">
      <img
        src={logo}
        alt="MandacaruSoft"
        className={`${className} w-auto object-contain select-none`}
        draggable="false"
      />
      {!withWordmark && <span className="sr-only">MandacaruSoft</span>}
    </a>
  )
}
