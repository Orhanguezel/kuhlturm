import type { FastifyInstance } from 'fastify';

import { requireAuth } from '@ensotek/shared-backend/middleware/auth';
import { requireAdmin } from '@ensotek/shared-backend/middleware/roles';
import { env } from '@/core/env';
import { isIpBlocked } from '@/modules/ip-blocklist/service';
import { shouldSkipAuditLog, writeRequestAuditLog } from '@ensotek/shared-backend/modules/audit/service';
import { registerSharedAdmin, registerSharedPublic } from './routes/shared';
import { registerProjectAdmin, registerProjectPublic } from './routes/project';
import { registerErpServicesAdmin } from './modules/erp-services/admin.routes';

export async function registerAllRoutes(app: FastifyInstance) {
  await app.register(
    async (api) => {
      api.get('/health', async () => ({ ok: true }));

      api.addHook('onRequest', async (req, reply) => {
        if (req.url.startsWith('/api/admin')) return;
        const ip =
          (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ??
          req.socket?.remoteAddress ??
          '';
        if (!ip) return;
        if (env.AUDIT_EXCLUDE_IPS.includes(ip)) return;
        if (await isIpBlocked(ip)) {
          return reply.code(403).send({ error: { message: 'ip_blocked' } });
        }
      });

      api.addHook('onResponse', async (req, reply) => {
        try {
          if (shouldSkipAuditLog(req)) return;
          const reqId = String((req as any).id || (req as any).reqId || '');
          const elapsed =
            typeof (reply as any).elapsedTime === 'number' ? (reply as any).elapsedTime : 0;
          await writeRequestAuditLog({ req, reply, reqId, responseTimeMs: elapsed });
        } catch (err) {
          (req as any).log?.warn?.({ err }, 'audit_request_log_failed');
        }
      });

      await api.register(
        async (adminApi) => {
          /*
           * KIMLIK KAPISI — 16.09.2026'da eklendi.
           *
           * Bu kapsamda merkezi bir kapi YOKTU; her modul kendi guard'ini koyuyordu
           * ve koymayanlar kimliksiz 200 donuyordu. Canli yoklamada `/admin/contacts`,
           * `/admin/site-settings`, `/admin/storage/assets`, `/admin/custom-pages`,
           * `/admin/categories/list`, `/admin/subcategories`, `/admin/references`,
           * `/admin/library` ve `/admin/sliders` token olmadan acilabiliyordu —
           * iletisim formu kayitlari kisisel veridir.
           *
           * Kapi artik KAPSAM duzeyindedir (kompozit ve com.tr ile ayni kalip):
           * yeni bir admin modulu eklendiginde guard koymak unutulsa bile yuzey
           * acikta kalmaz. Modullerin kendi preHandler'lari yerinde birakildi.
           */
          adminApi.addHook('onRequest', requireAuth);
          adminApi.addHook('onRequest', requireAdmin);
          await registerSharedAdmin(adminApi);
          await registerProjectAdmin(adminApi);
          await adminApi.register(registerErpServicesAdmin);
        },
        { prefix: '/admin' },
      );

      await registerSharedPublic(api);
      await registerProjectPublic(api);
    },
    { prefix: '/api' },
  );
}
