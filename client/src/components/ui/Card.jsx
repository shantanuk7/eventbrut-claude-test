export default function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`border-4 border-brutal-black shadow-brutal bg-brutal-white p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
