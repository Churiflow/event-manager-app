// backend/src/controllers/EventController.ts

import { Request, Response } from 'express';
import { Event } from '../models/Event';
import { Op } from 'sequelize';

// Crear un nuevo evento
export const createEvent = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { title, description, date, location, capacity } = req.body;
    const newEvent = await Event.create({ title, description, date, location, capacity });
    return res.status(201).json(newEvent);
  } catch (error) {
    return res.status(500).json({ message: 'Error al crear el evento', error });
  }
};

// Obtener todos los eventos
export const getEvents = async (req: Request, res: Response): Promise<Response> => {
  try {
    const events = await Event.findAll({
      order: [['date', 'ASC']],
    });
    return res.status(200).json(events);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener los eventos', error });
  }
};

// Obtener un solo evento por su ID
export const getEventById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (event) {
      return res.status(200).json(event);
    }
    return res.status(404).json({ message: 'Evento no encontrado' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener el evento', error });
  }
};

// Actualizar un evento por su ID
export const updateEvent = async (req: Request, res: Response): Promise<Response> => {
  try {
    const [updated] = await Event.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedEvent = await Event.findByPk(req.params.id);
      return res.status(200).json(updatedEvent);
    }
    return res.status(404).json({ message: 'Evento no encontrado' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al actualizar el evento', error });
  }
};

// Eliminar un evento por su ID
export const deleteEvent = async (req: Request, res: Response): Promise<Response> => {
  try {
    const deleted = await Event.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(204).json({ message: 'Evento eliminado' });
    }
    return res.status(404).json({ message: 'Evento no encontrado' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar el evento', error });
  }
};