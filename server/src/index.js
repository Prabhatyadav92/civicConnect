import mongoose from 'mongoose';
import { config } from './config.js';
import { createApp } from './app.js';
import { ensureDepartments } from './lib/departments.js';

await mongoose.connect(config.mongoUri);
console.log('MongoDB connected');
await ensureDepartments();

createApp().listen(config.port, () => {
  console.log(`CivicConnect API listening on http://localhost:${config.port}`);
});
