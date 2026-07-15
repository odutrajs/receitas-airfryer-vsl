import { useTranslation } from 'react-i18next';
import { Lock, ShieldCheck, Zap } from 'lucide-react';

export default function FinalCta() {
  const { t } = useTranslation();

  return (
    <section className="section section--final-cta">
      <div className="container text-center">
        <h2 className="section-title section-title--light">{t('finalCta.title')}</h2>
        <p className="section-desc section-desc--light">
          {t('finalCta.desc')} <strong>{t('finalCta.price')}</strong>
        </p>
        <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary cta-btn--large pulse">{t('finalCta.cta')}</a>
        <div className="cta-trust cta-trust--light">
          <span><Lock size={14} /> {t('finalCta.trustSecure')}</span>
          <span><ShieldCheck size={14} /> {t('finalCta.trustGuarantee')}</span>
          <span><Zap size={14} /> {t('finalCta.trustImmediate')}</span>
        </div>
      </div>
    </section>
  );
}
