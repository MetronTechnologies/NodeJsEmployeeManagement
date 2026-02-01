import express from 'express';
import routes from './routes';
import { requestLogger } from './middlewares/loggerMiddleware';
import { responseHandler } from './middlewares/responseMiddleware';
import { errorHandler } from './middlewares/errorMiddleware';


export function createServer() {


  const app = express();
  app.use(express.json());
  app.use(requestLogger);
  app.use(responseHandler);

  app.use('/api/v1', routes);

  app.use(errorHandler);

  return app;

}





