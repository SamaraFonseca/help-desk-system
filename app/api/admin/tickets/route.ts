import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { onlyDigits } from '@/lib/ticket-utils';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') ?? '';
    const tipo = searchParams.get('tipo') ?? '';
    const q = (searchParams.get('q') ?? '').trim();

    const where: any = {};
    if (status && status !== 'todos') {
      where.status = status;
    }
    if (tipo && tipo !== 'todos') {
      where.tipo = tipo;
    }
    if (q) {
      const digits = onlyDigits(q);
      const ors: any[] = [
        { protocolo: { contains: q, mode: 'insensitive' } },
        { nome: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
      ];
      if (digits.length > 0) {
        ors.push({ cpfCnpj: { contains: digits } });
      }
      where.OR = ors;
    }

    const tickets = await prisma.ticket.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 500,
      include: {
        _count: { select: { attachments: true, history: true } },
      },
    });

    // Achata o _count para fields diretos: attachmentsCount, historyCount
    const shaped = tickets.map((t: Record<string, unknown>) => {
      const { _count, ...rest } = t as typeof t & {
        _count?: { attachments: number; history: number };
      };
      return {
        ...rest,
        attachmentsCount: _count?.attachments ?? 0,
        historyCount: _count?.history ?? 0,
      };
    });

    return NextResponse.json({ tickets: shaped });
  } catch (err) {
    console.error('list tickets error:', err);
    return NextResponse.json(
      { error: 'Erro ao carregar chamados.' },
      { status: 500 },
    );
  }
}
