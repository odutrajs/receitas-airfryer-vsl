import { useTranslation } from 'react-i18next';

export default function FaqSection() {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true });

  return (
    <section className="section" id="faq">
      <div className="container container--narrow">
        <h2 className="section-title">{t('faq.title')}</h2>

        <div className="faq-list">
          {items.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <div className="text-center mt-3">
          <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary">{t('faq.cta')}</a>
        </div>
      </div>
    </section>
  );
}
