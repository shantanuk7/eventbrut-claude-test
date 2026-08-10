import { verifyToken } from '../utils/jwt.js'
import { UnauthorizedError } from '../utils/errors.js'

export function requireAuth(req, res, next) {
  const token = req.cookies?.token
  if (!token) {
    return next(new UnauthorizedError('Authentication required'))
  }

  try {
    const payload = verifyToken(token)
    req.user = { id: payload.sub, role: payload.role }
    next()
  } catch {
    next(new UnauthorizedError('Invalid or expired session'))
  }
}

export function attachUserIfPresent(req, res, next) {
  const token = req.cookies?.token
  if (!token) return next()

  try {
    const payload = verifyToken(token)
    req.user = { id: payload.sub, role: payload.role }
  } catch {
    // ignore invalid/expired token on public routes
  }
  next()
}
