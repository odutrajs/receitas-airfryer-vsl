import { useTranslation } from 'react-i18next';
import { Gift } from 'lucide-react';
import FadeIn from './FadeIn';

const BONUS_IMAGES = [
  '/assets/bonus-lista-compras.webp',
  '/assets/bonus-cardapio-30.webp',
  '/assets/bonus-congelamento.webp',
  '/assets/bonus-temperos.webp',
  '/assets/bonus-15min.webp',
  '/assets/bonus-romanticos.webp',
];

export default function BonusSection() {
  const { t } = useTranslation();
  const items = t('bonus.items', { returnObjects: true });

  return (
    <section className="section section--dark" id="bonus">
      <div className="container">
        <p className="section-eyebrow section-eyebrow--light">
          <Gift size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {t('bonus.eyebrow')}
        </p>
        <h2 className="section-title section-title--light">{t('bonus.title')}</h2>

        <div className="bonus-grid">
          {items.map((b, i) => (
            <FadeIn key={i}>
              <div className="bonus-card">
                <img src={BONUS_IMAGES[i]} alt={b.title} loading="lazy" />
                <div className="bonus-info">
                  <span className="bonus-tag">{b.tag}</span>
                  <h4>{b.title}</h4>
                  <p>{b.desc}</p>
                  <div className="bonus-price">
                    <s>{b.price}</s> <strong>{t('bonus.free')}</strong>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="bonus-total">
          <p>{t('bonus.totalLabel')} <s>{t('bonus.totalOld')}</s></p>
          <p className="bonus-total-free">{t('bonus.totalFree')}</p>
        </div>
      </div>
    </section>
  );
}
