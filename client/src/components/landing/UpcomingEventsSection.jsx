import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import * as eventsApi from '../../api/events'
import EventCard from '../events/EventCard'
import Button from '../ui/Button'

export default function UpcomingEventsSection() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    eventsApi
      .listEvents()
      .then((all) => {
        const now = new Date()
        const upcoming = all
          .filter((event) => new Date(event.dateTime) >= now)
          .filter((event) => event.capacity == null || event.registrationCount < event.capacity)
          .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime))
          .slice(0, 3)
        setEvents(upcoming)
      })
      .catch(() => setEvents([]))
  }, [])

  if (events.length === 0) return null

  return (
    <section id="upcoming-events" className="bg-brutal-black px-6 py-20 text-brutal-white">
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="space-y-2 text-center">
          <h2 className="flex items-center justify-center gap-3 text-3xl font-bold uppercase sm:text-4xl">
            <Calendar className="h-8 w-8" strokeWidth={2.5} />
            Happening Soon
          </h2>
          <p className="font-bold opacity-70">
            Real events, right now. Snag a seat before someone else does.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 text-brutal-black sm:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/register">
            <Button variant="primary">See What Else Is Happening →</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
