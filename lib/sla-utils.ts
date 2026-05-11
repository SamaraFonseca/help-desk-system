/**
 * Utilitários de SLA (Service Level Agreement) para chamados.
 * - Resolvidos congelam o relógio em `updatedAt`.
 * - Aberto/Em andamento usam o tempo atual.
 * - 24h = estado de atenção. 48h = estado crítico.
 */

export type SlaStatus = 'ok' | 'attention' | 'critical' | 'done';

export const SLA_ATTENTION_HOURS = 24;
export const SLA_CRITICAL_HOURS = 48;

export function elapsedHours(createdAt: Date | string, status: string, updatedAt?: Date | string): number {
  const start = new Date(createdAt).getTime();
  const end = status === 'Resolvido' && updatedAt ? new Date(updatedAt).getTime() : Date.now();
  return Math.max(0, (end - start) / 36e5);
}

export function slaStatus(
  createdAt: Date | string,
  status: string,
  updatedAt?: Date | string,
): SlaStatus {
  if (status === 'Resolvido') return 'done';
  const hours = elapsedHours(createdAt, status, updatedAt);
  if (hours >= SLA_CRITICAL_HOURS) return 'critical';
  if (hours >= SLA_ATTENTION_HOURS) return 'attention';
  return 'ok';
}

/**
 * Formata a duração de forma compacta: "3h", "2d 5h", "35min".
 */
export function formatElapsed(createdAt: Date | string, status: string, updatedAt?: Date | string): string {
  const totalMinutes = Math.max(
    0,
    Math.floor(
      ((status === 'Resolvido' && updatedAt ? new Date(updatedAt).getTime() : Date.now()) -
        new Date(createdAt).getTime()) /
        60000,
    ),
  );
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  if (hours < 24) {
    const minutes = totalMinutes % 60;
    return minutes > 0 ? `${hours}h ${minutes}min` : `${hours}h`;
  }
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return remHours > 0 ? `${days}d ${remHours}h` : `${days}d`;
}

/**
 * Classes Tailwind para badge de SLA (usa o tema fintech dark).
 */
export function slaBadgeClasses(status: SlaStatus): string {
  switch (status) {
    case 'critical':
      return 'bg-red-500/15 text-red-300 border-red-500/30';
    case 'attention':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    case 'done':
      return 'bg-emerald-500/10 text-emerald-300/80 border-emerald-500/20';
    default:
      return 'bg-muted text-muted-foreground border-border';
  }
}

export function slaLabel(status: SlaStatus): string {
  switch (status) {
    case 'critical':
      return 'Crítico';
    case 'attention':
      return 'Atenção';
    case 'done':
      return 'Concluido';
    default:
      return 'No prazo';
  }
}
