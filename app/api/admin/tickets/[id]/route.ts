import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { isValidStatus } from '@/lib/ticket-utils';
import { getFileUrl } from '@/lib/s3';
import { sendEmailAsync, buildTicketStatusUpdatedEmail } from '@/lib/email';

export const dynamic = 'force-dynamic';

// PATCH - atualiza status e registra histórico
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const newStatus = body?.status;
    if (!isValidStatus(newStatus)) {
      return NextResponse.json({ error: 'Status inválido.' }, { status: 400 });
    }

    const existing = await prisma.ticket.findUnique({
      where: { id: params.id },
      select: { id: true, status: true, protocolo: true, nome: true, email: true },
    });
    if (!existing) {
      return NextResponse.json({ error: 'Chamado não encontrado.' }, { status: 404 });
    }

    // Ignora no-op mas retorna sucesso
    if (existing.status === newStatus) {
      const ticket = await prisma.ticket.findUnique({ where: { id: params.id } });
      return NextResponse.json({ ticket });
    }

    const actor = session.user as { name?: string | null; email?: string | null };

    const [, ticket] = await prisma.$transaction([
      prisma.ticketHistory.create({
        data: {
          ticketId: params.id,
          action: 'status_change',
          fromValue: existing.status,
          toValue: newStatus,
          actorName: actor?.name ?? null,
          actorEmail: actor?.email ?? null,
        },
      }),
      prisma.ticket.update({
        where: { id: params.id },
        data: { status: newStatus },
      }),
    ]);

    // Envio assíncrono de e-mail (fire-and-forget — não bloqueia a resposta)
    sendEmailAsync(
      buildTicketStatusUpdatedEmail({
        nome: existing.nome,
        email: existing.email,
        protocolo: existing.protocolo,
        status: newStatus,
      }),
    );

    return NextResponse.json({ ticket });
  } catch (err: any) {
    if (err?.code === 'P2025') {
      return NextResponse.json({ error: 'Chamado não encontrado.' }, { status: 404 });
    }
    console.error('update ticket error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar chamado.' }, { status: 500 });
  }
}

// GET - retorna detalhes completos: ticket + histórico + anexos com URLs assinadas
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  try {
    const ticket = await prisma.ticket.findUnique({
      where: { id: params.id },
      include: {
        history: { orderBy: { createdAt: 'desc' } },
        attachments: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!ticket) {
      return NextResponse.json({ error: 'Chamado não encontrado.' }, { status: 404 });
    }

    // Gera URLs assinadas sob demanda para cada anexo
    const attachmentsWithUrl = await Promise.all(
      ticket.attachments.map(async (a: { id: string; fileName: string; mimeType: string; sizeBytes: number; cloudStoragePath: string; isPublic: boolean; createdAt: Date }) => ({
        id: a.id,
        fileName: a.fileName,
        mimeType: a.mimeType,
        sizeBytes: a.sizeBytes,
        createdAt: a.createdAt,
        url: await getFileUrl(a.cloudStoragePath, a.isPublic),
      })),
    );

    return NextResponse.json({
      ticket: {
        id: ticket.id,
        protocolo: ticket.protocolo,
        nome: ticket.nome,
        email: ticket.email,
        cpfCnpj: ticket.cpfCnpj,
        tipo: ticket.tipo,
        descricao: ticket.descricao,
        status: ticket.status,
        createdAt: ticket.createdAt,
        updatedAt: ticket.updatedAt,
        history: ticket.history,
        attachments: attachmentsWithUrl,
      },
    });
  } catch (err) {
    console.error('get ticket details error:', err);
    return NextResponse.json({ error: 'Erro ao carregar detalhes.' }, { status: 500 });
  }
}
