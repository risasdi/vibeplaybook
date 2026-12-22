import 'server-only';
import { S3Client } from '@aws-sdk/client-s3';
import { z } from 'zod';

const settings = z.object({
  R2_ACCOUNT_ID: z.string().regex(/^[a-zA-Z0-9]+$/),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
  R2_BUCKET_NAME: z.string().regex(/^[a-z0-9-]{3,63}$/),
  NEXT_PUBLIC_R2_PUBLIC_URL: z.url({ protocol: /^https$/ }),
});

export function getR2() {
  const result = settings.safeParse(process.env);
  if (!result.success) throw new Error('R2 is not configured.');
  const env = result.data;
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    requestChecksumCalculation: 'WHEN_REQUIRED',
    credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
  });
  return {
    client, bucket: env.R2_BUCKET_NAME,
    publicUrl: (key: string) => new URL('/' + key, env.NEXT_PUBLIC_R2_PUBLIC_URL).href,
  };
}
