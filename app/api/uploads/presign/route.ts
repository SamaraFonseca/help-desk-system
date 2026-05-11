import { NextRequest, NextResponse } from 'next/server';
import { generatePresignedUploadUrl } from '@/lib/s3';

export const dynamic = 'force-dynamic';

const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Endpoint público: gera URL pre-assinada para upload de anexo de ticket.
 * Valida tipo e tamanho antes de liberar a URL.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const fileName = (body?.fileName ?? '').toString().trim();
    const contentType = (body?.contentType ?? '').toString().trim();
    const sizeBytes = Number(body?.sizeBytes ?? 0);

    if (!fileName) {
      return NextResponse.json({ error: 'Nome do arquivo inválido.' }, { status: 400 });
    }
    if (!ALLOWED_MIME_TYPES.includes(contentType)) {
      return NextResponse.json(
        { error: 'Formato não permitido. Use PDF, JPG ou PNG.' },
        { status: 400 },
      );
    }
    if (!Number.isFinite(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: `Cada arquivo deve ter no máximo ${MAX_FILE_SIZE_BYTES / 1024 / 1024}MB.` },
        { status: 400 },
      );
    }

    const { uploadUrl, cloud_storage_path } = await generatePresignedUploadUrl(
      fileName,
      contentType,
      false, // anexos são privados por padrão
    );

    return NextResponse.json({ uploadUrl, cloudStoragePath: cloud_storage_path });
  } catch (err) {
    console.error('presign upload error:', err);
    return NextResponse.json({ error: 'Falha ao preparar upload.' }, { status: 500 });
  }
}
