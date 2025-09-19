// backend/src/controllers/ReservationController.ts

import { Request, Response } from 'express';
import { Reservation } from '../models/Reservation';
// No olvides que Event no se está usando, pero lo mantendremos
import { Event } from '../models/Event'; // Asegúrate de que esta línea esté presente
import { User } from '../models/User';
import { RequestWithUser } from '../middleware/AuthMiddleware'; 

// Obtener todas las reservas de un usuario
export const getUserReservations = async (req: RequestWithUser, res: Response): Promise<Response> => {
  // QUITAMOS el bloque try...catch para ver el error completo
  const userId = req.user!.id; 

  const reservations = await Reservation.findAll({
    where: { userId },
    include: [{ model: Event }] // <-- Volvemos a incluirlo
  });

  return res.status(200).json(reservations);
};

// Crear una nueva reserva
export const createReservation = async (req: RequestWithUser, res: Response): Promise<Response> => {
  const { eventId } = req.body;
  const userId = req.user!.id; // ID del usuario que hace la reserva

  try {
    // 1. Verificar si el evento existe
    const event = await Event.findByPk(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Evento no encontrado.' });
    }

    // 2. Contar las reservas existentes para este evento
    const reservationCount = await Reservation.count({
      where: {
        eventId: event.id,
        status: 'confirmed'
      }
    });

    // 3. Verificar si todavía hay cupo disponible
    if (reservationCount >= event.capacity) {
      return res.status(400).json({ message: 'Lo sentimos, este evento ya no tiene cupo disponible.' });
    }

    // 4. Crear la reserva
    const newReservation = await Reservation.create({
      userId,
      eventId,
      status: 'confirmed'
    });

    return res.status(201).json({ message: 'Reserva creada con éxito', reservation: newReservation });
  } catch (error) {
    console.error('Error al crear la reserva:', error);
    return res.status(500).json({ message: 'Error en el servidor.' });
  }
};