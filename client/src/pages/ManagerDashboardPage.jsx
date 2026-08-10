import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import * as eventsApi from '../api/events'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import AttendeeList from '../components/events/AttendeeList'

function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export default function ManagerDashboardPage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attendeeModal, setAttendeeModal] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => {
    load()
  }, [])

  function load() {
    setLoading(true)
    eventsApi
      .listMyEvents()
      .then(setEvents)
      .catch(() => setError('Failed to load your events'))
      .finally(() => setLoading(false))
  }

  async function openAttendees(event) {
    const attendees = await eventsApi.listAttendees(event.id)
    setAttendeeModal({ title: event.title, attendees })
  }

  async function confirmDelete() {
    await eventsApi.deleteEvent(deleteTarget.id)
    setDeleteTarget(null)
    load()
  }

  if (loading) return <p className="p-8 font-bold">Loading...</p>
  if (error) return <p className="p-8 font-bold text-brutal-red">{error}</p>

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold uppercase">My Events</h1>
        <Link to="/events/new">
          <Button>New Event</Button>
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="font-bold">You haven't created any events yet.</p>
      ) : (
        <div className="space-y-4">
          {events.map((event) => {
            const isFull = event.capacity != null && event.registrationCount >= event.capacity
            return (
              <Card key={event.id} className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-bold uppercase">{event.title}</h2>
                  <Badge variant={isFull ? 'full' : 'open'}>{isFull ? 'Full' : 'Open'}</Badge>
                </div>
                <p className="text-sm font-bold">{formatDate(event.dateTime)}</p>
                <p className="text-sm">{event.location}</p>
                <p className="text-xs font-bold uppercase opacity-70">
                  {event.registrationCount}
                  {event.capacity != null ? ` / ${event.capacity}` : ''} registered
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    className="px-3 py-1 text-sm"
                    onClick={() => openAttendees(event)}
                  >
                    Attendees
                  </Button>
                  <Link to={`/events/${event.id}/edit`}>
                    <Button variant="secondary" className="px-3 py-1 text-sm">
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="danger"
                    className="px-3 py-1 text-sm"
                    onClick={() => setDeleteTarget(event)}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Modal
        open={Boolean(attendeeModal)}
        onClose={() => setAttendeeModal(null)}
        title={attendeeModal ? `Attendees — ${attendeeModal.title}` : ''}
      >
        {attendeeModal && <AttendeeList attendees={attendeeModal.attendees} />}
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Event"
      >
        {deleteTarget && (
          <div className="space-y-4">
            <p className="font-bold">
              Delete "{deleteTarget.title}"? This also removes all its registrations.
            </p>
            <div className="flex gap-3">
              <Button variant="danger" onClick={confirmDelete}>
                Delete
              </Button>
              <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
