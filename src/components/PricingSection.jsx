import { useTranslation } from 'react-i18next';
import { Check, Gift } from 'lucide-react';
import FadeIn from './FadeIn';

export default function PricingSection() {
  const { t } = useTranslation();
  const basic = t('pricing.basic', { returnObjects: true });
  const premium = t('pricing.premium', { returnObjects: true });
  const whatsapp = t('pricing.whatsapp', { returnObjects: true });

  return (
    <section className="section section--offer" id="oferta">
      <div className="container">
        <p className="section-eyebrow section-eyebrow--light">{t('pricing.eyebrow')}</p>
        <h2 className="section-title section-title--light">{t('pricing.title')}</h2>
        <p className="section-desc section-desc--light">{t('pricing.desc')}</p>

        <div className="pricing-grid">
          <FadeIn>
            <div className="pricing-card">
              <div className="pricing-badge-basic">{basic.badge}</div>
              <h3>{basic.title}</h3>
              <ul>
                {basic.features.map((f, i) => (
                  <li key={i}><Check size={14} strokeWidth={2.5} style={{ marginRight: 6, color: 'var(--color-green)' }} /> {f}</li>
                ))}
              </ul>
              <div className="pricing-price">
                <span className="pricing-old">{basic.oldPrice}</span>
                <span className="pricing-now">{basic.currency} <strong>{basic.price}</strong></span>
              </div>
              <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--secondary">{basic.cta}</a>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="pricing-card pricing-card--featured">
              <div className="pricing-badge">{premium.badge}</div>
              <h3>{premium.title}</h3>
              <ul>
                {premium.features.map((f, i) => (
                  <li key={i}><Check size={14} strokeWidth={2.5} style={{ marginRight: 6, color: 'var(--color-green)' }} /> {f}</li>
                ))}
              </ul>
              <div className="bonus-list-mini">
                <p><strong>{premium.bonusLabel}</strong></p>
                {premium.bonusList.map((b, i) => (
                  <span key={i}><Gift size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} /> {b}</span>
                ))}
              </div>
              <div className="pricing-price">
                <span className="pricing-old">{premium.oldPrice}</span>
                <span className="pricing-now">{premium.currency} <strong>{premium.price}</strong></span>
              </div>
              <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary">{premium.cta}</a>
            </div>
          </FadeIn>
        </div>

        <div className="whatsapp-notice">
          <img src="/assets/whatsapp-acesso.png" alt="WhatsApp" loading="lazy" />
          <div>
            <strong>{whatsapp.title}</strong>
            <p>{whatsapp.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
