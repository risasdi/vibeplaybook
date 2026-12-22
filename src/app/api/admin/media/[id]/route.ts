import { z } from 'zod';
import { DeleteObjectCommand } from '@aws-sdk/client-s3';
import { requireAdmin } from '@/lib/supabase/admin-guard';
import { getR2 } from '@/lib/r2/client';
import { crossSite, failure } from '@/lib/r2/http';
import { keySchema } from '@/lib/validators/upload';
import { invalidateDesignTrend } from '@/lib/cache/tags';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if (auth.status !== 200) return failure(auth.status);
  if (crossSite(request)) return failure(403);
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) return failure(400);
  const db = auth.supabase;
  const { data, error } = await db.from('media_assets').select('r2_key').eq('id', id.data).maybeSingle();
  if (error) return failure(503);
  if (!data) return failure(404);
  if (!keySchema.safeParse(data.r2_key).success) return failure(409);
  const refs = await db.from('design_trends').select('slug').eq('preview_media_id', id.data);
  if (refs.error) return failure(503);
  try {
    const { client, bucket } = getR2();
    await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: data.r2_key }));
    const deletion = await db.from('media_assets').delete().eq('id', id.data).select('id').single();
    if (deletion.error) return failure(503);
  } catch {
    return failure(503);
  }
  for (const { slug } of refs.data) invalidateDesignTrend(slug);
  return new Response(null, { status: 204 });
}
