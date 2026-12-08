import { createDb } from '../src/common/db';
import { hashPassword } from '../src/common/password';
import { logger } from '../src/common/logger';
import { env } from '../src/config/env';

const hash = await hashPassword('password123');

// Данные для локальной разработки: pnpm db:seed.
// Можно запускать повторно: записи с уже существующим email пропускаются.
const users = Array.from({ length: 30 }, (_, i) => ({
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  passwordHash: hash,
}));

const db = createDb(env.DATABASE_URL);

try {
  const { count } = await db.user.createMany({ data: users, skipDuplicates: true });
  await db.user.updateMany({ where: { passwordHash: '-' }, data: { passwordHash: hash } });
  logger.info({ created: count }, 'seed completed');
} finally {
  await db.$disconnect();
}
