// Configura las Rutas de la Aplicación
// frontend/src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';

// Importa los componentes que vamos a crear
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventManagement from './pages/EventManagement'; // Importa el nuevo componente
import MyReservations from './pages/MyReservations'; // Importa el nuevo componente
import ProtectedRoute from './components/ProtectedRoute'; // <-- Importa el nuevo componente

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="/manage-events" element={<ProtectedRoute><EventManagement /></ProtectedRoute>} /> {/* Nueva ruta */}
        <Route path="/my-reservations" element={<ProtectedRoute><MyReservations /></ProtectedRoute>} /> {/* Nueva ruta */}
        {/* Otras rutas que crearemos más adelante */}
      </Routes>
    </Router>
  </React.StrictMode>,
);