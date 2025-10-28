import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { connectToDatabase } from './config/db.js';
import { router } from './routes/index.js';

async function bootstrap(): Promise<void> {
  await connectToDatabase();

  const app = express();
  app.use(cors());
  app.use(helmet());
  app.use(express.json());
  app.use(morgan('dev'));

  app.use('/api', router);

  app.use((_req, res) => {
    res.status(404).json({ message: 'Not Found' });
  });

  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});


