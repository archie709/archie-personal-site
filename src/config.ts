import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Language } from './i18n';

/** Confirm public contact details here. Empty values render a localized pending state. */
export const profile = {
  name: 'Archie Xiao',
  email: '',
  github: '',
};
export const cvPaths: Record<Language, string> = {
  zh: '/cv/archie-cv-zh.pdf',
  en: '/cv/archie-cv-en.pdf',
  ja: '/cv/archie-cv-ja.pdf',
};
export function availableCV(language: Language): string | undefined {
  const href = cvPaths[language];
  const file = resolve('public', href.slice(1));
  return existsSync(file) && statSync(file).isFile() ? href : undefined;
}
// Values are injected at build time. Never guess a public domain from a Git remote.
const configuredURL = import.meta.env.PUBLIC_SITE_URL || import.meta.env.CF_PAGES_URL || '';
export const site = { url: configuredURL ? new URL(configuredURL).origin : '' };
