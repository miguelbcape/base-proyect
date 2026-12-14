import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import { defineConfig, env } from 'prisma/config';

function loadWorkspaceEnv(): void {
  let dir = resolve(process.cwd());

  while (!existsSync(resolve(dir, 'pnpm-workspace.yaml'))) {
    const parent = dirname(dir);

    if (parent === dir) {
      throw new Error(`No se encontro pnpm-workspace.yaml desde ${process.cwd()}.`);
    }

    dir = parent;
  }

  const envFile = resolve(dir, '.env');

  if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }
}

loadWorkspaceEnv();

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
