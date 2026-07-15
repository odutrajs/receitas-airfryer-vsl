import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import FadeIn from './FadeIn';

export default function PerfectForSection() {
  const { t } = useTranslation();
  const items = t('perfectFor.items', { returnObjects: true });

  return (
    <section className="section" id="para-voce">
      <div className="container">
        <h2 className="section-title">{t('perfectFor.title')}</h2>
        <div className="checklist-grid">
          {items.map((item, i) => (
            <FadeIn key={i}>
              <div className="check-item">
                <span className="check-mark"><Check size={16} strokeWidth={3} /></span>
                {item}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
