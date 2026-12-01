import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // behind a proxy (Hugging Face Space): the public https address, so admin links and secure cookies work
  url: env('PUBLIC_URL', env('SPACE_HOST') ? `https://${env('SPACE_HOST')}` : ''),
  proxy: { koa: env.bool('IS_PROXIED', !!env('SPACE_HOST')) },
  app: {
    keys: env.array('APP_KEYS')!,
  },
  cron: { enabled: true },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
