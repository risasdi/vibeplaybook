import type { ReactNode } from 'react';

export function Field({ label, value, onChange, rows, mono }: {
  label: string; value: string; onChange: (v: string) => void; rows?: number; mono?: boolean;
}) {
  const props = { className: mono ? 'control font-mono text-xs' : 'control', value };
  return (
    <label className="field">{label}
      {rows ? <textarea {...props} rows={rows} onChange={e => onChange(e.target.value)} />
        : <input {...props} onChange={e => onChange(e.target.value)} />}
    </label>
  );
}

export function Lines({ label, values, onChange }: {
  label: string; values: string[]; onChange: (values: string[]) => void;
}) {
  return <Field label={label + ' · one per line'} value={values.join('\n')} rows={3} onChange={v => onChange(v.split('\n'))} />;
}

export function Choice<T extends string>({ label, options, value, onChange }: {
  label: string; options: readonly T[]; value: T; onChange: (value: T) => void;
}) {
  return (
    <label className="field">{label}
      <select className="control" value={value} onChange={e => {
        const choice = options.find(option => option === e.target.value);
        if (choice) onChange(choice);
      }}>
        {options.map(option => <option value={option} key={option}>{option.replaceAll('_', ' ')}</option>)}
      </select>
    </label>
  );
}

export function Check({ children, checked, onChange }: {
  children: ReactNode; checked: boolean; onChange: (value: boolean) => void;
}) {
  return <label className="flex min-h-10 items-center gap-2"><input type="checkbox" checked={checked}
    className="size-4 accent-primary" onChange={e => onChange(e.target.checked)} />{children}</label>;
}

export function Numeric({ label, value, onChange, step = 1 }: {
  label: string; value: number; onChange: (n: number) => void; step?: number;
}) {
  return <label className="field">{label}<input className="control font-mono" type="number" step={step}
    value={Number.isNaN(value) ? '' : value} onChange={e => onChange(e.target.valueAsNumber)} /></label>;
}
