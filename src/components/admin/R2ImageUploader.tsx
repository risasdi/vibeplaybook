'use client';

import Image from 'next/image';
import { Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { z } from 'zod';
import { mediaSchema, uploadSchema } from '@/lib/validators/upload';

async function post(endpoint: string, data: unknown) {
  const response = await fetch('/api/admin/' + endpoint, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Upload failed.');
  return result;
}

function put(url: string, file: File, progress: (percent: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url);
    xhr.timeout = 60000;
    xhr.setRequestHeader('Content-Type', file.type);
    xhr.upload.onprogress = e => progress(Math.floor(100 * e.loaded / file.size));
    const fail = () => reject(new Error('Upload failed. Check your connection and the R2 CORS settings.'));
    xhr.onerror = xhr.ontimeout = xhr.onabort = fail;
    xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : fail();
    xhr.send(file);
  });
}

export function R2ImageUploader({ id, url, onChange, onBusy }: {
  id: string | null; url: string | null;
  onChange: (id: string | null, url: string | null) => void; onBusy: (busy: boolean) => void;
}) {
  const picker = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');

  async function upload(file?: File) {
    if (!file || progress !== null) return;
    setError('');
    const input = uploadSchema.safeParse({ folder: 'trends', contentType: file.type, sizeBytes: file.size });
    if (!input.success) return setError('Select a PNG, JPEG, WebP or AVIF image up to 5 MB.');
    onBusy(true);
    setProgress(0);
    try {
      const bitmap = await createImageBitmap(file);
      const { width, height } = bitmap;
      bitmap.close();
      if (width * 9 !== height * 16 || width > 16384) throw new Error('Use a 16:9 image, for example 1600 × 900.');
      const signed = z.object({ uploadUrl: z.url(), r2Key: z.string() }).parse(await post('upload-url', input.data));
      const metadata = mediaSchema.parse({ ...input.data, width, height, r2Key: signed.r2Key });
      await put(signed.uploadUrl, file, setProgress);
      const media = z.object({ id: z.uuid(), public_url: z.url() }).parse(await post('media', metadata));
      onChange(media.id, media.public_url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      onBusy(false);
      setProgress(null);
    }
  }

  async function remove() {
    if (!id || !confirm('Delete this file from R2 immediately? All trends using this preview will lose it.')) return;
    onBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/media/' + id, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      onChange(null, null);
    } catch {
      setError('Could not delete this image. Try again.');
    } finally {
      onBusy(false);
    }
  }

  return (
    <section className="panel">
      <h2>Preview image</h2>
      {url ? (
        <>
          <div className="relative aspect-video overflow-hidden rounded-md border border-border">
            <Image fill sizes="(max-width: 768px) 100vw, 800px" className="object-contain" src={url} alt="Design preview" unoptimized />
          </div>
          <div className="tabs">
            <button type="button" className="btn" onClick={() => onChange(null, null)}>Detach only</button>
            <button type="button" className="btn" onClick={remove}>Delete from R2</button>
          </div>
          <p className="text-muted">Save the item to apply the selected preview. Detaching keeps the file in storage.</p>
        </>
      ) : (
        <>
          <input hidden type="file" ref={picker} accept="image/png,image/jpeg,image/webp,image/avif"
            onChange={e => { void upload(e.target.files?.[0]); e.target.value = ''; }} />
          <button type="button" className="grid w-full justify-items-center gap-2 rounded-lg border border-dashed border-border px-4 py-8 hover:border-primary"
            onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); void upload(e.dataTransfer.files[0]); }}
            onClick={() => picker.current?.click()}>
            <Upload className="text-accent-text" size={20} />
            Drop an image here or choose a file
            <span className="text-xs text-muted">16:9 · PNG, JPEG, WebP, AVIF · 5 MB max</span>
          </button>
        </>
      )}
      {progress !== null && <p role="status">{progress === 100 ? 'Verifying image…' : `Uploading ${progress}%`}</p>}
      {error && <p className="notice" role="alert">{error}</p>}
    </section>
  );
}
