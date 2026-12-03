import { createApp } from './app.js';
import { config } from './config/env.js';
import { closeDb } from './db/index.js';

const app = createApp();

const server = app.listen(config.port, () => {
  console.log(`SRM Vadapalani API listening on http://localhost:${config.port}`);
  console.log(`Environment: ${config.env}`);
});

function shutdown(signal) {
  console.log(`\n${signal} received. Shutting down gracefully.`);
  server.close(() => {
    closeDb();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

export default server;
