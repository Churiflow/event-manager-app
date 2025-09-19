// backend/src/models/index.ts

import { sequelize } from '../config/database';
import { User } from './User';
import { Event } from './Event'; // Importa el nuevo modelo

import { Reservation } from './Reservation'; // Importa el nuevo modelo

// Definir las asociaciones
// Un Usuario tiene muchas Reservas
User.hasMany(Reservation, { foreignKey: 'userId' });
// Una Reserva pertenece a un Usuario
Reservation.belongsTo(User, { foreignKey: 'userId' });

// Un Evento tiene muchas Reservas
Event.hasMany(Reservation, { foreignKey: 'eventId' });
// Una Reserva pertenece a un Evento
Reservation.belongsTo(Event, { foreignKey: 'eventId' });


// Asociaciones entre modelos (si las hubiera, las definiríamos aquí más adelante)

// Sincroniza los modelos con la base de datos (solo en desarrollo)
// sequelize.sync({ alter: true }).then(() => {
//   console.log('Todos los modelos fueron sincronizados con éxito.');
// }).catch(err => {
//   console.error('No se pudieron sincronizar los modelos:', err);
// });

export { sequelize, User, Event, Reservation };