import * as eventService from '../services/event.service.js'
import * as registrationService from '../services/registration.service.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const listUpcoming = asyncHandler(async (req, res) => {
  const events = await eventService.listUpcoming()
  res.json(events)
})

export const listMine = asyncHandler(async (req, res) => {
  const events = await eventService.listMine(req.user.id)
  res.json(events)
})

export const getById = asyncHandler(async (req, res) => {
  const event = await eventService.getById(req.params.id, req.user?.id)
  res.json(event)
})

export const create = asyncHandler(async (req, res) => {
  const event = await eventService.create(req.user.id, req.body)
  res.status(201).json(event)
})

export const update = asyncHandler(async (req, res) => {
  const event = await eventService.update(req.params.id, req.user.id, req.body)
  res.json(event)
})

export const remove = asyncHandler(async (req, res) => {
  await eventService.remove(req.params.id, req.user.id)
  res.status(204).end()
})

export const listAttendees = asyncHandler(async (req, res) => {
  const attendees = await registrationService.listAttendeesForEvent(req.params.id, req.user.id)
  res.json(attendees)
})
