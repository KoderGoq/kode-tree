/**
 * Router principal de la aplicación.
 * - Aquí se definen las rutas HTTP y sus handlers.
 * - Exporta un `Router` de Express que se monta en `server.ts`.
 */

import { Router } from 'express';

const router: Router = Router();

// Rutas
router.get('/', (req, res) => {
  // Respuesta simple para la ruta raíz
  res.send('Hola mundo en Express xd');
});

export default router;