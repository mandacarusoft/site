import SectionHeading from '../components/SectionHeading.jsx'
import { processSteps } from '../data/process.js'

export default function Process() {
  return (
    <section className="section-pad bg-sand-100/60">
      <div className="content-wrap">
        <SectionHeading title="Como trabalhamos" />

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          <div
            className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-cactus-700/15"
            aria-hidden="true"
          />

          {processSteps.map((step) => (
            <div key={step.number} className="relative">
              <div className="flex items-center gap-3 lg:block">
                <span className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-sand-50 border border-cactus-700/15 text-sunset-600 font-mono text-sm font-medium">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-cactus-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cactus-700/75">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
