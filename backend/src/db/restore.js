import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config/env.js';

const force = process.argv.includes('--force');

if (!fs.existsSync(config.seedDbPath)) {
  console.error(`No snapshot found at ${config.seedDbPath}. Run "npm run db:snapshot" first.`);
  process.exit(1);
}

if (fs.existsSync(config.dbPath) && !force) {
  console.error(
    `Runtime database already exists at ${config.dbPath}. Re-run with --force to overwrite.`
  );
  process.exit(1);
}

fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });
for (const file of [config.dbPath, `${config.dbPath}-wal`, `${config.dbPath}-shm`]) {
  if (fs.existsSync(file)) fs.rmSync(file);
}
fs.copyFileSync(config.seedDbPath, config.dbPath);
console.log(`Restored ${path.relative(process.cwd(), config.dbPath)} from the shipped snapshot.`);
