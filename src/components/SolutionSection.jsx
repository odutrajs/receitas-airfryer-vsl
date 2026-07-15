import { useTranslation } from 'react-i18next';
import { UtensilsCrossed, Timer, BookOpen, Sparkles, Users, Smartphone } from 'lucide-react';
import FadeIn from './FadeIn';

const BENEFIT_ICONS = [
  <UtensilsCrossed size={32} strokeWidth={1.5} />,
  <Timer size={32} strokeWidth={1.5} />,
  <BookOpen size={32} strokeWidth={1.5} />,
  <Sparkles size={32} strokeWidth={1.5} />,
  <Users size={32} strokeWidth={1.5} />,
  <Smartphone size={32} strokeWidth={1.5} />,
];

export default function SolutionSection() {
  const { t } = useTranslation();
  const benefits = t('solution.benefits', { returnObjects: true });

  return (
    <section className="section" id="solucao">
      <div className="container">
        <p className="section-eyebrow">{t('solution.eyebrow')}</p>
        <h2 className="section-title">{t('solution.title')}</h2>
        <p className="section-desc" dangerouslySetInnerHTML={{ __html: t('solution.desc') }} />

        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <FadeIn key={i}>
              <div className="benefit-item">
                <div className="benefit-icon">{BENEFIT_ICONS[i]}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
