import * as authService from '../services/auth.service.js'
import { signToken } from '../utils/jwt.js'
import { setAuthCookie, clearAuthCookie } from '../utils/cookies.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const register = asyncHandler(async (req, res) => {
  const { username, password, role } = req.body
  const user = await authService.register({ username, password, role })
  setAuthCookie(res, signToken(user))
  res.status(201).json(user)
})

export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body
  const user = await authService.login({ username, password })
  setAuthCookie(res, signToken(user))
  res.json(user)
})

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res)
  res.status(204).end()
})

export const me = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.user.id)
  res.json(user)
})
