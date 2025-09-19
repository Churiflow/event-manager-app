// // backend/src/routes/UserRoutes.ts

// import { Router } from 'express';
// import { authenticateToken } from '../middleware/AuthMiddleware';
// import { User } from '../models/User';

// const router = Router();

// // Ruta para obtener el perfil del usuario logueado
// router.get('/profile', authenticateToken, async (req, res) => {
//   try {
//     const user = await User.findByPk(req.user.id);
//     if (!user) {
//       return res.status(404).json({ message: 'Usuario no encontrado.' });
//     }
//     res.json({ id: user.id, name: user.name, email: user.email });
//   } catch (error) {
//     res.status(500).json({ message: 'Error al obtener el perfil del usuario.' });
//   }
// });

// export default router;

// backend/src/routes/UserRoutes.ts

import { Router, Response } from 'express';
import { authenticateToken, RequestWithUser } from '../middleware/AuthMiddleware';
import { User } from '../models/User';

const router = Router();

// Ruta para obtener el perfil del usuario logueado
router.get('/profile', authenticateToken, async (req: RequestWithUser, res: Response) => {
  try {
    const user = await User.findByPk(req.user!.id);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado.' });
    }
    res.json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el perfil del usuario.' });
  }
});

export default router;