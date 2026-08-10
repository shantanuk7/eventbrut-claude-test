const VARIANTS = {
  neutral: 'bg-brutal-black text-brutal-white',
  open: 'bg-brutal-green text-brutal-black',
  full: 'bg-brutal-red text-brutal-white',
}

export default function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-block border-2 border-brutal-black px-2 py-1 text-xs font-bold uppercase tracking-wide ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
