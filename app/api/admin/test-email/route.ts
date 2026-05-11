import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sendEmail } from '@/lib/email';

export const dynamic = 'force-dynamic';

/**
 * Rota de teste de envio de e-mail.
 * Requer autenticação admin. Aceita POST com { to } (destinatário).
 * Se "to" não for fornecido, envia para o próprio SMTP_USER.
 */
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const to = (body?.to ?? process.env.SMTP_USER ?? '').toString().trim();

    if (!to || !to.includes('@')) {
      return NextResponse.json(
        { error: 'Informe um e-mail válido no campo "to".' },
        { status: 400 },
      );
    }

    const success = await sendEmail({
      to,
      subject: 'Teste de e-mail - WH Central de Atendimento',
      text: [
        'Este é um e-mail de teste do sistema WH Central de Atendimento.',
        '',
        'Se você recebeu esta mensagem, o envio de e-mails está funcionando corretamente.',
        '',
        'Atenciosamente,',
        'Equipe de Atendimento',
      ].join('\n'),
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #f9f9f9;">
          <div style="background-color: #0B0B0B; border-radius: 12px; padding: 32px; color: #ffffff;">
            <h2 style="margin: 0 0 8px; color: #C8A96A; font-size: 20px;">Teste de E-mail</h2>
            <p style="color: #B0B0B0; font-size: 14px; line-height: 1.6;">Este é um e-mail de teste do sistema <strong style="color: #C8A96A;">WH Central de Atendimento</strong>.</p>
            <p style="color: #E0E0E0; font-size: 14px; line-height: 1.6;">Se você recebeu esta mensagem, o envio de e-mails está funcionando corretamente.</p>
            <hr style="border: none; border-top: 1px solid #292929; margin: 20px 0;" />
            <p style="color: #888; font-size: 12px; margin: 0;">Atenciosamente,<br /><strong>Equipe de Atendimento</strong></p>
          </div>
        </div>
      `,
    });

    if (success) {
      return NextResponse.json({ message: `E-mail de teste enviado para ${to}.` });
    }
    return NextResponse.json(
      { error: 'Falha ao enviar e-mail. Verifique as configurações SMTP e os logs do servidor.' },
      { status: 500 },
    );
  } catch (err) {
    console.error('test-email error:', err);
    return NextResponse.json(
      { error: 'Erro interno ao enviar e-mail de teste.' },
      { status: 500 },
    );
  }
}
