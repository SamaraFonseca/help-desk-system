import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { sendEmailAsync, buildTicketReplyEmail } from '@/lib/email';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json(
      { error: 'Não autorizado.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();

    const ticket = await prisma.ticket.findUnique({
      where: {
        id: params.id,
      },
    });

    if (!ticket) {
      return NextResponse.json(
        { error: 'Chamado não encontrado.' },
        { status: 404 }
      );
    }
await prisma.ticketHistory.create({
  data: {
    ticketId: params.id,
    action: 'reply_sent',
    note: body.message,
    actorName: session.user.name ?? null,
    actorEmail: session.user.email ?? null,
  },
});

await prisma.ticketHistory.create({
  data: {
    ticketId: params.id,
    action: 'reply_sent',
    note: body.message,
    actorName: session.user.name ?? null,
    actorEmail: session.user.email ?? null,
  },
});
    await sendEmailAsync(
  buildTicketReplyEmail({
    nome: ticket.nome,
    email: ticket.email,
    message: body.message,
  }),
);

    return NextResponse.json({
      success: true,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: 'Erro ao enviar resposta.' },
      { status: 500 }
    );
  }
}