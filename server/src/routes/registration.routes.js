import { Router } from 'express'
import * as registrationController from '../controllers/registration.controller.js'
import { requireAuth } from '../middleware/auth.js'
import { requireRole } from '../middleware/requireRole.js'

const router = Router()

router.post('/', requireAuth, requireRole('CUSTOMER'), registrationController.create)
router.get('/mine', requireAuth, requireRole('CUSTOMER'), registrationController.listMine)
router.delete('/:id', requireAuth, requireRole('CUSTOMER'), registrationController.cancel)

export default router
