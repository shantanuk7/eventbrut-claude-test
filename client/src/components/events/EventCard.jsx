import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export default function EventCard({ event }) {
  const isFull = event.capacity != null && event.registrationCount >= event.capacity

  return (
    <Link to={`/events/${event.id}`}>
      <Card className="h-full space-y-2 transition-transform hover:-translate-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold uppercase">{event.title}</h3>
          <Badge variant={isFull ? 'full' : 'open'}>{isFull ? 'Full' : 'Open'}</Badge>
        </div>
        <p className="text-sm font-bold">{formatDate(event.dateTime)}</p>
        <p className="text-sm">{event.location}</p>
        <p className="text-xs font-bold uppercase opacity-70">
          {event.registrationCount}
          {event.capacity != null ? ` / ${event.capacity}` : ''} registered
        </p>
      </Card>
    </Link>
  )
}
