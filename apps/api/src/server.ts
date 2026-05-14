import Fastify from 'fastify';
import rateLimit from '@fastify/rate-limit';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { qrRoutes } from './routes/qr';

export const buildServer = () => {
  const app = Fastify({ logger: true });

  app.register(helmet);
  app.register(cors, { origin: true, credentials: true });
  app.register(rateLimit, {
    max: 300,
    timeWindow: '1 minute',
    keyGenerator: (req) => req.headers['x-api-key']?.toString() ?? req.ip,
  });

  app.get('/health', async () => ({ ok: true }));
  app.register(qrRoutes, { prefix: '/v1/qr' });

  return app;
};
