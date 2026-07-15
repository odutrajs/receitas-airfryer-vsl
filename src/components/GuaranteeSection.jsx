import { useTranslation } from 'react-i18next';

export default function GuaranteeSection() {
  const { t } = useTranslation();

  return (
    <section className="section" id="garantia">
      <div className="container">
        <div className="guarantee-block">
          <img src="/assets/garantia-selo.png" alt="Guarantee" loading="lazy" />
          <div className="guarantee-text">
            <h2>{t('guarantee.title')}</h2>
            <p dangerouslySetInnerHTML={{ __html: t('guarantee.desc') }} />
            <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary">{t('guarantee.cta')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
