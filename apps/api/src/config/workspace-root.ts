import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const ROOT_MARKER = 'pnpm-workspace.yaml';

export function findWorkspaceRoot(start = process.cwd()): string {
  let dir = resolve(start);

  while (!existsSync(resolve(dir, ROOT_MARKER))) {
    const parent = dirname(dir);

    if (parent === dir) {
      throw new Error(`No se encontro ${ROOT_MARKER} desde ${start}.`);
    }

    dir = parent;
  }

  return dir;
}
