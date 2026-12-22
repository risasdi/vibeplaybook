import { z } from 'zod';

const configSchema = z.object({
  url: z.url({ protocol: /^https?$/ }),
  key: z.string().trim().min(1),
});

// Validate only when a client is requested so the static shell builds offline.
export function readSupabaseConfig() {
  const result = configSchema.safeParse({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
  return result.data;
}

export function getSupabaseConfig() {
  const config = readSupabaseConfig();
  if (!config) {
    throw new Error('Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  }
  return config;
}
