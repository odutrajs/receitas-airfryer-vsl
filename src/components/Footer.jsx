import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <p>{t('footer.rights')}</p>
      <p>{t('footer.disclaimer')}</p>
    </footer>
  );
}
