import { defineConfig } from 'drizzle-kit';
import { useRuntimeConfig } from 'nuxt/kit';

export default defineConfig({
  dialect: 'postgresql',
  out: './server/database/migrations',
  schema: './server/database/schema.ts',
  dbCredentials: {
    url: process.env.NUXT_DB_URL!,
  },
});
