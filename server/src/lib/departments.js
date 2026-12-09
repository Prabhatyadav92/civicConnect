import { DEPARTMENTS } from './constants.js';
import { Department } from '../models/Department.js';

let seededPromise = null;

/**
 * Ensures the canonical departments exist in MongoDB (idempotent).
 * Safe to call on startup and lazily before reading/routing departments.
 */
export async function ensureDepartments() {
  if (!seededPromise) {
    seededPromise = (async () => {
      for (const d of DEPARTMENTS) {
        await Department.findOneAndUpdate({ slug: d.slug }, d, { upsert: true, new: true });
      }
    })().catch((err) => {
      seededPromise = null;
      throw err;
    });
  }
  return seededPromise;
}
