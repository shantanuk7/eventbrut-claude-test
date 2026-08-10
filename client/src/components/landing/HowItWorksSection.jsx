import { PartyPopper, Search, Ticket } from 'lucide-react'
import Card from '../ui/Card'

const STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Scope The Scene',
    body: "Scroll live events near you — concerts, meetups, parties, whatever's popping off.",
    accent: 'bg-brutal-yellow',
    rotate: '',
  },
  {
    icon: Ticket,
    step: '02',
    title: 'Grab Your Spot',
    body: 'Hit sign up before capacity caps out. First come, first served, no exceptions.',
    accent: 'bg-brutal-pink',
    rotate: '-rotate-1',
  },
  {
    icon: PartyPopper,
    step: '03',
    title: 'Show Up & Go Off',
    body: "You're on the list. Show up, have a blast, tell your friends.",
    accent: 'bg-brutal-green',
    rotate: '',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="border-y-4 border-brutal-black bg-brutal-white px-6 py-20">
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold uppercase sm:text-4xl">Getting In Is Stupid Easy</h2>
          <p className="font-bold opacity-70">
            Three steps. No lines, no guesswork, no &quot;sorry, we&apos;re full&quot; surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, step, title, body, accent, rotate }) => (
            <Card key={step} className={`space-y-3 ${rotate}`}>
              <div className={`inline-flex border-4 border-brutal-black p-3 ${accent}`}>
                <Icon className="h-8 w-8" strokeWidth={2.5} />
              </div>
              <p className="font-bold opacity-50">{step}</p>
              <h3 className="text-lg font-bold uppercase">{title}</h3>
              <p>{body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
