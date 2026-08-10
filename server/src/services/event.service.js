import { prisma } from '../lib/prisma.js'
import { BadRequestError, ForbiddenError, NotFoundError } from '../utils/errors.js'

const REQUIRED_FIELDS = ['title', 'description', 'dateTime', 'location']

export async function listUpcoming() {
  const events = await prisma.event.findMany({
    where: { dateTime: { gte: new Date() } },
    orderBy: { dateTime: 'asc' },
    include: { _count: { select: { registrations: true } } },
  })
  return events.map(toPublicEvent)
}

export async function listMine(managerId) {
  const events = await prisma.event.findMany({
    where: { managerId },
    orderBy: { dateTime: 'asc' },
    include: { _count: { select: { registrations: true } } },
  })
  return events.map(toPublicEvent)
}

export async function getById(id, userId) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: { _count: { select: { registrations: true } } },
  })
  if (!event) throw new NotFoundError('Event not found')

  let isRegistered = false
  if (userId) {
    const registration = await prisma.registration.findUnique({
      where: { eventId_customerId: { eventId: id, customerId: userId } },
    })
    isRegistered = Boolean(registration)
  }

  return { ...toPublicEvent(event), isRegistered }
}

export async function create(managerId, data) {
  validate(data)
  const event = await prisma.event.create({
    data: {
      title: data.title,
      description: data.description,
      dateTime: new Date(data.dateTime),
      location: data.location,
      capacity: data.capacity ?? null,
      managerId,
    },
    include: { _count: { select: { registrations: true } } },
  })
  return toPublicEvent(event)
}

export async function update(id, managerId, data) {
  validate(data)
  await assertOwnership(id, managerId)

  const event = await prisma.event.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      dateTime: new Date(data.dateTime),
      location: data.location,
      capacity: data.capacity ?? null,
    },
    include: { _count: { select: { registrations: true } } },
  })
  return toPublicEvent(event)
}

export async function remove(id, managerId) {
  await assertOwnership(id, managerId)
  await prisma.event.delete({ where: { id } })
}

export async function assertOwnership(id, managerId) {
  const event = await prisma.event.findUnique({ where: { id } })
  if (!event) throw new NotFoundError('Event not found')
  if (event.managerId !== managerId) {
    throw new ForbiddenError('You do not own this event')
  }
  return event
}

function validate(data) {
  for (const field of REQUIRED_FIELDS) {
    if (!data[field]) {
      throw new BadRequestError(`${field} is required`)
    }
  }
  if (data.capacity != null && (!Number.isInteger(data.capacity) || data.capacity < 1)) {
    throw new BadRequestError('capacity must be a positive integer')
  }
}

function toPublicEvent(event) {
  const { _count, ...rest } = event
  return { ...rest, registrationCount: _count.registrations }
}
