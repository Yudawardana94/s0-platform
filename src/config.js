import contentId from '../content/session0.id.json';
import contentEn from '../content/session0.en.json';

const locale = import.meta.env.VITE_LOCALE ?? 'id';

const contentByLocale = {
  id: contentId,
  en: contentEn,
};

const copyByLocale = {
  id: {
    startLabel: 'Mulai Session 0',
    previousLabel: 'Sebelumnya',
    nextLabel: 'Selanjutnya',
    doneLabel: 'Selesai',
    slideCounter: (current, total) => `${current} dari ${total}`,
    dmLabel: 'Dungeon Master',
    dateLabel: 'Tanggal',
    timeLabel: 'Waktu',
  },
  en: {
    startLabel: 'Start Session 0',
    previousLabel: 'Previous',
    nextLabel: 'Next',
    doneLabel: 'Done',
    slideCounter: (current, total) => `${current} of ${total}`,
    dmLabel: 'Dungeon Master',
    dateLabel: 'Date',
    timeLabel: 'Time',
  },
};

export const content = contentByLocale[locale] ?? contentId;
export const copy = copyByLocale[locale] ?? copyByLocale.id;

export const config = {
  locale,
  accentColor: import.meta.env.VITE_ACCENT_COLOR ?? '#a855f7',
  theme: import.meta.env.VITE_UI_THEME ?? 'dark',
  presentationHref: import.meta.env.DEV ? './presentation.html' : '/presentation',
};

export const applyDocumentConfig = (pageTitle) => {
  document.documentElement.lang = config.locale;
  document.documentElement.dataset.theme = config.theme;
  document.documentElement.style.setProperty('--accent-color', config.accentColor);
  document.title = pageTitle;
};
