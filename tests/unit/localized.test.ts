import { expect, it } from 'vitest';
import { tField, tList } from '@/lib/i18n/localized';
import en from '../../messages/en.json';
import id from '../../messages/id.json';

it('keeps English and Indonesian UI keys aligned', () => {
  expect(Object.keys(id)).toEqual(Object.keys(en));
  for (const key of Object.keys(en) as (keyof typeof en)[]) {
    expect(Object.keys(id[key])).toEqual(Object.keys(en[key]));
  }
});

it('trims translated values and falls back to English for missing or blank fields', () => {
  expect(tField({ en: 'Home', id: ' Beranda ' }, 'id')).toBe('Beranda');
  expect(tField({ en: 'Home', id: ' ' }, 'id')).toBe('Home');
  expect(tField({ en: 'Home' }, 'id')).toBe('Home');
});

it('falls back to the English list when no translation is usable', () => {
  const en = ['One'];
  expect(tList({ en, id: [' Satu ', ''] }, 'id')).toEqual(['Satu']);
  expect(tList({ en, id: [' '] }, 'id')).toEqual(en);
  expect(tList({ en, id: [] }, 'id')).toEqual(en);
  expect(tList({ en }, 'id')).toEqual(en);
});
