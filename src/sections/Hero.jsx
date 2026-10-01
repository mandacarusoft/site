import Button from '../components/Button.jsx'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="content-wrap px-6 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-sunset-600">
            <span className="w-1.5 h-1.5 rounded-full bg-sunset-500" />
            Startup de tecnologia
          </span>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-cactus-900">
            Tecnologia que transforma ideias em soluções.
          </h1>

          <p className="mt-6 text-lg text-cactus-700/80 leading-relaxed max-w-lg">
            Desenvolvemos software, aplicações web e soluções digitais sob medida
            para transformar ideias em produtos reais.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#solucoes">
              Conheça nossas soluções
              <ArrowRight size={16} />
            </Button>
            <Button href="#contato" variant="outline">
              Fale conosco
            </Button>
          </div>
        </div>

        <HeroComposition />
      </div>
    </section>
  )
}

/**
 * Composição abstrata inspirada na identidade da logo:
 * nós conectados, linhas de código e formas geométricas,
 * usando exclusivamente as cores extraídas da marca.
 */
function HeroComposition() {
  return (
    <div className="relative mx-auto w-full max-w-md aspect-square">
      <svg
        viewBox="0 0 420 420"
        className="w-full h-full"
        role="img"
        aria-label="Composição gráfica representando conexões tecnológicas"
      >
        <defs>
          <linearGradient id="nodeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7721d" />
            <stop offset="100%" stopColor="#fdac6b" />
          </linearGradient>
        </defs>

        {/* grid de fundo */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="20"
            x2="400"
            y1={30 + i * 70}
            y2={30 + i * 70}
            stroke="#0b2e22"
            strokeOpacity="0.06"
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`v-${i}`}
            y1="20"
            y2="400"
            x1={30 + i * 70}
            x2={30 + i * 70}
            stroke="#0b2e22"
            strokeOpacity="0.06"
          />
        ))}

        {/* linhas de conexão */}
        <path
          d="M 90 300 Q 160 320 210 210 T 330 110"
          fill="none"
          stroke="#0b2e22"
          strokeWidth="1.5"
          strokeDasharray="400"
          className="animate-drawLine"
        />
        <path
          d="M 90 300 L 210 210 L 330 260"
          fill="none"
          stroke="#f7721d"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />

        {/* nós */}
        <circle cx="90" cy="300" r="7" fill="#0b2e22" />
        <circle cx="210" cy="210" r="10" fill="url(#nodeGradient)" />
        <circle cx="330" cy="260" r="6" fill="#0b2e22" />
        <circle cx="330" cy="110" r="6" fill="#0b2e22" />

        {/* card de código */}
        <g transform="translate(120, 60)">
          <rect width="170" height="100" rx="14" fill="#0b2e22" />
          <circle cx="18" cy="20" r="4" fill="#f7721d" />
          <circle cx="32" cy="20" r="4" fill="#fdac6b" opacity="0.7" />
          <circle cx="46" cy="20" r="4" fill="#ffffff" opacity="0.3" />
          <rect x="16" y="38" width="70" height="6" rx="3" fill="#ffffff" opacity="0.5" />
          <rect x="16" y="52" width="110" height="6" rx="3" fill="#f7721d" opacity="0.8" />
          <rect x="16" y="66" width="90" height="6" rx="3" fill="#ffffff" opacity="0.3" />
          <rect x="16" y="80" width="50" height="6" rx="3" fill="#ffffff" opacity="0.3" />
        </g>

        {/* card secundário */}
        <g transform="translate(230, 290)">
          <rect width="130" height="80" rx="14" fill="#ffffff" stroke="#0b2e22" strokeOpacity="0.1" />
          <rect x="16" y="18" width="98" height="8" rx="4" fill="#0b2e22" opacity="0.85" />
          <rect x="16" y="34" width="70" height="6" rx="3" fill="#0b2e22" opacity="0.25" />
          <rect x="16" y="54" width="40" height="14" rx="7" fill="#f7721d" />
        </g>
      </svg>
    </div>
  )
}
