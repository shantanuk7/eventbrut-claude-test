import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import * as eventsApi from '../api/events'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Button from '../components/ui/Button'

function toDatetimeLocal(iso) {
  const d = new Date(iso)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function EventFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    dateTime: '',
    location: '',
    capacity: '',
  })
  const [loading, setLoading] = useState(isEdit)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isEdit) return
    eventsApi
      .getEvent(id)
      .then((event) =>
        setForm({
          title: event.title,
          description: event.description,
          dateTime: toDatetimeLocal(event.dateTime),
          location: event.location,
          capacity: event.capacity ?? '',
        }),
      )
      .catch(() => setError('Failed to load event'))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  function handleChange(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const payload = {
      title: form.title,
      description: form.description,
      dateTime: new Date(form.dateTime).toISOString(),
      location: form.location,
      capacity: form.capacity === '' ? null : Number(form.capacity),
    }
    try {
      if (isEdit) {
        await eventsApi.updateEvent(id, payload)
      } else {
        await eventsApi.createEvent(payload)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save event')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p className="p-8 font-bold">Loading...</p>

  return (
    <div className="mx-auto max-w-xl p-8">
      <Card className="space-y-4">
        <h1 className="text-2xl font-bold uppercase">{isEdit ? 'Edit Event' : 'New Event'}</h1>
        {error && <p className="font-bold text-brutal-red">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={form.title} onChange={handleChange('title')} required />
          <Textarea
            label="Description"
            value={form.description}
            onChange={handleChange('description')}
            required
          />
          <Input
            label="Date & Time"
            type="datetime-local"
            value={form.dateTime}
            onChange={handleChange('dateTime')}
            required
          />
          <Input
            label="Location"
            value={form.location}
            onChange={handleChange('location')}
            required
          />
          <Input
            label="Capacity (optional)"
            type="number"
            min="1"
            value={form.capacity}
            onChange={handleChange('capacity')}
          />
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Event'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
