import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import uzb from '../../public/translate/uzb.json';
import rus from '../../public/translate/rus.json';
import eng from '../../public/translate/eng.json';

i18n
  .use(initReactI18next)
  .init({
    fallbackLng: 'uzb',
    debug: true,
    lng: 'uzb',
    resources: {
      uzb: { translation: uzb },
      rus: { translation: rus },
      eng: { translation: eng }
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
