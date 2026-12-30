import type { APIRoute } from 'astro';
import { LANGS, absolute, href, t } from '../i18n/utils';
import { manual } from '../academy/content';

export const GET: APIRoute = () => {
  const lines = ['# Helvetic Vault', '> ' + t('fr').seo.home.description];
  for (const lang of LANGS) {
    const dict = t(lang);
    lines.push('', '## ' + dict.label, '');
    for (const key of ['home', 'services', 'method', 'pricing', 'academy', 'booking', 'privacy'] as const) {
      lines.push('- [' + dict.seo[key].title + '](' + absolute(href(lang, key)) + ')');
      if (key === 'academy') {
        lines.push('- [' + manual[lang] + ' (TXT)](' + absolute(href(lang, 'home')) + 'academy.txt)');
      }
    }
  }
  return new Response(lines.join('\n') + '\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
