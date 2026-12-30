import fr from './fr';
import de from './de';
import en from './en';

export const course = { fr, de, en };
export const chapterId = (i: number) => 'ch-' + String(i + 1).padStart(2, '0');
export const hermesRef = '5b2b57121b7137be4652669353c03e3dfacb1f6a';
export const manual = {
  fr: 'Télécharger le cours',
  de: 'Kurs herunterladen',
  en: 'Download the course',
};
