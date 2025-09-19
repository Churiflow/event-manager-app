// backend/src/models/Event.ts

import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

interface EventAttributes {
  id?: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  capacity: number;
}

class Event extends Model<EventAttributes> implements EventAttributes {
  public id!: string;
  public title!: string;
  public description!: string;
  public date!: Date;
  public location!: string;
  public capacity!: number;
}

Event.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'Events',
  modelName: 'Event',
  timestamps: true,
});

export { Event };