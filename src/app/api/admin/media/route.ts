import { HeadObjectCommand } from '@aws-sdk/client-s3';
import { requireAdmin } from '@/lib/supabase/admin-guard';
import { getR2 } from '@/lib/r2/client';
import { crossSite, failure } from '@/lib/r2/http';
import { mediaSchema } from '@/lib/validators/upload';

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.status !== 200) return failure(auth.status);
  if (crossSite(request)) return failure(403);
  const input = mediaSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return failure(400);
  const { r2Key, contentType, sizeBytes, width, height } = input.data;
  try {
    const { client, bucket, publicUrl } = getR2();
    const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: r2Key }));
    if (head.ContentLength !== sizeBytes || head.ContentType !== contentType) return failure(409);
    const { data, error } = await auth.supabase.from('media_assets').insert({
      r2_key: r2Key, public_url: publicUrl(r2Key), mime_type: contentType,
      size_bytes: sizeBytes, width, height, uploaded_by: auth.user.id,
    }).select('id, public_url').single();
    if (error) return failure(error.code === '23505' ? 409 : 503);
    return Response.json(data, { status: 201 });
  } catch {
    return failure(503);
  }
}
