import { FastifyPluginAsync } from 'fastify';
import { z } from 'zod';

const createQRSchema = z.object({
  name: z.string().min(2),
  type: z.enum(['URL','WIFI','VCARD','EMAIL','SMS','PHONE','PDF','EVENT','APP_DOWNLOAD','SOCIAL_LINKS','MENU','LANDING_PAGE']),
  destinationUrl: z.string().url(),
  isDynamic: z.boolean().default(true),
  styleConfig: z.record(z.any()).default({}),
});

export const qrRoutes: FastifyPluginAsync = async (app) => {
  app.post('/', async (req, reply) => {
    const payload = createQRSchema.parse(req.body);
    return reply.code(201).send({ id: 'stub_qr_id', ...payload });
  });

  app.patch('/:id', async (req) => ({ ok: true, id: (req.params as { id: string }).id }));
  app.get('/:id/analytics', async (req) => ({ ok: true, id: (req.params as { id: string }).id, points: [] }));
  app.post('/bulk', async () => ({ ok: true, enqueued: true }));
};
