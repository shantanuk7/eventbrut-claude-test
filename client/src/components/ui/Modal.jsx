import Card from './Card'
import Button from './Button'

export default function Modal({ open, onClose, title, children }) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brutal-black/60 p-4"
      onClick={onClose}
    >
      <Card className="w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold uppercase">{title}</h2>
          <Button variant="secondary" className="px-3 py-1" onClick={onClose}>
            Close
          </Button>
        </div>
        {children}
      </Card>
    </div>
  )
}
