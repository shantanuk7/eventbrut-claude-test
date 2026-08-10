import { forwardRef } from 'react'

const Textarea = forwardRef(function Textarea(
  { label, error, className = '', id, ...props },
  ref,
) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-bold uppercase tracking-wide">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        className={`border-4 border-brutal-black bg-brutal-white px-3 py-2 font-bold focus:outline-none focus:ring-4 focus:ring-brutal-yellow ${className}`}
        {...props}
      />
      {error && <span className="text-sm font-bold text-brutal-red">{error}</span>}
    </div>
  )
})

export default Textarea
