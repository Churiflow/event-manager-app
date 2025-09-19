// ESTE CODIGO ORIGINAL ESTA FUNCIONANDO CON EL ENVIO A LA BASE DE DATOS NO BORRAR


// // frontend/src/pages/EventManagement.tsx

// import React, { useState } from 'react';
// import axios from 'axios';

// interface EventFormData {
//   title: string;
//   description: string;
//   date: string;
//   location: string;
//   capacity: number;
// }

// const EventManagement = () => {
//   const [formData, setFormData] = useState<EventFormData>({
//     title: '',
//     description: '',
//     date: '',
//     location: '',
//     capacity: 0,
//   });
//   const [message, setMessage] = useState('');

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         setMessage('Debes iniciar sesión para crear un evento.');
//         return;
//       }

//       const response = await axios.post(
//         'http://localhost:3000/api/events',
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       setMessage('Evento creado con éxito!');
//       setFormData({
//         title: '',
//         description: '',
//         date: '',
//         location: '',
//         capacity: 0,
//       });
//       console.log(response.data);
//     } catch (error: any) {
//       setMessage(error.response.data.message || 'Error al crear el evento.');
//     }
//   };

//   return (
//     <div>
//       <h2>Crear Nuevo Evento</h2>
//       {message && <p>{message}</p>}
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Título:</label>
//           <input
//             type="text"
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Descripción:</label>
//           <textarea
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//           />
//         </div>
//         <div>
//           <label>Fecha:</label>
//           <input
//             type="datetime-local"
//             name="date"
//             value={formData.date}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Lugar:</label>
//           <input
//             type="text"
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Capacidad:</label>
//           <input
//             type="number"
//             name="capacity"
//             value={formData.capacity}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <button type="submit">Crear Evento</button>
//       </form>
//     </div>
//   );
// };

// export default EventManagement;


//------------------------------------------------------------------------

import React, { useState } from 'react';
import axios from 'axios';
import styles from '../styles/EventManagement.module.css'; // CSS modular

interface EventFormData {
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: number;
}

const EventManagement = () => {
  const [formData, setFormData] = useState<EventFormData>({
    title: '',
    description: '',
    date: '',
    location: '',
    capacity: 0,
  });
  const [message, setMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'capacity' ? Number(value) : value, // Asegura que capacity sea número
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setMessage('Debes iniciar sesión para crear un evento.');
        return;
      }

      const response = await axios.post(
        'http://localhost:3000/api/events',
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMessage('Evento creado con éxito!');
      setFormData({ title: '', description: '', date: '', location: '', capacity: 0 });
      console.log(response.data);
    } catch (error: any) {
      console.error(error);
      setMessage(error.response?.data?.message || 'Error al crear el evento.');
    }
  };

  return (
    <div className={styles.container}>
      {/* Fondo de estrellas solo dentro de este contenedor */}
      <div className={styles.stars}></div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>Crear Nuevo Evento</h2>
        {message && <p className={styles.message}>{message}</p>}

        <div className={styles.inputGroup}>
          <label>Título:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Descripción:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Fecha:</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Lugar:</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Capacidad:</label>
          <input
            type="number"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            required
          />
        </div>

        <button className={styles.button} type="submit">
          Crear Evento
        </button>
      </form>
    </div>
  );
};

export default EventManagement;
