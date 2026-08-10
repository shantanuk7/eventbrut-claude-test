import { useEffect, useState } from 'react'
import * as eventsApi from '../api/events'
import EventCard from '../components/events/EventCard'

export default function EventListPage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    eventsApi
      .listEvents()
      .then(setEvents)
      .catch(() => setError('Failed to load events'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-8 font-bold">Loading events...</p>
  if (error) return <p className="p-8 font-bold text-brutal-red">{error}</p>

  return (
    <div className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold uppercase">Upcoming Events</h1>
      {events.length === 0 ? (
        <p className="font-bold">No events yet. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}
