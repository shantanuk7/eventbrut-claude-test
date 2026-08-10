import { prisma } from '../lib/prisma.js'
import { assertOwnership } from './event.service.js'
import { ConflictError, ForbiddenError, NotFoundError } from '../utils/errors.js'

export async function registerForEvent(eventId, customerId) {
  const existing = await prisma.registration.findUnique({
    where: { eventId_customerId: { eventId, customerId } },
  })
  if (existing) {
    throw new ConflictError('You are already registered for this event')
  }

  return prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({ where: { id: eventId } })
    if (!event) throw new NotFoundError('Event not found')

    if (event.capacity !== null) {
      const count = await tx.registration.count({ where: { eventId } })
      if (count >= event.capacity) {
        throw new ConflictError('Event is full')
      }
    }

    try {
      return await tx.registration.create({ data: { eventId, customerId } })
    } catch (err) {
      if (err.code === 'P2002') {
        throw new ConflictError('You are already registered for this event')
      }
      throw err
    }
  })
}

export async function listMine(customerId) {
  const registrations = await prisma.registration.findMany({
    where: { customerId },
    orderBy: { createdAt: 'desc' },
    include: { event: true },
  })
  return registrations
}

export async function cancel(registrationId, customerId) {
  const registration = await prisma.registration.findUnique({ where: { id: registrationId } })
  if (!registration) throw new NotFoundError('Registration not found')
  if (registration.customerId !== customerId) {
    throw new ForbiddenError('You do not own this registration')
  }
  await prisma.registration.delete({ where: { id: registrationId } })
}

export async function listAttendeesForEvent(eventId, managerId) {
  await assertOwnership(eventId, managerId)
  const registrations = await prisma.registration.findMany({
    where: { eventId },
    orderBy: { createdAt: 'asc' },
    include: { customer: { select: { id: true, username: true } } },
  })
  return registrations.map((r) => ({
    registrationId: r.id,
    registeredAt: r.createdAt,
    customer: r.customer,
  }))
}
