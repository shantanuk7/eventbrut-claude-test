import { env } from '../config/env.js'

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000

const isProduction = env.nodeEnv === 'production'

export function setAuthCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: isProduction ? 'none' : 'lax',
    secure: isProduction,
    maxAge: SEVEN_DAYS_MS,
  })
}

export function clearAuthCookie(res) {
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: isProduction ? 'none' : 'lax',
    secure: isProduction,
  })
}
