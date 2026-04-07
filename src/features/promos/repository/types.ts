import { PrismaService } from '../../prisma/prisma.service';

export type PromoEntityDbData = Awaited<ReturnType<PrismaService['promo']['findUnique']>>;