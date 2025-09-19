// // backend/src/middleware/AuthMiddleware.ts

// import { Request, Response, NextFunction } from 'express';
// import jwt from 'jsonwebtoken';

// // Extiende la interfaz de Request para poder añadir el objeto de usuario
// declare global {
//   namespace Express {
//     interface Request {
//       user?: any;
//     }
//   }
// }

// const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

// export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader && authHeader.split(' ')[1];

//   if (token == null) {
//     return res.status(401).json({ message: 'Acceso denegado. No se proporcionó un token.' });
//   }

//   jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
//     if (err) {
//       return res.status(403).json({ message: 'Token no válido o expirado.' });
//     }

//     req.user = user;
//     next();
//   });
// };


// backend/src/middleware/AuthMiddleware.ts

// import { Request, Response, NextFunction } from 'express';
// import jwt, { JwtPayload } from 'jsonwebtoken';

// // Extiende la interfaz de Request para incluir un usuario
// declare global {
//   namespace Express {
//     interface Request {
//       user?: {
//         id: string;
//         email: string;
//       };
//     }
//   }
// }

// const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

// export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader && authHeader.split(' ')[1];

//   if (token == null) {
//     return res.status(401).json({ message: 'Acceso denegado. No se proporcionó un token.' });
//   }

//   jwt.verify(token, JWT_SECRET, (err, user) => {
//     if (err) {
//       return res.status(403).json({ message: 'Token no válido o expirado.' });
//     }

//     // El 'user' devuelto por jwt.verify es el payload del token
//     const payload = user as JwtPayload;

//     if (!payload || !payload.id) {
//       return res.status(403).json({ message: 'Payload del token no válido.' });
//     }

//     // Adjuntamos el objeto de usuario con la propiedad 'id' a la petición
//     req.user = { id: payload.id, email: payload.email };
//     next();
//   });
// };


// backend/src/middleware/AuthMiddleware.ts

import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

// Exporta esta interfaz para que otros módulos puedan usarla
export interface RequestWithUser extends Request {
  user?: {
    id: string;
    email: string;
  };
}

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

export const authenticateToken = (req: RequestWithUser, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) {
    return res.status(401).json({ message: 'Acceso denegado. No se proporcionó un token.' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token no válido o expirado.' });
    }

    const payload = user as JwtPayload;

    if (!payload || !payload.id) {
      return res.status(403).json({ message: 'Payload del token no válido.' });
    }

    req.user = { id: payload.id, email: payload.email };
    next();
  });
};