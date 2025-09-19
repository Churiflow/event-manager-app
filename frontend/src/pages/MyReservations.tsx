// // frontend/src/pages/MyReservations.tsx

// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Link } from 'react-router-dom';

// interface Reservation {
//   id: string;
//   Event: {
//     title: string;
//     description: string;
//     date: string;
//     location: string;
//   };
// }

// const MyReservations = () => {
//   const [reservations, setReservations] = useState<Reservation[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//   const fetchReservations = async () => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setMessage('Debes iniciar sesión para ver tus reservas.');
//         return;
//       }

//       // Añade un console.log para verificar que el token se está leyendo
//       console.log('Token encontrado:', token); 

//       const response = await axios.get(
//         'http://localhost:3000/api/reservations',
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       setReservations(response.data);
//     } catch (error) {
//       console.error('Error de API:', error); // Añade un log del error
//       setMessage('Error al cargar tus reservas. Intenta iniciar sesión de nuevo.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   fetchReservations();
// }, []);

//   if (isLoading) {
//     return <div>Cargando reservas...</div>;
//   }

//   if (message) {
//     return (
//       <div>
//         <p>{message}</p>
//         <Link to="/events">Volver a la lista de eventos</Link>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2>Mis Reservas</h2>
//       {reservations.length > 0 ? (
//         reservations.map((res) => (
//           <div key={res.id} className="reservation-card">
//             <h3>Evento: {res.Event.title}</h3>
//             <p>Descripción: {res.Event.description}</p>
//             <p>Fecha: {new Date(res.Event.date).toLocaleDateString()}</p>
//             <p>Lugar: {res.Event.location}</p>
//           </div>
//         ))
//       ) : (
//         <div>
//           <p>No tienes reservas.</p>
//           <Link to="/events">Volver a la lista de eventos</Link>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyReservations;
// 

// frontend/src/pages/MyReservations.tsx

import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import styles from '../styles/MyReservations.module.css';

interface Reservation {
  id: string;
  Event: {
    title: string;
    description: string;
    date: string;
    location: string;
  };
}

const MyReservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fetchReservations = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setMessage('Debes iniciar sesión para ver tus reservas.');
          return;
        }

        console.log('Token encontrado:', token);

        const response = await axios.get('http://localhost:3000/api/reservations', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReservations(response.data);
      } catch (error) {
        console.error('Error de API:', error);
        setMessage('Error al cargar tus reservas. Intenta iniciar sesión de nuevo.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchReservations();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const fontSize = 16;
    const columns = Math.floor(width / fontSize);

    // Lluvia amarilla
    const drops: { y: number; speed: number }[][] = Array.from({ length: columns }, () =>
      Array.from({ length: 5 }, () => ({ y: Math.random() * height / fontSize, speed: Math.random() * 1 + 0.5 }))
    );

    // Bloques grandes
    const blocks: { x: number; y: number; length: number; speed: number }[] = [];
    const createBlock = () => {
      blocks.push({
        x: Math.floor(Math.random() * columns) * fontSize,
        y: -Math.random() * 200,
        length: Math.floor(Math.random() * 20) + 10,
        speed: Math.random() * 2 + 1
      });
    };
    for (let i = 0; i < 5; i++) createBlock();

    const drawMatrix = () => {
      // Fondo rojo con algo de transparencia
      ctx.fillStyle = 'rgba(139,0,0,0.15)'; // rojo oscuro
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      // Lluvia amarilla
      for (let i = 0; i < drops.length; i++) {
        for (let j = 0; j < drops[i].length; j++) {
          const drop = drops[i][j];
          const text = Math.random() > 0.5 ? '01' : '10';
          const brightness = Math.random();
          ctx.fillStyle = brightness > 0.975 ? '#fff' : `rgba(255,255,0,${0.3 + Math.random() * 0.7})`;
          ctx.fillText(text, i * fontSize, drop.y * fontSize);
          drop.y += drop.speed;
          if (drop.y * fontSize > height && Math.random() > 0.95) {
            drop.y = 0;
            drop.speed = Math.random() * 1 + 0.5;
          }
        }
      }

      // Bloques grandes amarillos
      blocks.forEach(block => {
        for (let k = 0; k < block.length; k++) {
          const text = Math.random() > 0.5 ? '01' : '10';
          const brightness = Math.random();
          ctx.fillStyle = brightness > 0.975 ? '#fff' : `rgba(255,255,0,${0.5 + Math.random() * 0.5})`;
          ctx.fillText(text, block.x, (block.y + k) * fontSize);
        }
        block.y += block.speed;
        if (block.y * fontSize > height) {
          block.y = -block.length;
          block.x = Math.floor(Math.random() * columns) * fontSize;
          block.speed = Math.random() * 2 + 1;
          block.length = Math.floor(Math.random() * 20) + 10;
        }
      });

      requestAnimationFrame(drawMatrix);
    };

    drawMatrix();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoading) return <div className={styles.loader}>Cargando reservas...</div>;
  if (message)
    return (
      <div className={styles.message}>
        <p>{message}</p>
        <Link to="/events">Volver a la lista de eventos</Link>
      </div>
    );

  return (
    <div className={styles.reservationsContainer}>
      <canvas ref={canvasRef} className={styles.backgroundCanvas} />
      <h2>Mis Reservas</h2>
      {reservations.length > 0 ? (
        reservations.map((res) => (
          <div key={res.id} className={styles.reservationCard}>
            <h3>Evento: {res.Event.title}</h3>
            <p>Descripción: {res.Event.description}</p>
            <p>Fecha: {new Date(res.Event.date).toLocaleDateString()}</p>
            <p>Lugar: {res.Event.location}</p>
          </div>
        ))
      ) : (
        <div>
          <p>No tienes reservas.</p>
          <Link to="/events">Volver a la lista de eventos</Link>
        </div>
      )}
    </div>
  );
};

export default MyReservations;

