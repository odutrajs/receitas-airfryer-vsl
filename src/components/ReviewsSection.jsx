import { useTranslation } from 'react-i18next';
import { Star } from 'lucide-react';
import FadeIn from './FadeIn';

const REVIEW_IMAGES = [
  '/assets/review-lasanha.png',
  '/assets/review-frango.webp',
  '/assets/review-sanduiche-B7t.png',
  '/assets/review-muffin.png',
  '/assets/review-coxinha.png',
];

function Stars({ size = 14 }) {
  return (
    <span className="review-stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={size} fill="var(--color-gold)" stroke="var(--color-gold)" />
      ))}
    </span>
  );
}

export default function ReviewsSection() {
  const { t } = useTranslation();
  const reviews = t('reviews.items', { returnObjects: true });

  return (
    <section className="section" id="depoimentos">
      <div className="container">
        <p className="section-eyebrow">{t('reviews.eyebrow')}</p>
        <h2 className="section-title">{t('reviews.title')}</h2>

        <div className="rating-summary">
          <div className="rating-big">4.9</div>
          <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} fill="var(--color-gold)" stroke="var(--color-gold)" />
            ))}
          </div>
          <p>{t('reviews.ratingCount')}</p>
        </div>

        <div className="reviews-masonry">
          {REVIEW_IMAGES.map((src, i) => (
            <FadeIn key={i}>
              <div className="review-card">
                <img src={src} alt={`Review ${i + 1}`} loading="lazy" />
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="reviews-text">
          {reviews.map((r, i) => (
            <FadeIn key={i}>
              <div className="review-text-card">
                <div className="review-header">
                  <div className="review-avatar">{r.initials}</div>
                  <div>
                    <strong>{r.name}</strong>
                    <Stars />
                  </div>
                </div>
                <p>"{r.text}"</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
