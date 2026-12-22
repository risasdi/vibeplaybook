'use client';

import { useState } from 'react';
import type { DesignTrend } from '@/lib/validators/design-trend';
import { generateCssVariables, generateTailwindTheme, generateShadcnThemeCss } from '@/lib/design-tokens/formatters';
import { Field } from './Fields';

type Tokens = DesignTrend['design_tokens'];
const formats = {
  'CSS :root': generateCssVariables,
  'Tailwind v4': generateTailwindTheme,
  'shadcn/ui': generateShadcnThemeCss,
};

export function TokenEditor({ value, onChange }: { value: Tokens; onChange: (t: Tokens) => void }) {
  const [tab, select] = useState<keyof typeof formats>('CSS :root');
  return (
    <section className="panel">
      <h2>Design tokens</h2>
      <div className="fields">
        {value.palette.map((color, index) => {
          function update(patch: Partial<typeof color>) {
            const palette = value.palette.map((c, i) => index === i ? { ...c, ...patch } : c);
            onChange({ ...value, palette });
          }
          return (
            <div className="min-w-0 space-y-2" key={color.role}>
              <span className="text-xs text-muted">{color.role}</span>
              <div className="grid grid-cols-[40px_minmax(0,1fr)_6rem] items-center gap-2">
                <input aria-label={color.role + ' picker'} type="color" className="size-10 cursor-pointer"
                  value={/^#[a-f0-9]{6}$/i.test(color.hex) ? color.hex : '#000000'} onChange={e => update({ hex: e.target.value })} />
                <input aria-label={color.role + ' color name'} className="control" value={color.name} onChange={e => update({ name: e.target.value })} />
                <input aria-label={color.role + ' hex'} className="control font-mono" maxLength={7}
                  value={color.hex} onChange={e => update({ hex: e.target.value })} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="fields">
        {(['heading', 'body', 'mono', 'googleFontsUrl'] as const).map(k => (
          <Field label={k === 'googleFontsUrl' ? 'Google Fonts URL' : 'Font · ' + k} key={k}
            value={value.fonts[k] ?? ''} onChange={v => onChange({ ...value, fonts: { ...value.fonts, [k]: v } })} />
        ))}
        <Field label="Radius" value={value.radius} onChange={radius => onChange({ ...value, radius })} />
        <Field label="Shadow" value={value.shadow} onChange={shadow => onChange({ ...value, shadow })} />
      </div>
      <div className="tabs">
        {Object.keys(formats).map(name => (
          <button key={name} type="button" className="btn" aria-pressed={tab === name}
            onClick={() => select(name as keyof typeof formats)}>{name}</button>
        ))}
      </div>
      <pre className="max-h-72 overflow-auto rounded-md border border-border bg-canvas p-4 font-mono text-xs leading-6">{formats[tab](value)}</pre>
    </section>
  );
}
