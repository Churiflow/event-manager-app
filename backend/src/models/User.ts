// backend/src/models/User.ts

import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Definir los atributos que tendrá el modelo de usuario
interface UserAttributes {
  id?: string; // UUID
  name: string;
  email: string;
  password?: string; // La contraseña no la traeremos en las consultas
}

// Definir la clase del modelo
class User extends Model<UserAttributes> implements UserAttributes {
  public id!: string;
  public name!: string;
  public email!: string;
  public password!: string;
}

// Inicializar el modelo con el esquema de la tabla
User.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'Users', // Nombre de la tabla en la base de datos
  modelName: 'User',
  timestamps: true,
});

export { User };