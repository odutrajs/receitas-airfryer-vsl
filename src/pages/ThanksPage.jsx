import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Brand, LogoMark } from '../components/Logo';
import { trackMeta } from '../lib/metaPixel';
import './access.css';

const STEPS = [
  {
    n: '01',
    title: 'Open your vault',
    text: 'Everything you bought is unlocked — templates, AI prompts, sprint, and bonuses.',
  },
  {
    n: '02',
    title: 'Pick one template',
    text: 'Start with a Hook or POV model. Don’t overthink day one.',
  },
  {
    n: '03',
    title: 'Run the AI prompt & post',
    text: 'Paste into ChatGPT or Claude, customize for your niche, and ship the video.',
  },
];

export default function ThanksPage() {
  useEffect(() => {
    trackMeta('Purchase', { value: 47.0, currency: 'USD' });
  }, []);

  return (
    <div className="vc vc-thanks">
      <div className="vc-thanks__glow" aria-hidden="true" />

      <header className="vc-top">
        <div className="vc-top__inner">
          <Link to="/" className="vc-top__brand">
            <LogoMark className="vc-top__mark" />
            <Brand />
          </Link>
          <Link to="/" className="vc-link">
            Back to site
          </Link>
        </div>
      </header>

      <main className="vc-thanks__wrap">
        <p className="vc-kicker">Purchase confirmed</p>
        <h1 className="vc-h1">You’re in. Welcome to ViralClip.</h1>
        <p className="vc-lead">
          Your vault is ready. Follow the three steps below — most members go from zero to a finished script in under 15 minutes.
        </p>

        <div className="vc-check-steps">
          {STEPS.map((step) => (
            <div key={step.n} className="vc-check-step">
              <span className="vc-check-step__n">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="vc-thanks__actions">
          <Link to="/access" className="vc-btn vc-btn--primary">
            Open my vault →
          </Link>
          <p className="vc-thanks__micro">Lifetime access · 7 days free or your money back</p>
        </div>
      </main>
    </div>
  );
}
