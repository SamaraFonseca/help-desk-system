import Image from 'next/image';
import { cn } from '@/lib/utils';

type Size = 'sm' | 'md';

type Props = {
  /** Tamanho do símbolo */
  size?: Size;
  /** Oculta o texto, mostrando apenas o símbolo */
  iconOnly?: boolean;
  /** Classe adicional no container */
  className?: string;
  /** Texto secundário opcional abaixo do nome da marca */
  subtitle?: string;
};

/**
 * Marca WH Central de Atendimento
 * Exibe o logotipo (símbolo "H" dourado sobre fundo escuro) + o nome.
 */
export function BrandLogo({
  size = 'md',
  iconOnly = false,
  className,
  subtitle,
}: Props) {
  const iconDims =
    size === 'sm'
      ? { w: 32, h: 28, wrapper: 'h-8 w-9' }
      : { w: 40, h: 35, wrapper: 'h-10 w-11' };

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'relative shrink-0 overflow-hidden rounded-md',
          iconDims.wrapper,
        )}
      >
        <Image
          src="/logo-wh.png"
          alt="WH Central de Atendimento"
          width={iconDims.w}
          height={iconDims.h}
          priority
          className="h-full w-full object-contain"
        />
      </div>
      {!iconOnly && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              'font-display font-semibold tracking-tight',
              size === 'sm' ? 'text-sm' : 'text-base',
            )}
          >
            WH Central de Atendimento
          </span>
          {subtitle ? (
            <span className="text-xs text-muted-foreground">{subtitle}</span>
          ) : null}
        </div>
      )}
    </div>
  );
}
