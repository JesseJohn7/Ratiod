import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import battle from './api/battle.js';

const localApi = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/battle', (req, res) => {
      req.query = Object.fromEntries(new URL(req.url, 'http://localhost').searchParams);
      res.status = code => { res.statusCode = code; return res; };
      res.json = data => {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(data));
      };
      battle(req, res);
    });
  }
};

export default defineConfig(({ mode }) => {
  process.env.MINDCASE_API_KEY ||= loadEnv(mode, process.cwd(), '').MINDCASE_API_KEY;
  return { plugins: [react(), localApi] };
});