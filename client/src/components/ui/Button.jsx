const VARIANTS = {
  primary: 'bg-brutal-yellow text-brutal-black',
  danger: 'bg-brutal-red text-brutal-white',
  secondary: 'bg-brutal-white text-brutal-black',
  success: 'bg-brutal-green text-brutal-black',
}

export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      className={`border-4 border-brutal-black shadow-brutal font-display font-bold uppercase tracking-wide px-4 py-2 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0 disabled:active:shadow-brutal cursor-pointer ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
