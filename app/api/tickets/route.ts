import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  isValidCpfCnpj,
  isValidEmail,
  isValidTipo,
  onlyDigits,
} from '@/lib/ticket-utils';
import { sendEmailAsync, buildTicketCreatedEmail } from '@/lib/email';

export const dynamic = 'force-dynamic';

function padProtocol(n: number): string {
  return n.toString().padStart(4, '0');
}

const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_FILES_PER_TICKET = 5;

type AttachmentPayload = {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  cloudStoragePath: string;
};

function validateAttachments(input: unknown): AttachmentPayload[] | string {
  if (input === undefined || input === null) return [];
  if (!Array.isArray(input)) return 'Anexos inválidos.';
  if (input.length > MAX_FILES_PER_TICKET) {
    return `Máximo de ${MAX_FILES_PER_TICKET} anexos por chamado.`;
  }
  const out: AttachmentPayload[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== 'object') return 'Anexo inválido.';
    const { fileName, mimeType, sizeBytes, cloudStoragePath } = raw as Record<string, unknown>;
    if (typeof fileName !== 'string' || !fileName.trim()) return 'Nome do arquivo inválido.';
    if (typeof mimeType !== 'string' || !ALLOWED_MIME_TYPES.includes(mimeType)) {
      return 'Formato de arquivo não permitido. Use PDF, JPG ou PNG.';
    }
    if (typeof sizeBytes !== 'number' || sizeBytes <= 0 || sizeBytes > MAX_FILE_SIZE_BYTES) {
      return `Cada arquivo deve ter no máximo ${MAX_FILE_SIZE_BYTES / 1024 / 1024}MB.`;
    }
    if (typeof cloudStoragePath !== 'string' || !cloudStoragePath) {
      return 'Referência de arquivo inválida.';
    }
    out.push({
      fileName: fileName.slice(0, 200),
      mimeType,
      sizeBytes,
      cloudStoragePath,
    });
  }
  return out;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const nome = (body?.nome ?? '').toString().trim();
    const email = (body?.email ?? '').toString().trim().toLowerCase();
    const cpfCnpjRaw = (body?.cpfCnpj ?? '').toString().trim();
    const tipo = (body?.tipo ?? '').toString().trim();
    const descricao = (body?.descricao ?? '').toString().trim();
    const attachmentsOrError = validateAttachments(body?.attachments);

    if (typeof attachmentsOrError === 'string') {
      return NextResponse.json({ error: attachmentsOrError }, { status: 400 });
    }
    const attachments = attachmentsOrError;

    if (!nome || nome.length < 2) {
      return NextResponse.json({ error: 'Informe o nome completo.' }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Informe um e-mail válido.' }, { status: 400 });
    }
    if (!isValidCpfCnpj(cpfCnpjRaw)) {
      return NextResponse.json(
        { error: 'CPF deve ter 11 dígitos ou CNPJ 14 dígitos.' },
        { status: 400 },
      );
    }
    if (!isValidTipo(tipo)) {
      return NextResponse.json(
        { error: 'Selecione um tipo de solicitação válido.' },
        { status: 400 },
      );
    }
    if (!descricao || descricao.length < 10) {
      return NextResponse.json(
        { error: 'Descrição deve ter pelo menos 10 caracteres.' },
        { status: 400 },
      );
    }

    const cpfCnpj = onlyDigits(cpfCnpjRaw);
    const currentYear = new Date().getFullYear();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ticket = await prisma.$transaction(async (tx: any) => {
      const counter = await tx.ticketCounter.upsert({
        where: { year: currentYear },
        update: { counter: { increment: 1 } },
        create: { year: currentYear, counter: 1 },
      });

      const protocolo = `${currentYear}-${padProtocol(counter.counter)}`;

      const created = await tx.ticket.create({
        data: {
          protocolo,
          nome,
          email,
          cpfCnpj,
          tipo,
          descricao,
          status: 'Aberto',
          attachments:
            attachments.length > 0
              ? {
                  create: attachments.map((a) => ({
                    fileName: a.fileName,
                    mimeType: a.mimeType,
                    sizeBytes: a.sizeBytes,
                    cloudStoragePath: a.cloudStoragePath,
                    isPublic: false,
                  })),
                }
              : undefined,
        },
      });

      await tx.ticketHistory.create({
        data: {
          ticketId: created.id,
          action: 'created',
          toValue: 'Aberto',
          actorName: nome,
          actorEmail: email,
          note:
            attachments.length > 0
              ? `Chamado aberto com ${attachments.length} anexo(s).`
              : 'Chamado aberto pelo solicitante.',
        },
      });

      return created;
    });

    // Envio assíncrono de e-mail (fire-and-forget — não bloqueia a resposta)
    sendEmailAsync(
      buildTicketCreatedEmail({
        nome,
        email,
        protocolo: ticket.protocolo,
      }),
    );

    return NextResponse.json(
      {
        protocolo: ticket.protocolo,
        id: ticket.id,
        createdAt: ticket.createdAt,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('create ticket error:', err);
    return NextResponse.json(
      { error: 'Não foi possível registrar o chamado no momento.' },
      { status: 500 },
    );
  }
}
