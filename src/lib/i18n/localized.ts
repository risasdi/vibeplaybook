import type { Locale, LocalizedStringList, LocalizedText } from '@/types/domain';

export function tField(field: LocalizedText, locale: Locale): string {
  return field[locale]?.trim() || field.en;
}

export function tList(field: LocalizedStringList, locale: Locale): string[] {
  const items = field[locale]?.map(item => item.trim()).filter(Boolean);
  return items?.length ? items : field.en;
}
