import { Link } from 'react-router-dom'
import { Briefcase } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

export default function ForManagersSection() {
  return (
    <section className="border-b-4 border-brutal-black bg-brutal-blue px-6 py-12 text-center">
      <div className="mx-auto max-w-2xl space-y-4">
        <Badge>Run The Show</Badge>
        <h2 className="flex items-center justify-center gap-3 text-2xl font-bold uppercase sm:text-3xl">
          <Briefcase className="h-7 w-7 shrink-0" strokeWidth={2.5} />
          Got An Event To Throw?
        </h2>
        <p className="font-bold">
          Set a capacity, publish it, watch the RSVPs roll in. EventBrut handles the guest list so
          you don&apos;t have to.
        </p>
        <Link to="/register" className="inline-block">
          <Button variant="secondary">Start Managing Events</Button>
        </Link>
      </div>
    </section>
  )
}
