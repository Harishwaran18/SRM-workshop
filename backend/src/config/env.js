import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(here, '../..');
const databaseDir = path.resolve(backendRoot, '../database');

const splitList = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const config = {
  env: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || 4000),
  dbPath: process.env.DATABASE_PATH || path.join(backendRoot, 'data', 'srm.db'),
  databaseDir,
  seedDbPath: process.env.SEED_DB_PATH || path.join(databaseDir, 'srm.db'),
  seedSqlPath: path.join(databaseDir, 'srm.sql'),
  frontendDir: process.env.FRONTEND_DIR || path.resolve(backendRoot, '../frontend'),
  corsOrigins: splitList(
    process.env.CORS_ORIGINS ||
      'http://localhost:4000,http://localhost:5173,http://127.0.0.1:5500'
  ),
  adminApiKey: process.env.ADMIN_API_KEY || '',
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000),
    max: Number(process.env.RATE_LIMIT_MAX || 300)
  },
  formRateLimit: {
    windowMs: Number(process.env.FORM_RATE_LIMIT_WINDOW_MS || 60 * 1000),
    max: Number(process.env.FORM_RATE_LIMIT_MAX || 10)
  }
};
