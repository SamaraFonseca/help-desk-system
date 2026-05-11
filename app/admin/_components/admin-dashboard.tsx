'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { toast } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LogOut,
  Search,
  Filter,
  Tag,
  RefreshCw,
  Inbox,
  CircleDashed,
  CheckCircle2,
  Timer,
  Ticket as TicketIcon,
  X,
  LayoutDashboard,
  Table as TableIcon,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BrandLogo } from '@/components/brand-logo';
import {
  STATUS_LIST,
  TIPOS_SOLICITACAO,
} from '@/lib/ticket-utils';
import { TicketDetailsDialog } from './ticket-details-dialog';
import { TicketsTable, type TicketRow } from './tickets-table';
import { MetricsDashboard } from './metrics-dashboard';

type Props = {
  user: { name: string | null; email: string };
};

export function AdminDashboard({ user }: Props) {
  const [tab, setTab] = useState<'chamados' | 'dashboard'>('chamados');
  const [tickets, setTickets] = useState<TicketRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<string>('todos');
  const [tipo, setTipo] = useState<string>('todos');
  const [search, setSearch] = useState<string>('');
  const [debounced, setDebounced] = useState<string>('');
  const [selected, setSelected] = useState<TicketRow | null>(null);

  useEffect(() => {
    const h = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(h);
  }, [search]);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status) params.set('status', status);
      if (tipo) params.set('tipo', tipo);
      if (debounced) params.set('q', debounced);
      const res = await fetch(`/api/admin/tickets?${params.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.error ?? 'Erro ao carregar chamados.');
        return;
      }
      setTickets(Array.isArray(data?.tickets) ? data.tickets : []);
    } catch (err) {
      console.error(err);
      toast.error('Falha de conexão.');
    } finally {
      setLoading(false);
    }
  }, [status, tipo, debounced]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const stats = useMemo(() => {
    const total = tickets?.length ?? 0;
    const abertos = tickets?.filter?.((t) => t.status === 'Aberto')?.length ?? 0;
    const andamento =
      tickets?.filter?.((t) => t.status === 'Em andamento')?.length ?? 0;
    const resolvidos =
      tickets?.filter?.((t) => t.status === 'Resolvido')?.length ?? 0;
    return { total, abertos, andamento, resolvidos };
  }, [tickets]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/tickets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.error ?? 'Erro ao atualizar.');
        return;
      }
      setTickets((prev) =>
        prev?.map?.((t) => (t.id === id ? { ...t, status: newStatus } : t)) ?? [],
      );
      if (selected && selected.id === id) {
        setSelected({ ...selected, status: newStatus });
      }
      toast.success('Status atualizado.');
    } catch (err) {
      console.error(err);
      toast.error('Falha ao atualizar.');
    }
  };

  const clearFilters = () => {
    setStatus('todos');
    setTipo('todos');
    setSearch('');
  };

  const hasFilters = status !== 'todos' || tipo !== 'todos' || !!search;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link href="/admin" aria-label="WH Central de Atendimento - painel do atendente">
            <BrandLogo subtitle={user?.name ?? user?.email ?? 'Painel do atendente'} />
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" target="_blank">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                <TicketIcon className="mr-2 h-4 w-4" />
                Ver página pública
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => signOut({ callbackUrl: '/' })}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6">
        {/* Title */}
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">
              Gestão de chamados
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Acompanhe, filtre e atualize o status de cada solicitação.
            </p>
          </div>
        </div>

        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as 'chamados' | 'dashboard')}
          className="w-full"
        >
          <TabsList className="mb-6 grid w-full grid-cols-2 sm:inline-flex sm:w-auto">
            <TabsTrigger value="chamados" className="gap-2">
              <TableIcon className="h-4 w-4" />
              Chamados
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
          </TabsList>

          {/* ----- CHAMADOS TAB ----- */}
          <TabsContent value="chamados" className="space-y-6">
            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                icon={<Inbox className="h-5 w-5" />}
                label="Total listado"
                value={stats.total}
                color="text-primary bg-primary/10"
              />
              <StatCard
                icon={<CircleDashed className="h-5 w-5" />}
                label="Abertos"
                value={stats.abertos}
                color="text-amber-600 bg-amber-500/15 dark:text-amber-300"
              />
              <StatCard
                icon={<Timer className="h-5 w-5" />}
                label="Em andamento"
                value={stats.andamento}
                color="text-blue-600 bg-blue-500/15 dark:text-blue-300"
              />
              <StatCard
                icon={<CheckCircle2 className="h-5 w-5" />}
                label="Resolvidos"
                value={stats.resolvidos}
                color="text-emerald-600 bg-emerald-500/15 dark:text-emerald-300"
              />
            </div>

            {/* Filters */}
            <Card className="shadow-[var(--shadow-sm)]">
              <CardContent className="space-y-3 p-4 sm:p-6">
                <div className="grid gap-3 md:grid-cols-12">
                  <div className="relative md:col-span-5">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={search}
                      onChange={(e) => setSearch(e.target.value ?? '')}
                      placeholder="Buscar por protocolo, CPF/CNPJ, nome ou e-mail"
                      className="pl-10"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <Select value={status} onValueChange={setStatus}>
                      <SelectTrigger>
                        <div className="flex items-center gap-2">
                          <Filter className="h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Status" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos os status</SelectItem>
                        {STATUS_LIST.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-3">
                    <Select value={tipo} onValueChange={setTipo}>
                      <SelectTrigger>
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Tipo" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos os tipos</SelectItem>
                        {TIPOS_SOLICITACAO.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-1">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={fetchTickets}
                      aria-label="Atualizar"
                      className="w-full md:w-auto"
                    >
                      <RefreshCw
                        className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
                      />
                    </Button>
                  </div>
                </div>
                {hasFilters && (
                  <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                    <span>Filtros ativos</span>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={clearFilters}
                      className="h-7"
                    >
                      <X className="mr-1 h-3 w-3" /> Limpar
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* List */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <LoadingSkeleton />
                </motion.div>
              ) : (tickets?.length ?? 0) === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
                </motion.div>
              ) : (
                <motion.div
                  key="table"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <TicketsTable
                    tickets={tickets}
                    onOpen={(t) => setSelected(t)}
                    onStatusChange={handleStatusChange}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </TabsContent>

          {/* ----- DASHBOARD TAB ----- */}
          <TabsContent value="dashboard">
            <MetricsDashboard />
          </TabsContent>
        </Tabs>
      </main>

      <TicketDetailsDialog
        ticket={selected}
        onClose={() => setSelected(null)}
        onStatusChange={(ns) => {
          if (selected) handleStatusChange(selected.id, ns);
        }}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <Card className="shadow-[var(--shadow-sm)] transition hover:shadow-[var(--shadow-md)]">
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}
        >
          {icon}
        </div>
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="font-display text-2xl font-bold tracking-tight">
            {value}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function LoadingSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-[var(--shadow-sm)]">
      <div className="space-y-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex h-14 items-center gap-4 border-b px-4 last:border-b-0"
          >
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
            <div className="h-4 w-40 animate-pulse rounded bg-muted" />
            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
            <div className="ml-auto h-4 w-28 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <Card className="shadow-[var(--shadow-sm)]">
      <CardContent className="flex flex-col items-center justify-center gap-3 p-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Inbox className="h-6 w-6" />
        </div>
        <div>
          <div className="font-display text-lg font-semibold">
            Nenhum chamado encontrado
          </div>
          <p className="text-sm text-muted-foreground">
            {hasFilters
              ? 'Tente ajustar os filtros ou limpar a busca.'
              : 'Assim que um chamado for aberto, ele aparecerá aqui.'}
          </p>
        </div>
        {hasFilters && (
          <Button variant="outline" size="sm" onClick={onClear}>
            <X className="mr-1 h-4 w-4" /> Limpar filtros
          </Button>
        )}
      </CardContent>
    </Card>
  );
}