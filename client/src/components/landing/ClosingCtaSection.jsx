import { Link } from 'react-router-dom'
import { PartyPopper } from 'lucide-react'
import Button from '../ui/Button'

export default function ClosingCtaSection() {
  return (
    <section className="bg-brutal-pink px-6 py-20 text-center">
      <div className="mx-auto max-w-2xl space-y-6">
        <h2 className="flex items-center justify-center gap-3 text-3xl font-bold uppercase sm:text-4xl">
          Stop Scrolling. Start Doing.
          <PartyPopper className="h-8 w-8 -rotate-6" strokeWidth={2.5} />
        </h2>
        <p className="text-lg font-bold">Your next great night out is one click away.</p>
        <Link to="/register">
          <Button variant="secondary" className="px-6 py-3 text-lg">
            Sign Up — It&apos;s Free
          </Button>
        </Link>
      </div>
    </section>
  )
}
