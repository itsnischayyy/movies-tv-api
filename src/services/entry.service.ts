import { PrismaClient, Prisma, EntryType } from '@prisma/client';
import { EntryQuerySchema } from '../validators/entry.validator';
import { z } from 'zod';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

const prisma = new PrismaClient();
type QueryParams = z.infer<typeof EntryQuerySchema>;

export class EntryService {
  private buildWhereClause(query: Partial<QueryParams>): Prisma.EntryWhereInput {
    const where: Prisma.EntryWhereInput = {};

    if (query.type) {
      // Transform the query parameter to match Prisma's enum
      where.type = query.type.replace(' ', '_') as EntryType;
    }
    if (query.year) where.year = query.year;
    if (query.genre) where.genre = { contains: query.genre };

    if (query.min_rating || query.max_rating) {
      where.rating = {};
      if (query.min_rating) where.rating.gte = query.min_rating;
      if (query.max_rating) where.rating.lte = query.max_rating;
    }

    if (query.q) {
      where.OR = [
        { title: { contains: query.q } },
        { director: { contains: query.q } },
        { description: { contains: query.q } },
      ];
    }

    return where;
  }

  async findAll(query: QueryParams) {
    const { page, limit, sort_by, order, ...filters } = query;
    const skip = (page - 1) * limit;
    const where = this.buildWhereClause(filters);

    const [entries, total] = await Promise.all([
      prisma.entry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sort_by]: order },
      }),
      prisma.entry.count({ where }),
    ]);

    return {
      entries,
      pagination: {
        current_page: page,
        per_page: limit,
        total_entries: total,
        total_pages: Math.ceil(total / limit),
        has_next: page * limit < total,
        has_previous: page > 1,
      },
    };
  }

  async create(data: Prisma.EntryCreateInput) {
    return prisma.entry.create({ data });
  }

  async findById(id: string) {
    const entry = await prisma.entry.findUnique({ where: { id } });
    if (!entry) {
        throw new PrismaClientKnownRequestError('Resource not found', { code: 'P2025', clientVersion: '5.0.0', meta: { cause: 'Entry not found' } });
    }
    return entry;
  }

  async getStats() {
    const [total, byType, avgRating, favorites] = await Promise.all([
      prisma.entry.count(),
      prisma.entry.groupBy({ by: ['type'], _count: true }),
      prisma.entry.aggregate({ _avg: { rating: true }, _sum: { budget: true } }),
      prisma.entry.count({ where: { is_favorite: true } }),
    ]);

    const byTypeFormatted = byType.reduce((acc: Record<string, number>, curr) => {
      // Here we can transform the output back to be user-friendly
      acc[curr.type.replace('_', ' ')] = curr._count;
      return acc;
    }, {});

    return {
      total_entries: total,
      by_type: byTypeFormatted,
      average_rating: Number(avgRating._avg.rating?.toFixed(1)) || 0,
      total_budget: Number(avgRating._sum.budget) || 0,
      favorites_count: favorites,
    };
  }

  async update(id: string, data: Prisma.EntryUpdateInput) {
    return prisma.entry.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.entry.delete({
      where: { id },
    });
  }

    async search(query: z.infer<typeof import('../validators/entry.validator').SearchQuerySchema>) {
    const { q, page, limit } = query;
    const skip = (page - 1) * limit;

    const searchConditions: Prisma.EntryWhereInput[] = [
      { title: { contains: q } },
      { director: { contains: q } },
      { location: { contains: q } },
      { genre: { contains: q } },
      { description: { contains: q } },
    ];
    
    // Add a condition to search by year if 'q' is a valid number
    const yearQuery = parseInt(q, 10);
    if (!isNaN(yearQuery)) {
      searchConditions.push({ year: { equals: yearQuery } });
    }

    // Add a condition to search by type if 'q' matches enum values
    if (q.toLowerCase() === 'movie') {
        searchConditions.push({ type: 'Movie' });
    }
    if (q.toLowerCase() === 'tv show' || q.toLowerCase() === 'tv_show') {
        searchConditions.push({ type: 'TV_Show' });
    }

    const where: Prisma.EntryWhereInput = {
      OR: searchConditions,
    };

    const [entries, total] = await Promise.all([
      prisma.entry.findMany({
        where,
        skip,
        take: limit,
      }),
      prisma.entry.count({ where }),
    ]);

    return {
      entries,
      pagination: {
        current_page: page,
        per_page: limit,
        total_entries: total,
        total_pages: Math.ceil(total / limit),
        has_next: page * limit < total,
        has_previous: page > 1,
      },
    };
  }
}