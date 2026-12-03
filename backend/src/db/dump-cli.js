import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config/env.js';
import { getDb, closeDb } from './index.js';
import { dumpDatabase, tableCounts } from './dump.js';

const db = getDb();
fs.mkdirSync(config.databaseDir, { recursive: true });
fs.writeFileSync(config.seedSqlPath, dumpDatabase(db), 'utf8');
const counts = tableCounts(db);
console.log(`Dumped runtime database to ${path.relative(process.cwd(), config.seedSqlPath)}`);
console.log(`Tables: ${Object.keys(counts).length}, rows: ${Object.values(counts).reduce((a, b) => a + b, 0)}`);
closeDb();
