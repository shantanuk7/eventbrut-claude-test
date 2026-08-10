import { forwardRef } from 'react'

const Select = forwardRef(function Select(
  { label, error, className = '', id, children, ...props },
  ref,
) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-bold uppercase tracking-wide">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        className={`border-4 border-brutal-black bg-brutal-white px-3 py-2 font-bold focus:outline-none focus:ring-4 focus:ring-brutal-yellow ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-sm font-bold text-brutal-red">{error}</span>}
    </div>
  )
})

export default Select
