import Button from '../components/Button.jsx'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="section-pad">
      <div className="content-wrap">
        <div className="relative overflow-hidden rounded-3xl bg-cactus-900 px-8 py-16 sm:px-16 sm:py-20 text-center">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sunset-500/20 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl sm:text-4xl font-semibold text-white max-w-xl mx-auto leading-tight">
            Tem uma ideia? Vamos transformá-la em software.
          </h2>
          <p className="relative mt-5 text-cactus-100/70 max-w-lg mx-auto leading-relaxed">
            Conte-nos o que você está pensando. Podemos ajudar a transformar
            sua ideia em uma solução digital.
          </p>
          <div className="relative mt-9">
            <Button href="#contato">
              Começar um projeto
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
