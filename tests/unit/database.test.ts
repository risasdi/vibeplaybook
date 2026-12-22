import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { it, expect } from 'vitest';

it('applies the migration, seeds twice, and isolates drafts and writes with RLS', async () => {
  const db = new PGlite({ extensions: { pg_trgm, pgcrypto } });
  const count = async (source: string) =>
    (await db.query<{ n: number }>(`select count(*)::int n from ${source}`)).rows[0].n;
  try {
    await db.exec(`
      create role anon;
      create role authenticated;
      create schema auth;
      create table auth.users (id uuid primary key);
      create function auth.uid() returns uuid language sql as
        $$ select current_setting('request.jwt.claim.sub', true)::uuid $$;
      grant usage on schema auth to authenticated;
    `);
    await db.exec(readFileSync('supabase/migrations/202612220001_initial_schema.sql', 'utf8'));
    const seed = readFileSync('supabase/seed.sql', 'utf8');
    await db.exec(seed);
    await db.exec(seed);
    expect(await count("pg_class where relnamespace='public'::regnamespace and relkind='r' and relrowsecurity")).toBe(10);
    for (const [table, n] of Object.entries({
      product_tracks: 5, design_trends: 6, hosting_providers: 8, deploy_playbooks: 5,
      prompt_snippets: 6, design_trend_tracks: 6, hosting_provider_tracks: 8, prompt_snippet_tracks: 6,
    })) expect(await count(table)).toBe(n);

    const uid = '00000000-0000-4000-8000-000000000001';
    await db.exec(`
      update design_trends set status='draft' where slug='swiss-editorial';
      insert into auth.users values ('${uid}');
      set role anon;
    `);
    expect(await count('design_trends')).toBe(5);
    expect(await count("design_trends where status='draft'")).toBe(0);
    await db.exec(`set role authenticated; set request.jwt.claim.sub = '${uid}'`);
    const insert = `insert into prompt_snippets(slug,title_i18n,description_i18n,category,content)
      values ('test','{"en":"Test"}','{"en":"Test"}','agent_rules','test')`;
    await expect(db.exec(insert)).rejects.toMatchObject({ code: '42501' });
    await expect(db.exec(`insert into admin_profiles(user_id,role) values ('${uid}','owner')`))
      .rejects.toMatchObject({ code: '42501' });
    await db.exec(`reset role; insert into admin_profiles(user_id,role) values ('${uid}','owner'); set role authenticated;`);
    expect(await count('design_trends')).toBe(6);
    await db.exec(insert);
    expect(await count('prompt_snippet_tracks')).toBe(7);
    await db.exec("delete from prompt_snippets where slug='test'");
    expect(await count('prompt_snippet_tracks')).toBe(6);
  } finally {
    await db.close();
  }
}, 30000);
