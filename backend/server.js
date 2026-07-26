// MyPrivacy Hub — Express server (PDPA Hackathon 2026 · Track 2)
import express from 'express';
import cors from 'cors';
import routes from './src/routes.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) =>
  res.json({ name: 'MyPrivacy Hub API', status: 'ok', docs: '/api/meta' }));

app.use('/api', routes);

app.listen(PORT, () => {
  console.log(`\n  MyPrivacy Hub API running → http://localhost:${PORT}`);
  console.log(`  Try: http://localhost:${PORT}/api/situations\n`);
});
