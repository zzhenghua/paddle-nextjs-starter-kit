import { zh } from './zh';
import { en } from './en';

export type Locale = 'zh' | 'en';

export const translations = {
  zh,
  en,
};

export type Translations = typeof translations[Locale];

export function getTranslation(locale: Locale) {
  return translations[locale];
}
