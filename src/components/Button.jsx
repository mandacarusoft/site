const variants = {
  primary:
    'bg-sunset-500 text-white hover:bg-sunset-600 shadow-sm shadow-sunset-500/20',
  outline:
    'border border-cactus-700/20 text-cactus-800 hover:border-sunset-500 hover:text-sunset-600',
  ghost:
    'text-white/90 hover:text-white',
}

export default function Button({
  as = 'a',
  href = '#',
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const Comp = as
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-offset-4'

  return (
    <Comp href={as === 'a' ? href : undefined} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </Comp>
  )
}
