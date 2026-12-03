import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { config } from '../config/env.js';
import { seedDatabase } from './seed.js';
import { dumpDatabase, tableCounts } from './dump.js';

const here = new URL('.', import.meta.url);
const schemaSql = fs.readFileSync(new URL('./schema.sql', here), 'utf8');

const targetDir = config.databaseDir;
const targetDb = config.seedDbPath;
const targetSql = config.seedSqlPath;

fs.mkdirSync(targetDir, { recursive: true });
for (const file of [targetDb, `${targetDb}-wal`, `${targetDb}-shm`]) {
  if (fs.existsSync(file)) fs.rmSync(file);
}

const db = new DatabaseSync(targetDb);
db.exec(schemaSql);
seedDatabase(db, { force: true });
db.exec('PRAGMA wal_checkpoint(TRUNCATE)');

fs.writeFileSync(targetSql, dumpDatabase(db), 'utf8');
const counts = tableCounts(db);
db.close();

for (const file of [`${targetDb}-wal`, `${targetDb}-shm`]) {
  if (fs.existsSync(file)) fs.rmSync(file);
}

const totalRows = Object.values(counts).reduce((sum, count) => sum + count, 0);
console.log(`Snapshot written to ${path.relative(process.cwd(), targetDb)}`);
console.log(`SQL dump written to ${path.relative(process.cwd(), targetSql)}`);
console.log(`Tables: ${Object.keys(counts).length}, rows: ${totalRows}`);
for (const [table, count] of Object.entries(counts)) {
  console.log(`  ${table}: ${count}`);
}
