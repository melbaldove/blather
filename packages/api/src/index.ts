import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

// Load .env from the workspace root. `pnpm --filter @blather/api dev` runs with
// cwd = packages/api, so dotenv's default cwd lookup would miss the root .env
// documented in CONTRIBUTING. Path: packages/api/{src,dist}/ → ../../.. → root.
const here = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(here, '..', '..', '..', '.env') });

import { serve } from '@hono/node-server';
import type { Server } from 'http';
import { app } from './app.js';
import { attachWebSocket } from './ws/manager.js';

const port = parseInt(process.env.PORT || '3000', 10);

const server = serve({ fetch: app.fetch, port }, (info) => {
  console.log(`blather API running on http://localhost:${info.port}`);
});

attachWebSocket(server as unknown as Server);
