import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

function checkDirectory(directory) {
  let checked = 0;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      checked += checkDirectory(file);
    } else if (/\.(mjs|js)$/.test(entry.name)) {
      const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
      if (result.error) throw result.error;
      if (result.status !== 0) {
        process.stderr.write(result.stderr || `Syntax check failed: ${file}\n`);
        process.exit(result.status || 1);
      }
      checked += 1;
    }
  }
  return checked;
}

const checked = ['bin', 'scripts', 'templates', 'recipes', 'docs', 'test']
  .reduce((total, directory) => total + checkDirectory(directory), 0);
console.log(`Syntax checked ${checked} JavaScript files.`);
