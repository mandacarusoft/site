export default function ProjectCard({ title, description, tech, status }) {
  const isUpcoming = status === 'Em breve'

  return (
    <div
      className={`flex flex-col h-full p-8 rounded-2xl border transition-all duration-300 ${
        isUpcoming
          ? 'border-dashed border-cactus-700/25 bg-transparent'
          : 'border-cactus-700/10 bg-white hover:border-sunset-500/40'
      }`}
    >
      <span className="inline-flex w-fit items-center gap-2 text-xs font-medium text-sunset-600 bg-sunset-500/10 px-3 py-1 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-sunset-500" />
        {status}
      </span>

      <h3 className="mt-5 text-xl font-semibold text-cactus-900">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-cactus-700/75 flex-1">{description}</p>

      {tech.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono text-cactus-700 bg-cactus-700/[0.06] px-2.5 py-1 rounded-md"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
