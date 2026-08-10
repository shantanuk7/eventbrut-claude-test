import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import * as registrationsApi from '../api/registrations'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export default function MyRegistrationsPage() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    load()
  }, [])

  function load() {
    setLoading(true)
    registrationsApi
      .listMyRegistrations()
      .then(setRegistrations)
      .catch(() => setError('Failed to load your registrations'))
      .finally(() => setLoading(false))
  }

  async function handleCancel(id) {
    await registrationsApi.cancelRegistration(id)
    load()
  }

  if (loading) return <p className="p-8 font-bold">Loading...</p>
  if (error) return <p className="p-8 font-bold text-brutal-red">{error}</p>

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-8">
      <h1 className="text-3xl font-bold uppercase">My Registrations</h1>
      {registrations.length === 0 ? (
        <p className="font-bold">You haven't registered for any events yet.</p>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => (
            <Card key={reg.id} className="flex items-center justify-between gap-4">
              <div>
                <Link
                  to={`/events/${reg.event.id}`}
                  className="text-lg font-bold uppercase hover:underline"
                >
                  {reg.event.title}
                </Link>
                <p className="text-sm font-bold">{formatDate(reg.event.dateTime)}</p>
                <p className="text-sm">{reg.event.location}</p>
              </div>
              <Button
                variant="danger"
                className="px-3 py-1 text-sm"
                onClick={() => handleCancel(reg.id)}
              >
                Cancel
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
