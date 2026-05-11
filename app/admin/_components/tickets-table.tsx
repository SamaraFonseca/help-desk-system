'use client';

import { motion } from 'framer-motion';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { STATUS_LIST, statusBadgeClasses } from '@/lib/ticket-utils';
import {
  formatElapsed,
  slaBadgeClasses,
  slaLabel,
  slaStatus,
} from '@/lib/sla-utils';
import {
  ChevronRight,
  Eye,
  Paperclip,
  History as HistoryIcon,
  Clock,
} from 'lucide-react';

export type TicketRow = {
  id: string;
  protocolo: string;
  nome: string;
  email: string;
  cpfCnpj: string;
  tipo: string;
  descricao: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  attachmentsCount?: number;
  historyCount?: number;
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function SlaBadge({ ticket }: { ticket: TicketRow }) {
  const st = slaStatus(ticket.createdAt, ticket.status, ticket.updatedAt);
  const elapsed = formatElapsed(ticket.createdAt, ticket.status, ticket.updatedAt);
  return (
    <span
      title={`Tempo em aberto: ${elapsed} — ${slaLabel(st)}`}
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${slaBadgeClasses(
        st,
      )}`}
    >
      <Clock className="h-3 w-3" />
      {elapsed}
    </span>
  );
}

export function TicketsTable({
  tickets,
  onOpen,
  onStatusChange,
}: {
  tickets: TicketRow[];
  onOpen: (t: TicketRow) => void;
  onStatusChange: (id: string, status: string) => void;
}) {
  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-hidden rounded-xl border bg-card shadow-[var(--shadow-sm)] md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[140px]">Protocolo</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead className="w-[130px]">Tipo</TableHead>
              <TableHead className="w-[180px]">Status</TableHead>
              <TableHead className="w-[110px]">SLA</TableHead>
              <TableHead className="w-[150px]">Data</TableHead>
              <TableHead className="w-[80px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets?.map?.((t, idx) => (
              <motion.tr
                key={t.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: Math.min(idx, 8) * 0.02 }}
                className="group cursor-pointer border-b transition hover:bg-muted/40"
                onClick={() => onOpen(t)}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-primary">
                      {t.protocolo}
                    </span>
                    {(t.attachmentsCount ?? 0) > 0 && (
                      <span
                        title={`${t.attachmentsCount} anexo(s)`}
                        className="inline-flex items-center gap-0.5 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground"
                      >
                        <Paperclip className="h-3 w-3" />
                        {t.attachmentsCount}
                      </span>
                    )}
                    {(t.historyCount ?? 0) > 0 && (
                      <span
                        title={`${t.historyCount} evento(s) no histórico`}
                        className="inline-flex items-center gap-0.5 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground"
                      >
                        <HistoryIcon className="h-3 w-3" />
                        {t.historyCount}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-medium">{t.nome}</div>
                  <div className="text-xs text-muted-foreground">{t.email}</div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                    {t.tipo}
                  </span>
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${statusBadgeClasses(
                        t.status,
                      )}`}
                    >
                      {t.status}
                    </span>
                    <Select
                      value={t.status}
                      onValueChange={(v) => onStatusChange(t.id, v)}
                    >
                      <SelectTrigger
                        className="h-7 w-[130px] text-xs"
                        aria-label="Alterar status"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_LIST.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </TableCell>
                <TableCell>
                  <SlaBadge ticket={t} />
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {formatDate(t.createdAt)}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(t);
                    }}
                    className="h-8 px-2"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-3 md:hidden">
        {tickets?.map?.((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onOpen(t)}
            className="flex w-full items-start justify-between gap-3 rounded-xl border bg-card p-4 text-left shadow-[var(--shadow-sm)] transition hover:shadow-[var(--shadow-md)]"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-semibold text-primary">
                  {t.protocolo}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${statusBadgeClasses(
                    t.status,
                  )}`}
                >
                  {t.status}
                </span>
                <SlaBadge ticket={t} />
              </div>
              <div className="mt-1.5 truncate font-semibold">{t.nome}</div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                <span>{t.tipo}</span>
                <span>•</span>
                <span>{formatDate(t.createdAt)}</span>
                {(t.attachmentsCount ?? 0) > 0 && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-0.5">
                      <Paperclip className="h-3 w-3" />
                      {t.attachmentsCount}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {t.descricao}
              </p>
            </div>
            <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
          </button>
        ))}
      </div>
    </>
  );
}
