import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = realpathSync(join(dirname(fileURLToPath(import.meta.url)), '..'));
const astroBin = join(projectDir, 'node_modules', 'astro', 'bin', 'astro.mjs');
const result = spawnSync(process.execPath, [astroBin, ...process.argv.slice(2)], {
  cwd: projectDir,
  stdio: 'inherit',
  env: process.env,
});

process.exit(result.status ?? 1);
