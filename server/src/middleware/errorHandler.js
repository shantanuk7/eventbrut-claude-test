import { AppError } from '../utils/errors.js'

const PRISMA_UNIQUE_CONSTRAINT = 'P2002'

export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message })
  }

  if (err.code === PRISMA_UNIQUE_CONSTRAINT) {
    return res.status(409).json({ message: 'Resource already exists' })
  }

  console.error(err)
  res.status(500).json({ message: 'Internal server error' })
}

export function notFoundHandler(req, res) {
  res.status(404).json({ message: 'Route not found' })
}
