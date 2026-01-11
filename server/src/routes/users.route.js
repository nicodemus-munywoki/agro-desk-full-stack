import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { permit } from '../middleware/roles.js';
import { getProfile, listUsers } from '../controllers/user.controller.js';

const router = Router();

router.get('/me', authMiddleware, getProfile);
router.get('/', authMiddleware, permit('admin'), listUsers);

export default router;
