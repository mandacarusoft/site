import { Globe, LayoutGrid, Braces, Workflow, Server, Puzzle, Code2 } from 'lucide-react'

const iconMap = { Globe, LayoutGrid, Braces, Workflow, Server, Puzzle }

export default function SolutionCard({ icon, title, description }) {
  const Icon = iconMap[icon] || Code2

  return (
    <div className="group relative p-8 rounded-2xl border border-cactus-700/10 bg-white hover:border-sunset-500/40 hover:shadow-[0_8px_30px_-12px_rgba(11,46,34,0.15)] transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-cactus-700/[0.06] flex items-center justify-center group-hover:bg-sunset-500 transition-colors duration-300">
        <Icon size={22} className="text-cactus-700 group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="mt-6 text-lg font-semibold text-cactus-900">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-cactus-700/75">{description}</p>
    </div>
  )
}
