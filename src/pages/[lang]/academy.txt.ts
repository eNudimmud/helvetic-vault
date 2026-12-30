import type { APIRoute } from 'astro';
import { LANGS, absolute, href } from '../../i18n/utils';
import { course, chapterId, hermesRef } from '../../academy/content';
import { workshops } from '../../academy/workshops';
import { outputs } from '../../academy/generate';

export function getStaticPaths() {
  return LANGS.map(lang => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => {
  const lang = LANGS.find(l => l === params.lang)!;
  const a = course[lang];
  const w = workshops[lang];
  const url = absolute(href(lang, 'academy'));
  const parts = ['# Helvetic Vault · ' + a.title, url, a.lead, a.setup];
  a.chapters.forEach(([title, first, second, exercise, answer, more], i) => {
    parts.push('## ' + String(i + 1).padStart(2, '0') + ' · ' + title, url + '#' + chapterId(i), first, second);
    if (i === 7) parts.push(a.flow.join(' → '));
    parts.push('### ' + a.practice, exercise, '### ' + a.answer, answer, '### ' + a.more, more);
    if (i === 3) parts.push('~/.hermes/skills/plan-action/SKILL.md', 'hermes skills list',
      outputs(w, 'skill', w.skillValues)[2].body, 'https://hermesagent.com/docs/user-guide/features/skills');
    if (i === 6) parts.push(w.local, outputs(w, 'routine', w.routineValues)[3].body,
      'https://hermesagent.com/docs/user-guide/features/cron');
  });
  parts.push(w.source, 'https://github.com/NousResearch/hermes-agent/tree/' + hermesRef);
  return new Response(parts.join('\n\n') + '\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
