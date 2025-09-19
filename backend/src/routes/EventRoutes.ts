// backend/src/routes/EventRoutes.ts

import { Router } from 'express';
import { authenticateToken } from '../middleware/AuthMiddleware';
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent
} from '../controllers/EventController';

const router = Router();

// Rutas públicas (cualquiera puede ver los eventos)
router.get('/', getEvents);
router.get('/:id', getEventById);

// Rutas protegidas (solo para usuarios autenticados)
router.post('/', authenticateToken, createEvent);
router.put('/:id', authenticateToken, updateEvent);
router.delete('/:id', authenticateToken, deleteEvent);

export default router;