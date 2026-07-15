import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Smartphone, Lock, ShieldCheck } from 'lucide-react';

const VSL_VIDEO = '/final_v1.mp4';

export default function Hero() {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    setPlaying(true);
    requestAnimationFrame(() => {
      const video = videoRef.current;
      if (video) {
        video.muted = false;
        video.play().catch(() => {});
      }
    });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <p className="hero-eyebrow">{t('hero.eyebrow')}</p>
        <h1 className="hero-headline">
          {t('hero.headline')} <span className="highlight">{t('hero.headlineHighlight')}</span> {t('hero.headlineSuffix')}
        </h1>
        <p className="hero-sub">{t('hero.sub')}</p>

        <div className="vsl-player-wrapper">
          <div className="vsl-player" id="vsl-player" onClick={!playing ? handlePlay : undefined}>
            {!playing ? (
              <>
                <img
                  src="/assets/banner-airfryer-v3.webp"
                  alt="Air Fryer Recipes"
                  className="vsl-thumbnail"
                />
                <button className="play-btn" aria-label="Play video" type="button">
                  <svg viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="40" r="40" fill="rgba(0,0,0,0.55)" />
                    <polygon points="32,24 58,40 32,56" fill="#fff" />
                  </svg>
                </button>
              </>
            ) : (
              <video
                ref={videoRef}
                src={VSL_VIDEO}
                controls
                playsInline
                preload="metadata"
                className="vsl-video"
                title="VSL Video"
              />
            )}
          </div>
        </div>

        <div className="hero-cta-area">
          <a href="https://checkoutpro-frontend-tan.vercel.app/c/200-receitas-secretas-para-airfryer" className="cta-btn cta-btn--primary pulse">{t('hero.cta')}</a>
          <div className="cta-trust">
            <span><Smartphone size={14} /> {t('hero.trustImmediate')}</span>
            <span><Lock size={14} /> {t('hero.trustSecure')}</span>
            <span><ShieldCheck size={14} /> {t('hero.trustGuarantee')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
