import { prisma } from '../lib/prisma.js'
import { hashPassword, comparePassword } from '../utils/password.js'
import { BadRequestError, ConflictError, UnauthorizedError } from '../utils/errors.js'

const ROLES = ['MANAGER', 'CUSTOMER']

export async function register({ username, password, role }) {
  if (!username || !password || !ROLES.includes(role)) {
    throw new BadRequestError('username, password and a valid role are required')
  }

  const existing = await prisma.user.findUnique({ where: { username } })
  if (existing) {
    throw new ConflictError('Username is already taken')
  }

  const passwordHash = await hashPassword(password)
  const user = await prisma.user.create({
    data: { username, passwordHash, role },
  })

  return toPublicUser(user)
}

export async function login({ username, password }) {
  const user = await prisma.user.findUnique({ where: { username } })
  if (!user) {
    throw new UnauthorizedError('Invalid username or password')
  }

  const isMatch = await comparePassword(password, user.passwordHash)
  if (!isMatch) {
    throw new UnauthorizedError('Invalid username or password')
  }

  return toPublicUser(user)
}

export async function getUserById(id) {
  const user = await prisma.user.findUnique({ where: { id } })
  return user ? toPublicUser(user) : null
}

function toPublicUser(user) {
  return { id: user.id, username: user.username, role: user.role }
}
