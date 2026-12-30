/**
 * Vérifie que de.ts et en.ts ont exactement la même structure que fr.ts.
 * Usage : node --experimental-strip-types scripts/check-i18n.ts
 */
import mainFr from '../src/i18n/fr.ts';
import mainDe from '../src/i18n/de.ts';
import mainEn from '../src/i18n/en.ts';
import academyFr from '../src/academy/fr.ts';
import academyDe from '../src/academy/de.ts';
import academyEn from '../src/academy/en.ts';
import { workshops } from '../src/academy/workshops.ts';
import { approach } from '../src/i18n/approach.ts';
import { landing } from '../src/i18n/landing.ts';
import { tutorial } from '../src/i18n/tutorial.ts';
import { booking } from '../src/i18n/booking.ts';

function dictionaries(lang: 'fr'|'de'|'en') {
  return { workshops: workshops[lang], approach: approach[lang], landing: landing[lang],
    tutorial: tutorial[lang], booking: booking[lang] };
}
const fr = { main: mainFr, academy: academyFr, ...dictionaries('fr') };
const de = { main: mainDe, academy: academyDe, ...dictionaries('de') };
const en = { main: mainEn, academy: academyEn, ...dictionaries('en') };

function shape(value: unknown, path: string, out: string[]): string[] {
  if (Array.isArray(value)) {
    out.push(`${path}[]:${value.length}`);
    value.forEach((item, index) => shape(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    Object.keys(value as Record<string, unknown>)
      .sort()
      .forEach((key) => shape((value as Record<string, unknown>)[key], `${path}.${key}`, out));
  } else {
    out.push(`${path}:${typeof value}`);
  }
  return out;
}

function findEmpty(value: unknown, path: string, out: string[]): string[] {
  if (typeof value === 'string') {
    if (!value.trim()) out.push(path);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => findEmpty(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([key, item]) =>
      findEmpty(item, `${path}.${key}`, out),
    );
  }
  return out;
}

const reference = shape(fr, '', []);
let failed = false;

for (const [name, dict] of [
  ['de', de],
  ['en', en],
] as const) {
  const current = shape(dict, '', []);
  const missing = reference.filter((key) => !current.includes(key));
  const extra = current.filter((key) => !reference.includes(key));

  if (missing.length || extra.length) {
    failed = true;
    console.error(`✗ ${name} : structure différente de fr`);
    missing.forEach((key) => console.error(`   manque  ${key}`));
    extra.forEach((key) => console.error(`   en trop ${key}`));
  } else {
    console.log(`✓ ${name} : ${reference.length} clés alignées sur fr`);
  }
}

const empties = [
  ...findEmpty(fr, 'fr', []),
  ...findEmpty(de, 'de', []),
  ...findEmpty(en, 'en', []),
];

if (empties.length) {
  failed = true;
  console.error(`✗ chaînes vides : ${empties.join(', ')}`);
} else {
  console.log('✓ aucune chaîne vide');
}

process.exit(failed ? 1 : 0);
