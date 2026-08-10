import { apiClient } from './client'

export function listEvents() {
  return apiClient.get('/events').then((res) => res.data)
}

export function listMyEvents() {
  return apiClient.get('/events/mine').then((res) => res.data)
}

export function getEvent(id) {
  return apiClient.get(`/events/${id}`).then((res) => res.data)
}

export function createEvent(data) {
  return apiClient.post('/events', data).then((res) => res.data)
}

export function updateEvent(id, data) {
  return apiClient.put(`/events/${id}`, data).then((res) => res.data)
}

export function deleteEvent(id) {
  return apiClient.delete(`/events/${id}`).then((res) => res.data)
}

export function listAttendees(id) {
  return apiClient.get(`/events/${id}/attendees`).then((res) => res.data)
}
