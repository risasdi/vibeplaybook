import { requireAdmin } from '@/lib/supabase/admin-guard';
import { presignUpload } from '@/lib/r2/presign';
import { crossSite, failure } from '@/lib/r2/http';
import { uploadSchema } from '@/lib/validators/upload';
import { rateLimited } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.status !== 200) return failure(auth.status);
  if (crossSite(request)) return failure(403);
  if (rateLimited('upload:' + auth.user.id, 30, 60000)) return failure(429);
  const input = uploadSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return failure(400);
  try {
    return Response.json(await presignUpload(input.data));
  } catch {
    return failure(503);
  }
}
