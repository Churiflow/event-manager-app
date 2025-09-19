// backend/src/app.ts

import express from 'express';
import { connectDB } from './config/database';
import AuthRoutes from './routes/AuthRoutes'; // Importa las nuevas rutas
import UserRoutes from './routes/UserRoutes'; // Importa las nuevas rutas de usuario
import EventRoutes from './routes/EventRoutes'; // Importa las nuevas rutas de eventos
import ReservationRoutes from './routes/ReservationRoutes'; // Importa las nuevas rutas de reservas
import cors from 'cors'; // <-- Importa la librería cors - USAMOS CORS PARA QUE ACEPTE DIFERENTES DOMINIOS  Y NO TENGAMOS ESTE ERROR  has been blocked by CORS policy:
// ESE ERROR DE CORS SE GENERA PORQUE EN EL FRONT UTILIZAMOS PORT 5173 Y EN EL BACKEND PORT 3000
import './models/index'; // <-- Asegúrate de que esta línea esté presente

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // <-- Usa el middleware de cors   - SE APLICA ANTES PARA QUE APLIQUE A TODAS LAS RUTAS
app.use(express.json());

// Conectar a la base de datos
connectDB();

// Conectar las rutas de autenticación
app.use('/api/auth', AuthRoutes);
app.use('/api/user', UserRoutes); // Conecta las rutas de usuario
app.use('/api/events', EventRoutes); // Conecta las rutas de eventos
app.use('/api/reservations', ReservationRoutes); // Conecta las rutas de reservas

app.get('/', (req, res) => {
  res.send('API de Event Manager funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});