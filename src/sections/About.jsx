export default function About() {
  return (
    <section id="sobre" className="section-pad">
      <div className="content-wrap grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
            Tecnologia com propósito.
          </h2>
          <p className="mt-6 text-lg text-cactus-700/80 leading-relaxed">
            A MandacaruSoft nasceu da vontade de transformar ideias em soluções
            digitais. Desenvolvemos software, aplicações web e soluções
            personalizadas para transformar problemas em oportunidades através
            da tecnologia.
          </p>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sunset-500/10 to-cactus-700/5" />
          <div className="relative p-10 text-center">
            <p className="text-2xl sm:text-3xl font-display font-medium text-cactus-800 leading-snug">
              Nascida no Nordeste.
              <br />
              <span className="text-sunset-600">Criada para ir além.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
