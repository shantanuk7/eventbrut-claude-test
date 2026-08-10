import { Router } from 'express'
import * as eventController from '../controllers/event.controller.js'
import { requireAuth, attachUserIfPresent } from '../middleware/auth.js'
import { requireRole } from '../middleware/requireRole.js'

const router = Router()

router.get('/', eventController.listUpcoming)
router.get('/mine', requireAuth, requireRole('MANAGER'), eventController.listMine)
router.get('/:id', attachUserIfPresent, eventController.getById)
router.get('/:id/attendees', requireAuth, requireRole('MANAGER'), eventController.listAttendees)
router.post('/', requireAuth, requireRole('MANAGER'), eventController.create)
router.put('/:id', requireAuth, requireRole('MANAGER'), eventController.update)
router.delete('/:id', requireAuth, requireRole('MANAGER'), eventController.remove)

export default router
