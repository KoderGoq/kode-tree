/**
 * Configuración y exportación de la aplicación Express.
 * - Crea la instancia `app` de Express.
 * - Monta middlewares y routers (aquí se monta `router` en '/').
 * - Exporta la `app` para que el fichero de entrada (`index.ts`) la inicie.
 */
import express, { Application } from 'express';

import router from './router';

// Anotación explícita para la app facilita la exportación y el tipado
const app: Application = express();

app.use('/', router);

export default app;