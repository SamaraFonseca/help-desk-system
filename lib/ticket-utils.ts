export const TIPOS_SOLICITACAO = [
  'Dúvida',
  'Erro',
  'Cadastro',
  'Pagamentos',
  'Acesso',
] as const;

export type TipoSolicitacao = (typeof TIPOS_SOLICITACAO)[number];

export const STATUS_LIST = ['Aberto', 'Em andamento', 'Resolvido'] as const;

export type TicketStatus = (typeof STATUS_LIST)[number];

export function isValidTipo(v: unknown): v is TipoSolicitacao {
  return typeof v === 'string' && (TIPOS_SOLICITACAO as readonly string[]).includes(v);
}

export function isValidStatus(v: unknown): v is TicketStatus {
  return typeof v === 'string' && (STATUS_LIST as readonly string[]).includes(v);
}

// Strip everything but digits
export function onlyDigits(s: string): string {
  return (s ?? '').replace(/\D+/g, '');
}

// Validates CPF (11 digits) or CNPJ (14 digits), basic length check
export function isValidCpfCnpj(raw: string): boolean {
  const d = onlyDigits(raw);
  return d.length === 11 || d.length === 14;
}

export function formatCpfCnpj(raw: string): string {
  const d = onlyDigits(raw);
  if (d.length === 11) {
    return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
  if (d.length === 14) {
    return d.replace(
      /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
      '$1.$2.$3/$4-$5',
    );
  }
  return raw;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? '');
}

export function statusBadgeClasses(status: string): string {
  switch (status) {
    case 'Aberto':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300';
    case 'Em andamento':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300';
    case 'Resolvido':
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300';
    default:
      return 'bg-muted text-muted-foreground';
  }
}

/**
 * Cores de gráfico acessíveis para daltonismo (alto contraste em fundo dark).
 * Cada cor foi escolhida para manter distinção em protanopia, deuteranopia e tritanopia.
 *
 * Status:
 *   Aberto       = Laranja #E8853D
 *   Em andamento = Azul    #4A90D9
 *   Resolvido    = Teal    #2BB5A0
 */
export function statusChartColor(status: string): string {
  switch (status) {
    case 'Aberto':
      return '#E8853D';
    case 'Em andamento':
      return '#4A90D9';
    case 'Resolvido':
      return '#2BB5A0';
    default:
      return '#94a3b8';
  }
}

/**
 * Tipo:
 *   Dúvida     = Roxo    #9B6BDF
 *   Erro       = Vermelho #E05252
 *   Cadastro   = Ciano   #00BCD4
 *   Pagamentos = Amarelo  #F5C542
 *   Acesso     = Rosa    #E06AA0
 */
export function tipoChartColor(tipo: string): string {
  switch (tipo) {
    case 'Dúvida':
      return '#9B6BDF';
    case 'Erro':
      return '#E05252';
    case 'Cadastro':
      return '#00BCD4';
    case 'Pagamentos':
      return '#F5C542';
    case 'Acesso':
      return '#E06AA0';
    default:
      return '#94a3b8';
  }
}
