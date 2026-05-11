import nodemailer from 'nodemailer';

/**
 * Configuração SMTP para Microsoft 365 (Outlook).
 * Todas as credenciais são lidas de variáveis de ambiente.
 */
function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.office365.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false, // STARTTLS na porta 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      ciphers: 'SSLv3',
      rejectUnauthorized: true,
    },
  });
}

type SendEmailParams = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

/** Nome exibido como remetente */
const SENDER_NAME = 'WH Hold | Atendimento';

/**
 * Função reutilizável de envio de e-mail.
 * - Usa SMTP do Microsoft 365 com STARTTLS.
 * - From e Reply-To configurados via env.
 * - Retorna true se enviou, false se falhou (nunca lança exceção).
 */
export async function sendEmail(params: SendEmailParams): Promise<boolean> {
  const { to, subject, text, html } = params;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@withhold.com.br';
  const replyTo = process.env.SMTP_FROM || process.env.SMTP_USER || 'faleconosco@withhold.com.br';

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('[EMAIL] SMTP_USER ou SMTP_PASS não configurados. E-mail não enviado.');
    return false;
  }

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: `"${SENDER_NAME}" <${from}>`,
      replyTo,
      to,
      subject,
      text,
      html: html || undefined,
    });
    console.log(`[EMAIL] Enviado com sucesso para ${to} | messageId=${info.messageId}`);
    return true;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[EMAIL] Falha ao enviar para ${to}: ${message}`, err);
    return false;
  }
}

/**
 * Envio assíncrono "fire-and-forget" — não bloqueia a requisição.
 * Captura erros internamente e loga no console.
 */
export function sendEmailAsync(params: SendEmailParams): void {
  sendEmail(params).catch((err) => {
    console.error('[EMAIL] Erro inesperado no envio assíncrono:', err);
  });
}

// ────────────────────────────────────────────────────
// Helpers para templates de e-mail
// ────────────────────────────────────────────────────

/** URL base da aplicação (produção) para assets como logo */
function getBaseUrl(): string {
  return process.env.NEXTAUTH_URL || 'https://whhelpdesk.abacusai.app';
}

/** Logo URL acessível publicamente */
function getLogoUrl(): string {
  return `${getBaseUrl()}/wh-logo-email.png?v=2`;
}

/**
 * Rodapé profissional compartilhado por todos os templates.
 * Inclui: assinatura, dados corporativos, contato e redes sociais.
 * HTML com inline CSS, compatível com Outlook e Gmail.
 */
function buildEmailFooter(): string {
  return `
        <!--[if mso]><br /><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
          <tr><td style="padding:24px 0 0 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <!-- Divider -->
              <tr><td style="padding:0 0 20px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                  <tr><td style="height:1px;background:linear-gradient(to right,transparent,#C8A96A,transparent);font-size:1px;line-height:1px;">&nbsp;</td></tr>
                </table>
              </td></tr>
              <!-- Assinatura -->
              <tr><td style="padding:0 0 20px 0;color:#B0B0B0;font-size:14px;line-height:1.6;">
                Atenciosamente,<br />
                <strong style="color:#E0E0E0;">Equipe WH Hold</strong>
              </td></tr>
              <!-- Redes sociais -->
              <tr><td style="padding:0 0 20px 0;text-align:center;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 auto;">
                  <tr>
                    <td style="padding:0 8px;">
                      <a href="https://whhold.com.br/" target="_blank" style="color:#C8A96A;text-decoration:none;font-size:13px;">&#127760; Site</a>
                    </td>
                    <td style="padding:0 8px;color:#444;">|</td>
                    <td style="padding:0 8px;">
                      <a href="https://www.instagram.com/wh.hold_inativa?igsh=MnBpbzNkZ3d2Nmpt" target="_blank" style="color:#C8A96A;text-decoration:none;font-size:13px;">&#128247; Instagram</a>
                    </td>
                    <td style="padding:0 8px;color:#444;">|</td>
                    <td style="padding:0 8px;">
                      <a href="https://www.linkedin.com/company/whhold/posts/?feedView=all" target="_blank" style="color:#C8A96A;text-decoration:none;font-size:13px;">&#128188; LinkedIn</a>
                    </td>
                  </tr>
                </table>
              </td></tr>
              <!-- Dados corporativos -->
              <tr><td style="padding:16px 0 0 0;border-top:1px solid #292929;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                  <tr><td style="color:#777;font-size:11px;line-height:1.7;text-align:center;">
                    <strong style="color:#999;font-size:11px;">WH HOLD ADMINISTRA&Ccedil;&Atilde;O PARTICIPA&Ccedil;&Otilde;ES INVESTIMENTOS E EMPREENDIMENTOS S/A</strong><br />
                    CNPJ: 31.031.413/0001-67<br />
                    Av. Brigadeiro Faria Lima, 4300 &ndash; 6&ordm; andar<br />
                    S&atilde;o Paulo/SP &ndash; 04552-040<br /><br />
                    Contato: <a href="mailto:faleconosco@withhold.com.br" style="color:#C8A96A;text-decoration:none;">faleconosco@withhold.com.br</a><br />
                    Telefone: (11) 95319-9967<br />
                    Atendimento: Seg. a Sex. das 9h &agrave;s 17h
                  </td></tr>
                </table>
              </td></tr>
            </table>
          </td></tr>
        </table>`;
}

/**
 * Wrapper HTML completo para todos os templates de e-mail.
 * Gera o <html> com inline CSS, meta tags para responsividade,
 * fundo escuro e card central cinza escuro.
 */
function wrapEmailHtml(bodyContent: string): string {
  const logoUrl = getLogoUrl();
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="pt-BR">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>WH Hold | Atendimento</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td { font-family: 'Segoe UI', Arial, sans-serif !important; }
  </style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:#0A0A0A;font-family:'Segoe UI',Arial,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background-color:#0A0A0A;">
    <tr><td align="center" style="padding:24px 12px;">
      <!-- Inner container 600px -->
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;max-width:600px;width:100%;">
        <!-- Logo header -->
        <tr><td align="center" style="padding:0 0 0 0;background-color:#2A2A2A;border-radius:12px 12px 0 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
            <tr><td align="center" style="padding:24px 20px;background-color:#2A2A2A;border-radius:12px 12px 0 0;">
              <a href="https://whhold.com.br/" target="_blank" style="text-decoration:none;">
                <img src="${logoUrl}" alt="WH Hold" width="180" style="display:block;border:0;outline:none;max-width:180px;height:auto;" />
              </a>
            </td></tr>
          </table>
        </td></tr>
        <!-- Main card -->
        <tr><td style="background-color:#141414;border-radius:0 0 12px 12px;border:1px solid #222;border-top:none;padding:0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
            <tr><td style="padding:32px 32px 28px 32px;">
              ${bodyContent}
              ${buildEmailFooter()}
            </td></tr>
          </table>
        </td></tr>
        <!-- Bottom spacer -->
        <tr><td style="padding:16px 0 0 0;text-align:center;color:#555;font-size:10px;">
          &copy; ${new Date().getFullYear()} WH Hold. Todos os direitos reservados.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ────────────────────────────────────────────────────
// Templates de e-mail do sistema de chamados
// ────────────────────────────────────────────────────

/**
 * E-mail enviado quando um chamado é criado.
 */
export function buildTicketCreatedEmail(params: {
  nome: string;
  email: string;
  protocolo: string;
}): SendEmailParams {
  const { nome, email, protocolo } = params;
  const subject = `WH Hold: Chamado registrado - Protocolo ${protocolo}`;

  const text = [
    `Olá ${nome},`,
    '',
    'Recebemos sua solicitação e já estamos analisando.',
    '',
    `Protocolo do atendimento: ${protocolo}`,
    '',
    'Guarde esse número caso precise entrar em contato sobre este chamado.',
    '',
    'Em breve, retornaremos com mais informações. Se quiser complementar algo, basta responder a este e-mail.',
    '',
    'Atenciosamente,',
    'Equipe WH Hold',
    '',
    '---',
    'WH HOLD ADMINISTRAÇÃO PARTICIPAÇÕES INVESTIMENTOS E EMPREENDIMENTOS S/A',
    'CNPJ: 31.031.413/0001-67',
    'Av. Brigadeiro Faria Lima, 4300 – 6º andar',
    'São Paulo/SP – 04552-040',
    'Contato: faleconosco@withhold.com.br',
    'Telefone: (11) 95319-9967',
    'Atendimento: Seg. a Sex. das 9h às 17h',
    '',
    'Site: https://whhold.com.br/',
    'Instagram: https://www.instagram.com/wh.hold_inativa',
    'LinkedIn: https://www.linkedin.com/company/whhold/',
  ].join('\n');

  const bodyContent = `
              <!-- Título -->
              <h1 style="margin:0 0 6px 0;color:#C8A96A;font-size:22px;font-weight:700;line-height:1.3;">
                Chamado registrado com sucesso
              </h1>
              <table role="presentation" width="60" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 24px 0;">
                <tr><td style="height:3px;background-color:#C8A96A;font-size:1px;line-height:1px;">&nbsp;</td></tr>
              </table>

              <!-- Saudação -->
              <p style="margin:0 0 16px 0;color:#E0E0E0;font-size:15px;line-height:1.6;">
                Ol&aacute; <strong style="color:#ffffff;">${nome}</strong>,
              </p>
              <p style="margin:0 0 24px 0;color:#B0B0B0;font-size:15px;line-height:1.6;">
                Recebemos sua solicita&ccedil;&atilde;o e j&aacute; estamos analisando.
              </p>

              <!-- Bloco protocolo destacado -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 24px 0;">
                <tr><td style="background-color:#1C1C1C;border:1px solid #333;border-left:4px solid #C8A96A;border-radius:8px;padding:24px;text-align:center;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td style="font-size:11px;color:#C8A96A;text-transform:uppercase;letter-spacing:2px;padding:0 0 10px 0;font-weight:600;">
                      Protocolo do atendimento
                    </td></tr>
                    <tr><td style="font-family:'Courier New',monospace;font-size:32px;font-weight:700;color:#C8A96A;letter-spacing:2px;padding:0;">
                      ${protocolo}
                    </td></tr>
                  </table>
                </td></tr>
              </table>

              <!-- Mensagem principal -->
              <p style="margin:0 0 12px 0;color:#B0B0B0;font-size:14px;line-height:1.7;">
                Guarde esse n&uacute;mero caso precise entrar em contato sobre este chamado.
              </p>
              <p style="margin:0 0 0 0;color:#B0B0B0;font-size:14px;line-height:1.7;">
                Em breve, retornaremos com mais informa&ccedil;&otilde;es. Se quiser complementar algo, basta <strong style="color:#E0E0E0;">responder a este e-mail</strong>.
              </p>`;

  const html = wrapEmailHtml(bodyContent);

  return { to: email, subject, text, html };
}

/**
 * E-mail enviado quando o status de um chamado é atualizado.
 */
export function buildTicketStatusUpdatedEmail(params: {
  nome: string;
  email: string;
  protocolo: string;
  status: string;
}): SendEmailParams {
  const { nome, email, protocolo, status } = params;
  const subject = `WH Hold: Atualização do chamado - Protocolo ${protocolo}`;

  const text = [
    `Olá ${nome},`,
    '',
    `O status do seu chamado foi atualizado para: ${status}`,
    '',
    `Protocolo do atendimento: ${protocolo}`,
    '',
    'Caso precise complementar alguma informação, você pode responder este e-mail que daremos continuidade ao atendimento.',
    '',
    'Atenciosamente,',
    'Equipe WH Hold',
    '',
    '---',
    'WH HOLD ADMINISTRAÇÃO PARTICIPAÇÕES INVESTIMENTOS E EMPREENDIMENTOS S/A',
    'CNPJ: 31.031.413/0001-67',
    'Av. Brigadeiro Faria Lima, 4300 – 6º andar',
    'São Paulo/SP – 04552-040',
    'Contato: faleconosco@withhold.com.br',
    'Telefone: (11) 95319-9967',
    'Atendimento: Seg. a Sex. das 9h às 17h',
    '',
    'Site: https://whhold.com.br/',
    'Instagram: https://www.instagram.com/wh.hold_inativa',
    'LinkedIn: https://www.linkedin.com/company/whhold/',
  ].join('\n');

  const statusColor =
    status === 'Resolvido' ? '#2BB5A0' : status === 'Em andamento' ? '#4A90D9' : '#E8853D';

  const bodyContent = `
              <!-- Título -->
              <h1 style="margin:0 0 6px 0;color:#C8A96A;font-size:22px;font-weight:700;line-height:1.3;">
                Atualiza&ccedil;&atilde;o do seu chamado
              </h1>
              <table role="presentation" width="60" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 24px 0;">
                <tr><td style="height:3px;background-color:#C8A96A;font-size:1px;line-height:1px;">&nbsp;</td></tr>
              </table>

              <!-- Saudação -->
              <p style="margin:0 0 16px 0;color:#E0E0E0;font-size:15px;line-height:1.6;">
                Ol&aacute; <strong style="color:#ffffff;">${nome}</strong>,
              </p>
              <p style="margin:0 0 24px 0;color:#B0B0B0;font-size:15px;line-height:1.6;">
                O status do seu chamado foi atualizado para: <strong style="color:${statusColor};">${status}</strong>
              </p>

              <!-- Bloco protocolo destacado -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 24px 0;">
                <tr><td style="background-color:#1C1C1C;border:1px solid #333;border-left:4px solid #C8A96A;border-radius:8px;padding:24px;text-align:center;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td style="font-size:11px;color:#C8A96A;text-transform:uppercase;letter-spacing:2px;padding:0 0 10px 0;font-weight:600;">
                      Protocolo do atendimento
                    </td></tr>
                    <tr><td style="font-family:'Courier New',monospace;font-size:32px;font-weight:700;color:#C8A96A;letter-spacing:2px;padding:0;">
                      ${protocolo}
                    </td></tr>
                  </table>
                </td></tr>
              </table>

              <!-- Mensagem -->
              <p style="margin:0 0 0 0;color:#B0B0B0;font-size:14px;line-height:1.7;">
                Caso precise complementar alguma informa&ccedil;&atilde;o, voc&ecirc; pode <strong style="color:#E0E0E0;">responder este e-mail</strong> que daremos continuidade ao atendimento.
              </p>`;

  const html = wrapEmailHtml(bodyContent);

  return { to: email, subject, text, html };
}
export function buildTicketReplyEmail(params: {
  nome: string;
  email: string;
  message: string;
}): SendEmailParams {
  const { nome, email, message } = params;

  const subject = `WH Hold: Resposta ao chamado`;

  const text = [
    `Olá ${nome},`,
    '',
    'Recebemos uma atualização no seu chamado:',
    '',
    message,
    '',
    'Atenciosamente,',
    'Equipe WH Hold',
  ].join('\n');

  const bodyContent = `
    <h1 style="margin:0 0 6px 0;color:#C8A96A;font-size:22px;font-weight:700;line-height:1.3;">
      Resposta ao seu chamado
    </h1>

    <table role="presentation" width="60" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 24px 0;">
      <tr>
        <td style="height:3px;background-color:#C8A96A;font-size:1px;line-height:1px;">&nbsp;</td>
      </tr>
    </table>

    <p style="margin:0 0 16px 0;color:#E0E0E0;font-size:15px;line-height:1.6;">
      Olá <strong style="color:#ffffff;">${nome}</strong>,
    </p>

    <p style="margin:0 0 24px 0;color:#B0B0B0;font-size:15px;line-height:1.8;">
      ${message}
    </p>

    <p style="margin:0;color:#B0B0B0;font-size:14px;line-height:1.7;">
      Caso precise complementar alguma informação, basta responder este e-mail.
    </p>
  `;

  const html = wrapEmailHtml(bodyContent);

  return { to: email, subject, text, html };
}