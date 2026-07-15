import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';

export default function StickyCta() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`sticky-cta ${visible ? 'visible' : ''}`}>
      <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary cta-btn--sticky">
        {t('stickyCta')} <ArrowRight size={18} style={{ verticalAlign: 'middle', marginLeft: 4 }} />
      </a>
    </div>
  );
}
