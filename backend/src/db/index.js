import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { config } from '../config/env.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const schemaSql = fs.readFileSync(path.join(here, 'schema.sql'), 'utf8');

let instance = null;

export function getDb() {
  if (instance) return instance;

  if (config.dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });

    // A fresh checkout ships a complete, pre-seeded database in database/srm.db.
    // Copy it into the runtime location so the project is usable without reseeding.
    const seedExists = fs.existsSync(config.seedDbPath);
    const runtimeExists = fs.existsSync(config.dbPath);
    const sameFile = path.resolve(config.seedDbPath) === path.resolve(config.dbPath);
    if (!runtimeExists && seedExists && !sameFile) {
      fs.copyFileSync(config.seedDbPath, config.dbPath);
    }
  }

  instance = new DatabaseSync(config.dbPath);
  instance.exec(schemaSql);
  return instance;
}

export function closeDb() {
  if (!instance) return;
  instance.close();
  instance = null;
}

export function parseJsonColumn(value, fallback = []) {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}
