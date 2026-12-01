// One-time copy of the local CMS (content, settings, media) into the hosted admin:
//   database → Neon (DATABASE_URL), files → Cloudinary (CLOUDINARY_*), values from cms/.env.huggingface.
// Usage (in cms/, with the local Strapi stopped):  npm run push-hosted
// The hosted database is overwritten. Admin accounts are not copied: the first one comes from SEED_ADMIN_* on start.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const FILE = '.env.huggingface';
if (!fs.existsSync(FILE)) { console.error(`${FILE} not found (run in cms/)`); process.exit(1); }
const hosted = Object.fromEntries(fs.readFileSync(FILE, 'utf8').split('\n').filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
const missing = ['DATABASE_URL', 'CLOUDINARY_NAME', 'CLOUDINARY_KEY', 'CLOUDINARY_SECRET', 'SEED_ADMIN_EMAIL'].filter(k => !hosted[k]);
if (missing.length) { console.error(`Fill in ${missing.join(', ')} in ${FILE} first`); process.exit(1); }

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'woa-push-'));
const archive = path.join(dir, 'woa-export');
const run = (args, env) => {
  const r = spawnSync('npx', ['strapi', ...args], { stdio: 'inherit', env: { ...process.env, ...env } });
  if (r.status !== 0) { console.error(`strapi ${args[0]} failed`); process.exit(r.status || 1); }
};

console.log('1/2 Export from the local database…');
run(['export', '--no-encrypt', '--file', archive], {});

console.log('2/2 Import into Neon and Cloudinary (overwrites the hosted data)…');
const { SEED_ADMIN_PASSWORD, SEED_ADMIN_EMAIL, ...forImport } = hosted;
run(['import', '--force', '--file', `${archive}.tar.gz`], { ...forImport, DATABASE_CLIENT: 'postgres', DATABASE_SSL: 'true' });

fs.rmSync(dir, { recursive: true, force: true });
console.log('Done. Start (or Factory rebuild) the Hugging Face Space.');
