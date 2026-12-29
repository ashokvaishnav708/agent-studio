import { z } from 'zod';
import { tables, db } from '~~/server/database';

const registerSchema = z.object({
  email: z.email(),
  name: z.string().min(1).max(255),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

export default defineEventHandler(async (event) => {
  try {
    const body = await readValidatedBody(event, registerSchema.parse);
    console.log(body);
    const hashedPassword = await hashPassword(body.password);
    const [user] = await db
      .insert(tables.users)
      .values({
        email: body.email,
        name: body.name,
        passwordHash: hashedPassword,
      })
      .returning();

    if (!user) {
      throw createError({
        status: 500,
        statusMessage: 'Problem registering user',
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
  } catch (err) {
    throw err;
  }
});
