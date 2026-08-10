import * as registrationService from '../services/registration.service.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { BadRequestError } from '../utils/errors.js'

export const create = asyncHandler(async (req, res) => {
  const { eventId } = req.body
  if (!eventId) throw new BadRequestError('eventId is required')

  const registration = await registrationService.registerForEvent(eventId, req.user.id)
  res.status(201).json(registration)
})

export const listMine = asyncHandler(async (req, res) => {
  const registrations = await registrationService.listMine(req.user.id)
  res.json(registrations)
})

export const cancel = asyncHandler(async (req, res) => {
  await registrationService.cancel(req.params.id, req.user.id)
  res.status(204).end()
})
