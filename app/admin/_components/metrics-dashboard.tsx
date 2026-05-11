'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { toast } from 'sonner';
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  Inbox,
  Loader2,
  PieChart as PieIcon,
  RefreshCw,
  Timer,
  TrendingUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { statusChartColor, tipoChartColor } from '@/lib/ticket-utils';

type MetricsData = {
  period: string;
  from: string;
  to: string;
  totals: {
    period: number;
    month: number;
    aberto: number;
    emAndamento: number;
    resolvido: number;
  };
  statusCounts: { name: string; value: number }[];
  tipoCounts: { name: string; value: number }[];
  daily: { date: string; label: string; count: number }[];
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysAgoISO(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export function MetricsDashboard() {
  const [data, setData] = useState<MetricsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'7d' | '30d' | 'month' | 'custom'>(
    '30d',
  );
  const [from, setFrom] = useState<string>(daysAgoISO(29));
  const [to, setTo] = useState<string>(todayISO());

  const fetchMetrics = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('period', period);
      if (period === 'custom') {
        params.set('from', from);
        params.set('to', to);
      }
      const res = await fetch(`/api/admin/metrics?${params.toString()}`);
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(json?.error ?? 'Erro ao carregar métricas.');
        return;
      }
      setData(json);
    } catch (err) {
      console.error(err);
      toast.error('Falha de conexão.');
    } finally {
      setLoading(false);
    }
  }, [period, from, to]);

  useEffect(() => {
    if (period !== 'custom') {
      fetchMetrics();
    }
  }, [period, fetchMetrics]);

  const statusChartData = useMemo(
    () =>
      (data?.statusCounts ?? []).map((s) => ({
        ...s,
        fill: statusChartColor(s.name),
      })),
    [data],
  );

  const tipoChartData = useMemo(
    () =>
      (data?.tipoCounts ?? []).map((t) => ({
        ...t,
        fill: tipoChartColor(t.name),
      })),
    [data],
  );

  const tipoPieData = useMemo(
    () => tipoChartData.filter((t) => t.value > 0),
    [tipoChartData],
  );

  const periodLabel = useMemo(() => {
    switch (period) {
      case '7d':
        return 'Últimos 7 dias';
      case '30d':
        return 'Últimos 30 dias';
      case 'month':
        return 'Este mês';
      case 'custom':
        return 'Período personalizado';
      default:
        return '';
    }
  }, [period]);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="shadow-[var(--shadow-sm)]">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <Label className="text-xs">Período</Label>
                <Select
                  value={period}
                  onValueChange={(v) => setPeriod(v as typeof period)}
                >
                  <SelectTrigger className="w-full sm:w-[220px]">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-muted-foreground" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Últimos 7 dias</SelectItem>
                    <SelectItem value="30d">Últimos 30 dias</SelectItem>
                    <SelectItem value="month">Este mês</SelectItem>
                    <SelectItem value="custom">Personalizado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {period === 'custom' && (
                <>
                  <div className="space-y-1.5">
                    <Label className="text-xs" htmlFor="from">
                      De
                    </Label>
                    <Input
                      id="from"
                      type="date"
                      value={from}
                      max={to}
                      onChange={(e) => setFrom(e.target.value)}
                      className="w-full sm:w-[170px]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs" htmlFor="to">
                      Até
                    </Label>
                    <Input
                      id="to"
                      type="date"
                      value={to}
                      min={from}
                      max={todayISO()}
                      onChange={(e) => setTo(e.target.value)}
                      className="w-full sm:w-[170px]"
                    />
                  </div>
                  <Button
                    onClick={fetchMetrics}
                    disabled={loading || !from || !to || from > to}
                    className="sm:mt-0"
                  >
                    {loading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    Aplicar
                  </Button>
                </>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchMetrics}
              disabled={loading}
            >
              <RefreshCw
                className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`}
              />
              Atualizar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<TrendingUp className="h-5 w-5" />}
          label="Total no mês"
          value={data?.totals?.month ?? 0}
          helper="Chamados do mês atual"
          color="text-primary bg-primary/10"
          loading={loading}
        />
        <StatCard
          icon={<CircleDashed className="h-5 w-5" />}
          label="Abertos"
          value={data?.totals?.aberto ?? 0}
          helper={periodLabel}
          color="text-amber-600 bg-amber-500/15 dark:text-amber-300"
          loading={loading}
        />
        <StatCard
          icon={<Timer className="h-5 w-5" />}
          label="Em andamento"
          value={data?.totals?.emAndamento ?? 0}
          helper={periodLabel}
          color="text-blue-600 bg-blue-500/15 dark:text-blue-300"
          loading={loading}
        />
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5" />}
          label="Resolvidos"
          value={data?.totals?.resolvido ?? 0}
          helper={periodLabel}
          color="text-emerald-600 bg-emerald-500/15 dark:text-emerald-300"
          loading={loading}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Status bar chart */}
        <Card className="shadow-[var(--shadow-sm)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <BarChart3 className="h-4 w-4 text-primary" />
              Chamados por status
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            {/* Legenda manual (acessível) */}
            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              {statusChartData.map((s) => (
                <span key={s.name} className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: s.fill }}
                  />
                  {s.name}
                </span>
              ))}
            </div>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={statusChartData}
                  margin={{ top: 20, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid hsl(var(--border))',
                      backgroundColor: 'hsl(var(--popover))',
                      color: 'hsl(var(--foreground))',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [value, 'Chamados']}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={80}>
                    {statusChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="value"
                      position="top"
                      style={{ fill: 'hsl(var(--foreground))', fontSize: 12, fontWeight: 600 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tipo bar chart */}
        <Card className="shadow-[var(--shadow-sm)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <BarChart3 className="h-4 w-4 text-primary" />
              Chamados por tipo
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            {/* Legenda manual (acessível) */}
            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              {tipoChartData.map((t) => (
                <span key={t.name} className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: t.fill }}
                  />
                  {t.name}
                </span>
              ))}
            </div>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={tipoChartData}
                  margin={{ top: 20, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid hsl(var(--border))',
                      backgroundColor: 'hsl(var(--popover))',
                      color: 'hsl(var(--foreground))',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [value, 'Chamados']}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={60}>
                    {tipoChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="value"
                      position="top"
                      style={{ fill: 'hsl(var(--foreground))', fontSize: 12, fontWeight: 600 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie chart (distribution by tipo) */}
        <Card className="shadow-[var(--shadow-sm)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <PieIcon className="h-4 w-4 text-primary" />
              Distribuição por tipo
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="h-[280px] w-full">
              {tipoPieData.length === 0 ? (
                <EmptyChart />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={tipoPieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      outerRadius={85}
                      innerRadius={45}
                      paddingAngle={2}
                      label={({ name, value, percent }) =>
                        `${value} (${(percent * 100).toFixed(0)}%)`
                      }
                      labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
                    >
                      {tipoPieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        border: '1px solid hsl(var(--border))',
                        backgroundColor: 'hsl(var(--popover))',
                        color: 'hsl(var(--foreground))',
                        fontSize: 12,
                      }}
                      formatter={(value: number, name: string) => [
                        value,
                        name,
                      ]}
                    />
                    <Legend
                      verticalAlign="bottom"
                      iconType="square"
                      iconSize={10}
                      wrapperStyle={{ fontSize: 12, paddingTop: 8, color: 'hsl(var(--foreground))' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Daily timeline */}
        <Card className="shadow-[var(--shadow-sm)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <TrendingUp className="h-4 w-4 text-primary" />
              Evolução diária
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="h-[280px] w-full">
              {(data?.daily ?? []).length === 0 ? (
                <EmptyChart />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={data?.daily ?? []}
                    margin={{ top: 16, right: 16, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                    <XAxis
                      dataKey="label"
                      tickLine={false}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      allowDecimals={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        border: '1px solid hsl(var(--border))',
                        backgroundColor: 'hsl(var(--popover))',
                        color: 'hsl(var(--foreground))',
                        fontSize: 12,
                      }}
                      formatter={(value: number) => [value, 'Chamados']}
                      labelFormatter={(l: string) => `Dia: ${l}`}
                    />
                    <Legend
                      verticalAlign="top"
                      iconType="line"
                      iconSize={16}
                      wrapperStyle={{ fontSize: 12, paddingBottom: 4, color: 'hsl(var(--foreground))' }}
                      payload={[{ value: 'Chamados / dia', type: 'line', color: 'hsl(var(--primary))' }]}
                    />
                    <Line
                      type="monotone"
                      dataKey="count"
                      name="Chamados"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: 'hsl(var(--primary))' }}
                      activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2, fill: 'hsl(var(--background))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary */}
      <Card className="shadow-[var(--shadow-sm)]">
        <CardContent className="flex flex-col gap-3 p-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-2">
            <Inbox className="h-4 w-4" />
            Total no período selecionado:{' '}
            <span className="font-semibold text-foreground">
              {data?.totals?.period ?? 0}
            </span>
          </div>
          {data?.from && data?.to && (
            <div className="text-xs">
              De {new Date(data.from).toLocaleDateString('pt-BR')} até{' '}
              {new Date(data.to).toLocaleDateString('pt-BR')}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  helper,
  color,
  loading,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  helper?: string;
  color: string;
  loading?: boolean;
}) {
  return (
    <Card className="shadow-[var(--shadow-sm)] transition hover:shadow-[var(--shadow-md)]">
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="font-display text-2xl font-bold tracking-tight">
            {loading ? (
              <span className="inline-block h-7 w-10 animate-pulse rounded bg-muted" />
            ) : (
              value
            )}
          </div>
          {helper && (
            <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {helper}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyChart() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <BarChart3 className="h-5 w-5" />
      </div>
      <div className="text-sm text-muted-foreground">
        Sem dados no período selecionado.
      </div>
    </div>
  );
}
