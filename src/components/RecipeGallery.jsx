import { useTranslation } from 'react-i18next';
import { Coffee, Croissant, ChefHat, Sandwich, Cake, GlassWater, Flame, CupSoda } from 'lucide-react';

const RECIPES = Array.from({ length: 12 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  if (num === '03') return `/assets/recipe-03-BEj.webp`;
  return `/assets/recipe-${num}.webp`;
});

const CATEGORY_ICONS = [
  <Coffee size={18} strokeWidth={1.5} />,
  <Croissant size={18} strokeWidth={1.5} />,
  <ChefHat size={18} strokeWidth={1.5} />,
  <Sandwich size={18} strokeWidth={1.5} />,
  <Cake size={18} strokeWidth={1.5} />,
  <GlassWater size={18} strokeWidth={1.5} />,
  <Flame size={18} strokeWidth={1.5} />,
  <CupSoda size={18} strokeWidth={1.5} />,
];

export default function RecipeGallery() {
  const { t } = useTranslation();
  const categories = t('recipes.categories', { returnObjects: true });

  return (
    <section className="section section--warm" id="receitas">
      <div className="container">
        <p className="section-eyebrow">{t('recipes.eyebrow')}</p>
        <h2 className="section-title">{t('recipes.title')}</h2>

        <div className="recipe-gallery">
          {RECIPES.map((src, i) => (
            <img key={i} src={src} alt={`Recipe ${i + 1}`} loading="lazy" />
          ))}
        </div>

        <div className="showcase-block">
          <img
            src="/assets/recipes-showcase-airfryer-v2.webp"
            alt="Showcase"
            className="showcase-img"
            loading="lazy"
          />
          <div className="showcase-text">
            <h3>{t('recipes.showcaseTitle')}</h3>
            <ul className="category-list">
              {categories.map((cat, i) => (
                <li key={i}>
                  <span className="cat-icon">{CATEGORY_ICONS[i]}</span>
                  <span dangerouslySetInnerHTML={{ __html: cat }} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-3">
          <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary">{t('recipes.cta')}</a>
        </div>
      </div>
    </section>
  );
}
