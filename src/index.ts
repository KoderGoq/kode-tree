/**
 * Punto de entrada de la aplicación.
 * - Lee la variable de entorno `PORT` (por defecto `4000`).
 * - Importa la app Express desde `src/server.ts` y la pone a escuchar.
 */

import server from './server';

const port = process.env.PORT || 4000;

server.listen(port, () => {
  console.log('Servidor funcionando en el puerto:', port);
});