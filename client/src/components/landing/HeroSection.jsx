import { Link } from 'react-router-dom'
import { Calendar, MapPin, PartyPopper, Ticket, Users } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Card from '../ui/Card'

const BULLETS = [
  { icon: Calendar, text: 'Live dates, always fresh' },
  { icon: MapPin, text: 'Real venues near you' },
  { icon: Users, text: 'Capacity-limited, no overbooking' },
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b-4 border-brutal-black bg-brutal-yellow px-6 py-16 sm:py-24">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#0a0a0a 1.5px, transparent 1.5px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="relative mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <Badge className="-rotate-2">No Boring Events Allowed</Badge>
          <h1 className="text-5xl font-bold uppercase leading-tight sm:text-6xl lg:text-7xl">
            Find Your Next Favorite Thing To Do.
          </h1>
          <p className="text-lg font-bold sm:text-xl">
            EventBrut is where events get found, seats get claimed, and FOMO gets cured. Browse
            what&apos;s happening, grab your spot before it fills up, done.
          </p>

          <ul className="space-y-2">
            {BULLETS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 font-bold">
                <Icon className="h-5 w-5 shrink-0" strokeWidth={2.5} />
                {text}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#upcoming-events">
              <Button variant="secondary" className="px-6 py-3 text-lg">
                See What&apos;s On
              </Button>
            </a>
            <Link to="/login" className="font-bold underline">
              Already have an account? Log in
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex lg:flex-col lg:items-center lg:gap-6">
          <Card className="w-56 rotate-3 space-y-2 shadow-brutal-lg">
            <PartyPopper className="h-8 w-8" strokeWidth={2.5} />
            <p className="text-2xl font-bold">500+</p>
            <p className="text-sm font-bold uppercase opacity-70">Events Hosted</p>
          </Card>
          <Card className="w-56 -rotate-2 space-y-2 shadow-brutal-lg">
            <Ticket className="h-8 w-8" strokeWidth={2.5} />
            <p className="text-2xl font-bold">Instant</p>
            <p className="text-sm font-bold uppercase opacity-70">Sign-up</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
