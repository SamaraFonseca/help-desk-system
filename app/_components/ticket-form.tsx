'use client';

import { useState, useMemo, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  IdCard,
  Tag,
  FileText,
  Send,
  CheckCircle2,
  Copy,
  Plus,
  Loader2,
  ShieldAlert,
  Check,
  Paperclip,
  X,
  File as FileIcon,
  Image as ImageIcon,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  TIPOS_SOLICITACAO,
  formatCpfCnpj,
  isValidCpfCnpj,
  isValidEmail,
  onlyDigits,
} from '@/lib/ticket-utils';

type FormValues = {
  nome: string;
  email: string;
  cpfCnpj: string;
  tipo: string;
  descricao: string;
};

const ALLOWED_MIME = ['application/pdf', 'image/jpeg', 'image/png'] as const;
const ACCEPT_ATTR = '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_FILES = 5;

type PendingFile = {
  key: string;
  file: File;
  cloudStoragePath?: string;
  status: 'pending' | 'uploading' | 'done' | 'error';
  error?: string;
};

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function TicketForm() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      nome: '',
      email: '',
      cpfCnpj: '',
      tipo: '',
      descricao: '',
    },
  });

  const [result, setResult] = useState<{ protocolo: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [files, setFiles] = useState<PendingFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const tipoValue = watch('tipo');
  const cpfCnpjValue = watch('cpfCnpj');

  const descricaoValue = watch('descricao') ?? '';
  const descricaoCount = useMemo(
    () => descricaoValue?.length ?? 0,
    [descricaoValue],
  );

  const hasUploadingFile = files.some((f) => f.status === 'uploading');

  const handleFilesSelected = async (selected: FileList | null) => {
    if (!selected || selected.length === 0) return;
    const available = MAX_FILES - files.length;
    if (available <= 0) {
      toast.error(`Máximo de ${MAX_FILES} arquivos por chamado.`);
      return;
    }
    const newFiles: PendingFile[] = [];
    for (const file of Array.from(selected).slice(0, available)) {
      if (!ALLOWED_MIME.includes(file.type as (typeof ALLOWED_MIME)[number])) {
        toast.error(`"${file.name}": formato não permitido (use PDF, JPG ou PNG).`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`"${file.name}": tamanho excede 5 MB.`);
        continue;
      }
      newFiles.push({
        key: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        status: 'uploading',
      });
    }
    if (newFiles.length === 0) return;
    setFiles((prev) => [...prev, ...newFiles]);

    // Upload em paralelo
    await Promise.all(newFiles.map((pf) => uploadOne(pf)));
  };

  const uploadOne = async (pf: PendingFile) => {
    try {
      const presignRes = await fetch('/api/uploads/presign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: pf.file.name,
          contentType: pf.file.type,
          sizeBytes: pf.file.size,
        }),
      });
      const presignData = await presignRes.json().catch(() => ({}));
      if (!presignRes.ok) {
        throw new Error(presignData?.error ?? 'Falha ao preparar upload.');
      }
      const { uploadUrl, cloudStoragePath } = presignData as {
        uploadUrl: string;
        cloudStoragePath: string;
      };

      // Detecta se o signed header requer Content-Disposition
      const urlObj = new URL(uploadUrl);
      const signedHeaders = urlObj.searchParams.get('X-Amz-SignedHeaders') ?? '';
      const headers: Record<string, string> = {
        'Content-Type': pf.file.type,
      };
      if (signedHeaders.includes('content-disposition')) {
        headers['Content-Disposition'] = 'attachment';
      }

      const putRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers,
        body: pf.file,
      });
      if (!putRes.ok) {
        throw new Error('Falha ao enviar arquivo ao armazenamento.');
      }

      setFiles((prev) =>
        prev.map((x) =>
          x.key === pf.key
            ? { ...x, status: 'done', cloudStoragePath }
            : x,
        ),
      );
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido';
      setFiles((prev) =>
        prev.map((x) =>
          x.key === pf.key ? { ...x, status: 'error', error: message } : x,
        ),
      );
      toast.error(`Falha ao anexar "${pf.file.name}": ${message}`);
    }
  };

  const removeFile = (key: string) => {
    setFiles((prev) => prev.filter((f) => f.key !== key));
  };

  const onSubmit = async (values: FormValues) => {
    if (hasUploadingFile) {
      toast.error('Aguarde a conclusão dos uploads antes de enviar.');
      return;
    }
    const attachments = files
      .filter((f) => f.status === 'done' && f.cloudStoragePath)
      .map((f) => ({
        fileName: f.file.name,
        mimeType: f.file.type,
        sizeBytes: f.file.size,
        cloudStoragePath: f.cloudStoragePath!,
      }));

    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          cpfCnpj: onlyDigits(values.cpfCnpj),
          attachments,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.error ?? 'Erro ao enviar chamado.');
        return;
      }
      setResult({ protocolo: data?.protocolo ?? '' });
      toast.success('Chamado registrado com sucesso!');
      reset();
      setFiles([]);
    } catch (err) {
      console.error(err);
      toast.error('Falha de conexão. Tente novamente.');
    }
  };

  const copyProtocol = async () => {
    if (!result?.protocolo) return;
    try {
      await navigator.clipboard?.writeText?.(result.protocolo);
      setCopied(true);
      toast.success('Protocolo copiado!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Não foi possível copiar.');
    }
  };

  const openNewTicket = () => {
    setResult(null);
    setCopied(false);
    setFiles([]);
  };

  return (
    <Card className="relative overflow-hidden shadow-[var(--shadow-lg)]">
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <CardHeader className="items-center text-center">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-9 w-9" />
              </motion.div>
              <CardTitle className="font-display text-2xl tracking-tight">
                Seu chamado foi registrado com sucesso.
              </CardTitle>
              <CardDescription className="text-base">
                Nossa equipe irá analisar e retornar em breve.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary/80">
                  Protocolo
                </div>
                <div className="mt-2 break-all font-mono text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                  {result.protocolo}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Guarde este número para acompanhar seu atendimento.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={copyProtocol}
                  aria-label="Copiar protocolo"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-emerald-600" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copiar protocolo
                    </>
                  )}
                </Button>
                <Button type="button" className="flex-1" onClick={openNewTicket}>
                  <Plus className="mr-2 h-4 w-4" />
                  Abrir novo chamado
                </Button>
              </div>
              <div className="flex items-start gap-2 rounded-lg border border-primary/25 bg-primary/5 p-3 text-xs text-primary/90">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Para sua segurança, algumas solicitações podem exigir
                  validação adicional. Em breve nossa equipe entrará em contato
                  pelo e-mail informado.
                </span>
              </div>
            </CardContent>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <CardHeader>
              <CardTitle className="font-display text-2xl tracking-tight">
                Abrir um chamado
              </CardTitle>
              <CardDescription>
                Preencha os campos abaixo. Um protocolo único será gerado
                automaticamente.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Nome */}
              <div className="space-y-1.5">
                <Label htmlFor="nome">Nome completo</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="nome"
                    placeholder="Digite seu nome completo"
                    className="pl-10"
                    {...register('nome', {
                      required: 'Informe seu nome completo.',
                      minLength: { value: 2, message: 'Nome muito curto.' },
                    })}
                  />
                </div>
                {errors.nome && (
                  <p className="text-xs text-destructive">{errors.nome.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email">E-mail</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    className="pl-10"
                    {...register('email', {
                      required: 'Informe seu e-mail.',
                      validate: (v) => isValidEmail(v) || 'E-mail inválido.',
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              {/* CPF/CNPJ */}
              <div className="space-y-1.5">
                <Label htmlFor="cpfCnpj">CPF ou CNPJ</Label>
                <div className="relative">
                  <IdCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="cpfCnpj"
                    placeholder="Apenas números"
                    className="pl-10"
                    value={cpfCnpjValue ?? ''}
                    onChange={(e) => {
                      const raw = e.target.value ?? '';
                      const digits = onlyDigits(raw).slice(0, 14);
                      setValue('cpfCnpj', formatCpfCnpj(digits), {
                        shouldValidate: true,
                      });
                    }}
                  />
                  <input
                    type="hidden"
                    {...register('cpfCnpj', {
                      validate: (v) =>
                        isValidCpfCnpj(v) ||
                        'Informe 11 dígitos para CPF ou 14 para CNPJ.',
                    })}
                  />
                </div>
                {errors.cpfCnpj && (
                  <p className="text-xs text-destructive">{errors.cpfCnpj.message}</p>
                )}
              </div>

              {/* Tipo */}
              <div className="space-y-1.5">
                <Label htmlFor="tipo">Tipo de solicitação</Label>
                <Select
                  value={tipoValue || undefined}
                  onValueChange={(v) =>
                    setValue('tipo', v, { shouldValidate: true })
                  }
                >
                  <SelectTrigger id="tipo" className="w-full">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      <SelectValue placeholder="Selecione uma opção" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {TIPOS_SOLICITACAO.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input
                  type="hidden"
                  {...register('tipo', {
                    required: 'Selecione um tipo de solicitação.',
                  })}
                />
                {errors.tipo && (
                  <p className="text-xs text-destructive">{errors.tipo.message}</p>
                )}
              </div>

              {/* Descrição */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="descricao">Descrição do problema</Label>
                  <span className="text-xs text-muted-foreground">
                    {descricaoCount}/1000
                  </span>
                </div>
                <div className="relative">
                  <FileText className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Textarea
                    id="descricao"
                    rows={5}
                    maxLength={1000}
                    placeholder="Descreva detalhadamente a sua solicitação..."
                    className="pl-10"
                    {...register('descricao', {
                      required: 'Descreva o seu problema.',
                      minLength: {
                        value: 10,
                        message: 'A descrição deve ter pelo menos 10 caracteres.',
                      },
                    })}
                  />
                </div>
                {errors.descricao && (
                  <p className="text-xs text-destructive">{errors.descricao.message}</p>
                )}
              </div>

              {/* Anexos */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label>Anexos (opcional)</Label>
                  <span className="text-xs text-muted-foreground">
                    {files.length}/{MAX_FILES} • até 5 MB
                  </span>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept={ACCEPT_ATTR}
                  className="hidden"
                  onChange={(e) => {
                    handleFilesSelected(e.target.files);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={files.length >= MAX_FILES}
                >
                  <Paperclip className="mr-2 h-4 w-4" />
                  {files.length === 0
                    ? 'Anexar PDF, JPG ou PNG'
                    : 'Adicionar mais arquivos'}
                </Button>

                {files.length > 0 && (
                  <ul className="space-y-1.5">
                    {files.map((f) => {
                      const isImage = f.file.type.startsWith('image/');
                      const Icon = isImage ? ImageIcon : FileIcon;
                      return (
                        <li
                          key={f.key}
                          className="flex items-center gap-2 rounded-md border border-border bg-background/40 px-3 py-2 text-sm"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-primary" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium">
                              {f.file.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatSize(f.file.size)}
                              {f.status === 'uploading' && ' • enviando...'}
                              {f.status === 'done' && ' • pronto'}
                              {f.status === 'error' && ` • erro: ${f.error}`}
                            </div>
                          </div>
                          {f.status === 'uploading' ? (
                            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                          ) : f.status === 'done' ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : null}
                          <button
                            type="button"
                            onClick={() => removeFile(f.key)}
                            className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label={`Remover ${f.file.name}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <p className="text-xs text-muted-foreground">
                  Formatos aceitos: PDF, JPG, PNG. Até {MAX_FILES} arquivos, máx. 5 MB cada.
                </p>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-primary/25 bg-primary/5 p-3 text-xs text-primary/90">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Para sua segurança, algumas solicitações podem exigir validação
                  adicional.
                </span>
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSubmitting || hasUploadingFile}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : hasUploadingFile ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Aguardando upload...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar chamado
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Após o envio, o chamado não poderá ser editado. Ao enviar, você
                concorda que as informações fornecidas serão armazenadas com
                segurança para atendimento do chamado.
              </p>
            </CardContent>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}
