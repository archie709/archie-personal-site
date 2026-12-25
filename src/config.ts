import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Language } from './i18n';

/** Confirm public contact details here. Empty values render a localized pending state. */
export const profile = {
  name: 'Archie',
  emails: [
    'archie709@163.com',
    'xiao-zy25@mails.tsinghua.edu.cn',
  ],
  github: 'https://github.com/archie709',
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
// The user-confirmed production URL stays stable across Cloudflare preview builds.
const configuredURL = import.meta.env.PUBLIC_SITE_URL || 'https://archie-personal-site.pages.dev';
export const site = { url: configuredURL ? new URL(configuredURL).origin : '' };
