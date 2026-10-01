export default function SectionHeading({ title, description, align = 'left' }) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-14`}>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-cactus-700/80 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
