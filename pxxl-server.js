import express from 'express';
import battle from './api/battle.js';

const app = express();
app.get('/api/battle', battle);
app.use(express.static('dist'));
app.listen(process.env.PORT || 3000, '0.0.0.0');
