'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { STATUS_LIST, formatCpfCnpj, statusBadgeClasses } from '@/lib/ticket-utils';
import {
  formatElapsed,
  slaBadgeClasses,
  slaLabel,
  slaStatus,
} from '@/lib/sla-utils';
import {
  Mail,
  IdCard,
  Tag,
  Calendar,
  User,
  FileText,
  Hash,
  Clock,
  History as HistoryIcon,
  Paperclip,
  Download,
  FileIcon,
  ImageIcon,
  Plus,
  ArrowRight,
  Loader2,
} from 'lucide-react';

type TicketBase = {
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
};

type HistoryItem = {
  id: string;
  action: string;
  fromValue: string | null;
  toValue: string | null;
  actorName: string | null;
  actorEmail: string | null;
  note: string | null;
  createdAt: string;
};

type AttachmentItem = {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
  url: string;
};

type FullTicket = TicketBase & {
  history: HistoryItem[];
  attachments: AttachmentItem[];
};

function fmtDate(iso: string | Date): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function TicketDetailsDialog({
  ticket,
  onClose,
  onStatusChange,
}: {
  ticket: TicketBase | null;
  onClose: () => void;
  onStatusChange: (s: string) => void;
}) {
  const open = !!ticket;
  const [details, setDetails] = useState<FullTicket | null>(null);
  const [loading, setLoading] = useState(false);
  const [replyMessage, setReplyMessage] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  
  const handleSendReply = async () => {

     if (!ticket?.id) return;

  const res = await fetch(`/api/admin/tickets/${ticket.id}/reply`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: replyMessage,
    }),
  });

  if (res.ok) {
    alert('Resposta enviada!');
    setReplyMessage('');
  } else {
    alert('Erro ao enviar resposta');
  }
};

  useEffect(() => {
    if (!ticket?.id) {
      setDetails(null);
      return;
    }
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/tickets/${ticket.id}`);
        const data = await res.json().catch(() => ({}));
        if (!cancelled && res.ok && data?.ticket) {
          setDetails(data.ticket as FullTicket);
        }
      } catch (err) {
        console.error('details load error', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [ticket?.id, ticket?.status]);

  const current: TicketBase | null = details ?? ticket;
  const sla = current
    ? slaStatus(current.createdAt, current.status, current.updatedAt)
    : 'ok';
  const elapsed = current
    ? formatElapsed(current.createdAt, current.status, current.updatedAt)
    : '';

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <Hash className="h-5 w-5 text-primary" />
            <span className="font-mono">{current?.protocolo ?? ''}</span>
          </DialogTitle>
          <DialogDescription>
            Informações completas do chamado selecionado.
          </DialogDescription>
        </DialogHeader>

        {current && (
          <div className="space-y-4">
            {/* Status + SLA row */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${statusBadgeClasses(
                  current.status,
                )}`}
              >
                {current.status}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                <Tag className="h-3 w-3" />
                {current.tipo}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${slaBadgeClasses(
                  sla,
                )}`}
                title={`Tempo em aberto: ${elapsed}`}
              >
                <Clock className="h-3 w-3" />
                {elapsed} · {slaLabel(sla)}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {fmtDate(current.createdAt)}
              </span>
            </div>

            {/* Contact info */}
            <div className="grid gap-3 rounded-lg bg-muted/40 p-4 text-sm sm:grid-cols-2">
              <InfoRow
                icon={<User className="h-4 w-4" />}
                label="Nome"
                value={current.nome}
              />
              <InfoRow
                icon={<Mail className="h-4 w-4" />}
                label="E-mail"
                value={current.email}
              />
              <InfoRow
                icon={<IdCard className="h-4 w-4" />}
                label="CPF/CNPJ"
                value={formatCpfCnpj(current.cpfCnpj)}
              />
              <InfoRow
                icon={<Tag className="h-4 w-4" />}
                label="Tipo"
                value={current.tipo}
              />
            </div>

            {/* Description */}
            <div>
              <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
                <FileText className="h-4 w-4" />
                Descrição
              </div>
              <div className="max-h-48 overflow-y-auto rounded-lg bg-muted/40 p-3 text-sm leading-relaxed">
                {current.descricao}
              </div>
            </div>

            {/* Attachments */}
            <div>
              <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
                <Paperclip className="h-4 w-4" />
                Anexos
                {details?.attachments?.length ? (
                  <span className="text-xs font-normal text-muted-foreground">
                    ({details.attachments.length})
                  </span>
                ) : null}
              </div>
              {loading && !details ? (
                <div className="flex items-center gap-2 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Carregando anexos…
                </div>
              ) : details && details.attachments.length > 0 ? (
                <ul className="grid gap-2">
                  {details.attachments.map((a) => (
                    <li
                      key={a.id}
                      className="flex items-center gap-3 rounded-lg border bg-muted/30 p-2.5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground">
                        {a.mimeType.startsWith('image/') ? (
                          <ImageIcon className="h-4 w-4" />
                        ) : (
                          <FileIcon className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">
                          {a.fileName}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {formatSize(a.sizeBytes)} · {fmtDate(a.createdAt)}
                        </div>
                      </div>
                      <a
                        href={a.url}
                        download={a.fileName}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border bg-background px-2.5 py-1.5 text-xs font-medium transition hover:bg-muted"
                        aria-label={`Baixar ${a.fileName}`}
                      >
                        <Download className="h-3.5 w-3.5" />
                        Baixar
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                  Nenhum anexo neste chamado.
                </div>
              )}
            </div>

            {/* History */}
            <div>
              <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
                <HistoryIcon className="h-4 w-4" />
                Histórico
                {details?.history?.length ? (
                  <span className="text-xs font-normal text-muted-foreground">
                    ({details.history.length})
                  </span>
                ) : null}
              </div>
              {loading && !details ? (
                <div className="flex items-center gap-2 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Carregando histórico…
                </div>
              ) : details && details.history.length > 0 ? (
                <ol className="relative ml-1 space-y-2 border-l border-border/60 pl-4">
                  {details.history.map((h) => (
                    <li key={h.id} className="relative">
                      <span className="absolute -left-[22px] top-1 flex h-4 w-4 items-center justify-center rounded-full border bg-background">
                        <HistoryEventIcon action={h.action} />
                      </span>
                      <div className="rounded-lg border bg-muted/30 p-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-sm">
                          <HistoryEventLabel item={h} />
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {fmtDate(h.createdAt)}
                          {h.actorName || h.actorEmail ? (
                            <>
                              {' · por '}
                              <span className="font-medium text-foreground/90">
                                {h.actorName || h.actorEmail}
                              </span>
                              {h.actorName && h.actorEmail ? (
                                <span className="text-muted-foreground">
                                  {' '}
                                  ({h.actorEmail})
                                </span>
                              ) : null}
                            </>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                  Nenhum registro de alteração ainda.
                </div>
              )}
            </div>

            {/* Change status */}
            <div>
              <div className="mb-1.5 text-sm font-semibold">Alterar status</div>
              <Select value={current.status} onValueChange={onStatusChange}>
                <SelectTrigger>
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
            {/* Reply to customer */}
<div className="space-y-2">
  <div className="text-sm font-semibold">
    Responder cliente
  </div>

  <Textarea
    placeholder="Digite uma resposta para o cliente..."
    value={replyMessage}
    onChange={(e) => setReplyMessage(e.target.value)}
    className="min-h-[120px]"
  />

  <Button
    disabled={!replyMessage.trim() || sendingReply}
    onClick={handleSendReply}
  >
    Enviar resposta
  </Button>
</div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function HistoryEventIcon({ action }: { action: string }) {
  if (action === 'status_change')
    return <ArrowRight className="h-2.5 w-2.5 text-primary" />;
  if (action === 'attachment_added')
    return <Paperclip className="h-2.5 w-2.5 text-primary" />;
  return <Plus className="h-2.5 w-2.5 text-primary" />;
}

function HistoryEventLabel({ item }: { item: HistoryItem }) {
  if (item.action === 'status_change') {
    return (
      <>
        <span className="text-muted-foreground">Status alterado de</span>
        <span
          className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${statusBadgeClasses(
            item.fromValue ?? '',
          )}`}
        >
          {item.fromValue ?? '—'}
        </span>
        <span className="text-muted-foreground">para</span>
        <span
          className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${statusBadgeClasses(
            item.toValue ?? '',
          )}`}
        >
          {item.toValue ?? '—'}
        </span>
      </>
    );
  }
  if (item.action === 'created') {
    return (
      <>
        <span>Chamado criado</span>
        {item.toValue ? (
          <span className="text-muted-foreground">({item.toValue})</span>
        ) : null}
      </>
    );
  }
  if (item.action === 'attachment_added') {
    return (
      <>
        <span>Anexo adicionado</span>
        {item.toValue ? (
          <span className="truncate text-muted-foreground">({item.toValue})</span>
        ) : null}
      </>
    );
  }
  if (item.action === 'reply_sent') {
  return (
    <div className="space-y-1">
      <span className="font-medium">
        Resposta enviada ao cliente
      </span>

      {item.note ? (
        <div className="rounded-md bg-background/70 border p-2 text-sm text-muted-foreground whitespace-pre-wrap">
          {item.note}
        </div>
      ) : null}
    </div>
  );
}

return <span>{item.action}</span>;
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 font-medium break-words">{value}</div>
    </div>
  );
}
