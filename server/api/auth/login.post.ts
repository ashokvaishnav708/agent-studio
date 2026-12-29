import { z } from 'zod';
import { db, tables } from '~~/server/database';
import { eq } from 'drizzle-orm';

const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, loginSchema.parse);

  const [user] = await db.select().from(tables.users).where(eq(tables.users.email, body.email));

  if (!user) {
    throw createError({
      status: 401,
      statusMessage: 'Unauthorized',
    });
  }

  const isVerified = await verifyPassword(user.passwordHash, body.password);

  if (!isVerified) {
    throw createError({
      status: 401,
      statusMessage: 'Unauthorized',
    });
  }

  await setUserSession(event, {
    user: {
      id: user.id,
      name: user.name,
    },
    lastLoggedIn: new Date(),
  });

  return { success: true };
});
