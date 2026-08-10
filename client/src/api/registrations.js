import { apiClient } from './client'

export function registerForEvent(eventId) {
  return apiClient.post('/registrations', { eventId }).then((res) => res.data)
}

export function listMyRegistrations() {
  return apiClient.get('/registrations/mine').then((res) => res.data)
}

export function cancelRegistration(id) {
  return apiClient.delete(`/registrations/${id}`).then((res) => res.data)
}
