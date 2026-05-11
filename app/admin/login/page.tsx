import { LoginForm } from './_components/login-form';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  return (
    <div className="hero-gradient relative flex min-h-screen flex-col">
      <header className="w-full border-b border-border/40 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="WH Central de Atendimento - ir para o início">
            <BrandLogo />
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Acesso restrito
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Entre para gerenciar os chamados da central.
            </p>
          </div>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
