import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import * as eventsApi from '../api/events'
import * as registrationsApi from '../api/registrations'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'short' })
}

export default function EventDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    load()
  }, [id])

  function load() {
    setLoading(true)
    eventsApi
      .getEvent(id)
      .then(setEvent)
      .catch(() => setError('Event not found'))
      .finally(() => setLoading(false))
  }

  async function handleRegister() {
    setActionError('')
    setSubmitting(true)
    try {
      await registrationsApi.registerForEvent(id)
      load()
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to register')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p className="p-8 font-bold">Loading...</p>
  if (error) return <p className="p-8 font-bold text-brutal-red">{error}</p>

  const isFull = event.capacity != null && event.registrationCount >= event.capacity
  const isOwner = user?.role === 'MANAGER' && user.id === event.managerId

  return (
    <div className="mx-auto max-w-2xl p-8">
      <Card className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-2xl font-bold uppercase">{event.title}</h1>
          <Badge variant={isFull ? 'full' : 'open'}>{isFull ? 'Full' : 'Open'}</Badge>
        </div>
        <p className="font-bold">{formatDate(event.dateTime)}</p>
        <p>{event.location}</p>
        <p>{event.description}</p>
        <p className="text-sm font-bold uppercase opacity-70">
          {event.registrationCount}
          {event.capacity != null ? ` / ${event.capacity}` : ''} registered
        </p>

        {actionError && <p className="font-bold text-brutal-red">{actionError}</p>}

        {user?.role === 'CUSTOMER' &&
          (event.isRegistered ? (
            <p className="font-bold text-brutal-green">You're registered for this event.</p>
          ) : (
            <Button disabled={isFull || submitting} onClick={handleRegister}>
              {isFull ? 'Event Full' : submitting ? 'Registering...' : 'Register'}
            </Button>
          ))}

        {isOwner && (
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => navigate(`/events/${id}/edit`)}>
              Edit
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
