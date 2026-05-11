import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { STATUS_LIST, TIPOS_SOLICITACAO } from '@/lib/ticket-utils';

export const dynamic = 'force-dynamic';

function startOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function endOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(23, 59, 59, 999);
  return copy;
}

function startOfMonth(d: Date): Date {
  const copy = new Date(d.getFullYear(), d.getMonth(), 1, 0, 0, 0, 0);
  return copy;
}

function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

function parseDateParam(v: string | null): Date | null {
  if (!v) return null;
  // Support YYYY-MM-DD or full ISO
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(v) ? `${v}T00:00:00` : v;
  const d = new Date(iso);
  return isNaN(d.getTime()) ? null : d;
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const url = new URL(req.url);
    const period = url.searchParams.get('period') ?? '30d';
    const fromParam = parseDateParam(url.searchParams.get('from'));
    const toParam = parseDateParam(url.searchParams.get('to'));

    const now = new Date();
    let from: Date;
    let to: Date = endOfDay(now);

    if (period === 'custom' && fromParam && toParam) {
      from = startOfDay(fromParam);
      to = endOfDay(toParam);
    } else if (period === '7d') {
      from = startOfDay(addDays(now, -6));
    } else if (period === 'month') {
      from = startOfMonth(now);
    } else {
      // default 30d
      from = startOfDay(addDays(now, -29));
    }

    const monthStart = startOfMonth(now);

    // Run all queries in parallel
    const [periodTickets, monthTotal, statusCountsRaw, tipoCountsRaw] =
      await Promise.all([
        prisma.ticket.findMany({
          where: { createdAt: { gte: from, lte: to } },
          select: {
            id: true,
            status: true,
            tipo: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'asc' },
        }),
        prisma.ticket.count({
          where: { createdAt: { gte: monthStart, lte: endOfDay(now) } },
        }),
        prisma.ticket.groupBy({
          by: ['status'],
          where: { createdAt: { gte: from, lte: to } },
          _count: { _all: true },
        }),
        prisma.ticket.groupBy({
          by: ['tipo'],
          where: { createdAt: { gte: from, lte: to } },
          _count: { _all: true },
        }),
      ]);

    // Normalize status counts, ensuring all statuses are present
    const statusCounts = STATUS_LIST.map((s) => {
      const row = statusCountsRaw.find((r: { status: string; _count: { _all: number } }) => r.status === s);
      return { name: s, value: row?._count?._all ?? 0 };
    });

    // Normalize tipo counts, ensuring all tipos are present
    const tipoCounts = TIPOS_SOLICITACAO.map((t) => {
      const row = tipoCountsRaw.find((r: { tipo: string; _count: { _all: number } }) => r.tipo === t);
      return { name: t, value: row?._count?._all ?? 0 };
    });

    // Build daily series (for timeline chart)
    const days: { date: string; label: string; count: number }[] = [];
    const cursor = new Date(from);
    while (cursor <= to) {
      const key = cursor.toISOString().slice(0, 10);
      days.push({
        date: key,
        label: cursor.toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
        }),
        count: 0,
      });
      cursor.setDate(cursor.getDate() + 1);
    }
    const dayMap = new Map(days.map((d) => [d.date, d] as const));
    for (const t of periodTickets) {
      const key = new Date(t.createdAt).toISOString().slice(0, 10);
      const bucket = dayMap.get(key);
      if (bucket) bucket.count += 1;
    }

    return NextResponse.json({
      period,
      from: from.toISOString(),
      to: to.toISOString(),
      totals: {
        period: periodTickets.length,
        month: monthTotal,
        aberto: statusCounts.find((s) => s.name === 'Aberto')?.value ?? 0,
        emAndamento:
          statusCounts.find((s) => s.name === 'Em andamento')?.value ?? 0,
        resolvido:
          statusCounts.find((s) => s.name === 'Resolvido')?.value ?? 0,
      },
      statusCounts,
      tipoCounts,
      daily: days,
    });
  } catch (err) {
    console.error('GET /api/admin/metrics error:', err);
    return NextResponse.json(
      { error: 'Erro ao carregar métricas.' },
      { status: 500 },
    );
  }
}
