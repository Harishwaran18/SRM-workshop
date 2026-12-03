import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const stage = path.join(dist, 'srm-vadapalani-deploy');
const zipPath = path.join(dist, 'srm-vadapalani-deploy.zip');

const skipNames = new Set(['node_modules', '.git', 'dist']);
const skipFiles = new Set(['.env', '.env.local']);
const runtimeData = path.join(root, 'backend', 'data');

function shouldCopy(source) {
  const name = path.basename(source);
  if (skipNames.has(name) || skipFiles.has(name)) return false;
  if (name.endsWith('.log')) return false;
  if (path.resolve(source) === runtimeData) return false;
  return true;
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });

for (const file of [
  'package.json',
  'README.md',
  'AGENTS.md',
  'Dockerfile',
  'docker-compose.yml',
  '.env.example',
  '.gitignore',
  'Procfile',
  'render.yaml',
  'railway.json',
  'nixpacks.toml'
]) {
  const source = path.join(root, file);
  if (fs.existsSync(source)) fs.copyFileSync(source, path.join(stage, file));
}

for (const directory of ['backend', 'frontend', 'database', 'scripts']) {
  fs.cpSync(path.join(root, directory), path.join(stage, directory), {
    recursive: true,
    filter: shouldCopy
  });
}

fs.writeFileSync(
  path.join(stage, 'START-HERE.txt'),
  `SRM Vadapalani - ready-to-deploy package
=========================================

Requirements: Node.js 24 or newer (the backend uses node:sqlite).

Quick start
-----------
1. npm run install:all
2. npm start
3. Open http://localhost:4000

The database is already included:
  database/srm.db   complete, pre-seeded SQLite database
  database/srm.sql  portable SQL dump

On first start the backend copies database/srm.db to backend/data/srm.db.
Delete backend/data/srm.db to start again from the shipped data.

Docker
------
docker compose up --build

Backup and restore
------------------
npm run db:dump
npm run db:restore -- --force
`,
  'utf8'
);

function zip() {
  try {
    execFileSync('zip', ['-rq', zipPath, '.'], { cwd: stage });
    return;
  } catch {
    // zip is not always installed; fall back to Python.
  }
  try {
    execFileSync(
      'python3',
      [
        '-c',
        [
          'import os, sys, zipfile',
          'out = sys.argv[1]',
          'with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:',
          '    for root, dirs, files in os.walk("."):',
          '        for name in files:',
          '            p = os.path.join(root, name)',
          '            z.write(p, os.path.relpath(p, "."))'
        ].join('\n'),
        zipPath
      ],
      { cwd: stage }
    );
    return;
  } catch {
    // Last resort: a tarball is still a portable archive.
  }
  const tarPath = zipPath.replace(/\.zip$/, '.tar.gz');
  execFileSync('tar', ['-czf', tarPath, '-C', stage, '.']);
  console.log(`Created ${path.relative(root, tarPath)}`);
}

zip();
if (fs.existsSync(zipPath)) {
  const size = (fs.statSync(zipPath).size / 1024 / 1024).toFixed(2);
  console.log(`Created ${path.relative(root, zipPath)} (${size} MB)`);
}
