import Link from 'next/link';
import { TicketForm } from './_components/ticket-form';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/brand-logo';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="WH Central de Atendimento - ir para o início">
            <BrandLogo subtitle="Abertura de chamados" />
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/admin/login" aria-label="Área do atendente">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Área do atendente"
                title="Área do atendente"
              >
                <ShieldCheck className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Atendimento rápido e organizado
              </div>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Como podemos
                <span className="text-primary"> ajudar </span>
                você hoje?
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                Registre sua solicitação em poucos passos. Ao enviar, você
                recebe um número de protocolo único para acompanhar o
                andamento com a nossa equipe.
              </p>
            </div>

            <div id="abrir-chamado" className="lg:pl-8">
              <TicketForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <span className="font-display text-sm font-medium text-foreground/80">
            WH Central de Atendimento
          </span>
          <div>© {new Date().getFullYear()} — Todos os direitos reservados.</div>
        </div>
      </footer>
    </div>
  );
}
