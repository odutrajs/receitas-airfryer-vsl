import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import pt from './pt.json';
import en from './en.json';
import es from './es.json';
import fr from './fr.json';

const PT_COUNTRIES = new Set([
  'BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL',
]);

const ES_COUNTRIES = new Set([
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ',
]);

const FR_COUNTRIES = new Set([
  'FR', 'BE', 'CH', 'LU', 'MC', 'CA',
  'SN', 'CI', 'ML', 'BF', 'NE', 'TD', 'GN', 'BJ', 'TG', 'CF',
  'CG', 'CD', 'CM', 'GA', 'DJ', 'KM', 'MG', 'MU', 'SC', 'RW',
  'BI', 'HT', 'VU', 'PF', 'NC', 'WF', 'RE', 'GP', 'MQ', 'GF', 'YT',
]);

function countryToLang(countryCode) {
  if (PT_COUNTRIES.has(countryCode)) return 'pt';
  if (ES_COUNTRIES.has(countryCode)) return 'es';
  if (FR_COUNTRIES.has(countryCode)) return 'fr';
  return 'en';
}

function getQueryLang() {
  const params = new URLSearchParams(window.location.search);
  return params.get('lang');
}

const queryLang = getQueryLang();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
      es: { translation: es },
      fr: { translation: fr },
    },
    lng: queryLang || 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

if (!queryLang) {
  fetch('https://ipapi.co/json/')
    .then((res) => {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    })
    .then((data) => {
      if (data && data.country_code) {
        const lang = countryToLang(data.country_code);
        if (lang !== i18n.language) {
          i18n.changeLanguage(lang);
        }
      }
    })
    .catch(() => {});
}

export default i18n;
