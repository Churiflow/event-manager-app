// backend/src/models/Reservation.ts

import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import { User } from './User';
import { Event } from './Event';

interface ReservationAttributes {
  id?: string;
  userId: string;
  eventId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

class Reservation extends Model<ReservationAttributes> implements ReservationAttributes {
  public id!: string;
  public userId!: string;
  public eventId!: string;
  public status!: 'pending' | 'confirmed' | 'cancelled';
}

Reservation.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id',
    },
  },
  eventId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Events',
      key: 'id',
    },
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'),
    defaultValue: 'confirmed',
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'Reservations',
  modelName: 'Reservation',
  timestamps: true,
});

export { Reservation };