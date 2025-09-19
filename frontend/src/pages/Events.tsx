// ESTE CODIGO ORIGINAL ESTA FUNCIONANDO A LA PERFECCION NO BORRAR DEJARLO COMO BASE 

// // frontend/src/pages/Events.tsx

// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// interface Event {
//   id: string;
//   title: string;
//   description: string;
//   date: string;
//   location: string;
//   capacity: number;
// }

// const Events = () => {
//   const [events, setEvents] = useState<Event[]>([]);
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   // Función para obtener los eventos
//   const fetchEvents = async () => {
//     try {
//       const response = await axios.get('http://localhost:3000/api/events');
//       setEvents(response.data);
//     } catch (error) {
//       setMessage('Error al cargar los eventos.');
//     }
//   };

//   // Función para crear una reserva (requiere autenticación)
//   const handleReserve = async (eventId: string) => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setMessage('Debes iniciar sesión para reservar un evento.');
//         return;
//       }

//       const response = await axios.post(
//         'http://localhost:3000/api/reservations',
//         { eventId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       setMessage(response.data.message);
//       // Opcional: Recargar la lista de eventos o reservas
//     } catch (error: any) {
//       setMessage(error.response.data.message || 'Error al reservar el evento.');
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   return (
//     <div>
//       <h2>Lista de Eventos</h2>
//       {message && <p>{message}</p>}
//       <div className="events-list">
//         {events.length > 0 ? (
//           events.map((event) => (
//             <div key={event.id} className="event-card">
//               <h3>{event.title}</h3>
//               <p>{event.description}</p>
//               <p>Fecha: {new Date(event.date).toLocaleDateString()}</p>
//               <p>Lugar: {event.location}</p>
//               <p>Capacidad: {event.capacity}</p>
//               <button onClick={() => handleReserve(event.id)}>Reservar</button>
//             </div>
//           ))
//         ) : (
//           <p>No hay eventos disponibles en este momento.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Events;



//////_-----------------------------------------------------------
import { useState, useEffect } from 'react';
import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
import styles from '../styles/Events.module.css';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: number;
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [message, setMessage] = useState('');
  // const navigate = useNavigate();

  // ===== Parallax reactivo =====
  useEffect(() => {
    const handleScroll = () => {
      document.body.style.setProperty('--scroll', `${window.scrollY}`);
      document.body.classList.add('parallax');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/events');
      setEvents(response.data);
    } catch (error) {
      setMessage('Error al cargar los eventos.');
    }
  };

  const handleReserve = async (eventId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setMessage('Debes iniciar sesión para reservar un evento.');
        return;
      }

      const response = await axios.post(
        'http://localhost:3000/api/reservations',
        { eventId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(response.data.message);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Error al reservar el evento.');
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className={styles.container}>
      {/* Fondo con parallax */}
      <div className={styles.stars}></div>
      <div className={styles.shootingStars}></div>
      <div className={styles.dust}></div>
      <div className={styles.marsSurface}></div>

      <div className={styles.content}>
        <h2 className={styles.title}>Lista de Eventos</h2>
        {message && <p className={styles.message}>{message}</p>}
        <div className={styles.eventsList}>
          {events.length > 0 ? (
            events.map((event) => (
              <div key={event.id} className={styles.eventCard}>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p>Fecha: {new Date(event.date).toLocaleDateString()}</p>
                <p>Lugar: {event.location}</p>
                <p>Capacidad: {event.capacity}</p>
                <button
                  className={styles.button}
                  onClick={() => handleReserve(event.id)}
                >
                  Reservar
                </button>
              </div>
            ))
          ) : (
            <p>No hay eventos disponibles en este momento.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;