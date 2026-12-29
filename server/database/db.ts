import { drizzle } from 'drizzle-orm/postgres';
import * as schema from './schema';

export const db = drizzle({
  connection: process.env.NUXT_DB_URL!,
});

export const tables = schema;
