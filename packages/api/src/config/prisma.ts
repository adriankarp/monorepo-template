import { PrismaClient } from '../generated/prisma/client.js';

import env from './env.js';

const prisma = new PrismaClient({
  accelerateUrl: env.DATABASE_URL,
  log: env.NODE_ENV === 'development' ? ['query'] : [],
});

export default prisma;
