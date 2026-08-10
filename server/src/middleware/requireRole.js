import { ForbiddenError } from '../utils/errors.js'

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      return next(new ForbiddenError(`Requires ${role} role`))
    }
    next()
  }
}
