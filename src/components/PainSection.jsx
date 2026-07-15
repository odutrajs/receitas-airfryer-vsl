import { useTranslation } from 'react-i18next';
import { HeartCrack, Frown, AlertTriangle, Timer } from 'lucide-react';
import FadeIn from './FadeIn';

const ICONS = [
  <HeartCrack size={32} strokeWidth={1.5} />,
  <Frown size={32} strokeWidth={1.5} />,
  <AlertTriangle size={32} strokeWidth={1.5} />,
  <Timer size={32} strokeWidth={1.5} />,
];

export default function PainSection() {
  const { t } = useTranslation();
  const items = t('pain.items', { returnObjects: true });

  return (
    <section className="section section--dark" id="problema">
      <div className="container">
        <h2 className="section-title section-title--light">{t('pain.title')}</h2>
        <div className="pain-grid">
          {items.map((html, i) => (
            <FadeIn key={i}>
              <div className="pain-card">
                <div className="pain-icon">{ICONS[i]}</div>
                <p dangerouslySetInnerHTML={{ __html: html }} />
              </div>
            </FadeIn>
          ))}
        </div>
        <p className="pain-conclusion" dangerouslySetInnerHTML={{ __html: t('pain.conclusion') }} />
      </div>
    </section>
  );
}
