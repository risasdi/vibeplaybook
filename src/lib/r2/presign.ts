import 'server-only';
import { randomUUID } from 'node:crypto';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { extensions, type Upload } from '@/lib/validators/upload';
import { getR2 } from './client';

export async function presignUpload({ folder, contentType, sizeBytes }: Upload) {
  const { client, bucket, publicUrl } = getR2();
  const month = new Date().toISOString().slice(0, 7).replace('-', '/');
  const r2Key = `${folder}/${month}/${randomUUID()}.${extensions[contentType]}`;
  const command = new PutObjectCommand({
    Bucket: bucket, Key: r2Key, ContentType: contentType, ContentLength: sizeBytes,
  });
  const uploadUrl = await getSignedUrl(client, command, {
    expiresIn: 60, signableHeaders: new Set(['content-type', 'content-length']),
  });
  return { uploadUrl, r2Key, publicUrl: publicUrl(r2Key), expiresInSeconds: 60 };
}
