// backend/src/routes/ReservationRoutes.ts

import { Router } from 'express';
import { authenticateToken } from '../middleware/AuthMiddleware';
import {
  getUserReservations,
  createReservation
} from '../controllers/ReservationController';

const router = Router();

router.get('/', authenticateToken, getUserReservations);
router.post('/', authenticateToken, createReservation);

export default router;