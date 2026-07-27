import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brand, LogoMark } from '../components/Logo';
import { trackMeta } from '../lib/metaPixel';
import './home.css';

const CHECKOUT_URL = '/thanks';

function trackInitiateCheckout() {
  trackMeta('InitiateCheckout');
}

const TEMPLATES = [
  { tag: 'Hook', title: '1-Second Pattern Interrupt', meta: 'Reels · TikTok' },
  { tag: 'POV', title: 'Relatable Micro-Story Arc', meta: 'High save rate' },
  { tag: 'List', title: '3-Tip Authority Stack', meta: 'Comment magnet' },
  { tag: 'Faceless', title: 'Text-on-Visual Loop', meta: 'No camera needed' },
  { tag: 'Soft Sell', title: 'Value → Offer Bridge', meta: 'Monetization' },
  { tag: 'Trend', title: 'Trend Remix Framework', meta: 'Stay current' },
];

const INCLUDES = [
  {
    title: '120+ Viral Video Templates',
    text: 'Proven short-form structures for Instagram Reels & TikTok — hooks, scene maps, CTAs, and why each format works.',
  },
  {
    title: 'AI Script Engine Prompts',
    text: 'Drop a prompt into ChatGPT or Claude and get a full script, caption, and hashtags customized to your niche in minutes.',
  },
  {
    title: 'Hook Formula Library',
    text: 'Scroll-stopping openers engineered for the first second — the only moment the algorithm actually watches.',
  },
  {
    title: '7-Day Posting Sprint',
    text: 'A clear day-by-day plan so you stop guessing what to post and start stacking views with consistency.',
  },
  {
    title: 'IG + TikTok Playbooks',
    text: '2026 algorithm notes that matter: retention, saves, shares, and how to compound reach on both platforms.',
  },
  {
    title: 'Monetization Starter Kit',
    text: 'Affiliate angles, digital product hooks, and brand outreach scripts so views can turn into revenue.',
  },
];

const BONUSES = [
  { title: '30 Faceless Viral Templates', value: '$47', text: 'Grow without ever showing your face.' },
  { title: '200+ Caption & Hook Swipes', value: '$27', text: 'Copy, tweak, post — no blank-page panic.' },
  { title: 'Trend Radar Checklist', value: '$19', text: 'Adapt trends before they die.' },
  { title: 'Monetization Starter Kit', value: '$37', text: 'Turn attention into offers that convert.' },
];

const AUDIENCE = [
  'Creators starting from zero who want a system, not vibes',
  'Business owners who need content without hiring an agency',
  'Faceless page owners building audiences at scale',
  'Anyone tired of “just be consistent” advice',
];

const REVIEWS = [
  {
    quote:
      'I stopped inventing ideas from scratch. The templates + AI prompts cut my content time in half — and my Reels finally started getting saved.',
    name: 'Maya R.',
    role: 'Lifestyle creator · Austin, TX',
  },
  {
    quote:
      'This isn’t another “algorithm course.” It’s a vault of formats that already work. I posted three faceless clips in a week and got my first viral hit.',
    name: 'Jordan P.',
    role: 'Faceless page · Chicago, IL',
  },
  {
    quote:
      'The AI Script Engine is the unlock. I paste a prompt, customize for my niche, and I’m filming the same day. Worth way more than $47.',
    name: 'Elena V.',
    role: 'Coach & founder · Miami, FL',
  },
];

const FAQS = [
  {
    q: 'Is this a course?',
    a: 'No. ViralClip is a plug-and-play vault of viral video models plus AI prompts that write your scripts. You execute — you don’t sit through hours of theory.',
  },
  {
    q: 'Does it work for both Instagram and TikTok?',
    a: 'Yes. Every template is built for short-form on both platforms, with playbooks covering how Reels and TikTok reward retention, saves, and shares in 2026.',
  },
  {
    q: 'Do I need to show my face?',
    a: 'Not at all. The Faceless Viral Templates bonus gives you formats that perform without being on camera.',
  },
  {
    q: 'Will this work for my niche?',
    a: 'The AI Script Engine adapts every template to your niche, voice, and offer. Same winning structure — your unique angle.',
  },
  {
    q: 'How fast do I get access?',
    a: 'Instantly after purchase. Lifetime access included, plus future template and prompt updates.',
  },
  {
    q: 'What’s the refund policy?',
    a: 'Try ViralClip risk-free for 7 days. Love it and keep crushing content — or get every dollar back. No hoops, no hard feelings.',
  },
];

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Fade({ children, className = '', delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`cf-fade ${visible ? 'cf-fade--in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`cf-faq__item ${open ? 'is-open' : ''}`}>
      <button type="button" className="cf-faq__q" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{q}</span>
        <span className="cf-faq__icon" aria-hidden="true" />
      </button>
      <div className="cf-faq__a" hidden={!open}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => {
    document.title = 'ViralClip — Viral Short-Form Templates + AI Scripts';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Go viral on Instagram Reels & TikTok with 120+ proven video templates and AI prompts that write your scripts in minutes.',
      );
    }
    trackMeta('ViewContent');
  }, []);

  return (
    <div className="cf">
      <div className="cf-noise" aria-hidden="true" />

      <header className="cf-nav">
        <div className="cf-nav__inner">
          <a href="#top" className="cf-logo">
            <LogoMark className="cf-logo__mark" />
            <Brand />
          </a>
          <Link to={CHECKOUT_URL} className="cf-nav__cta" onClick={trackInitiateCheckout}>
            Get Access — $47
          </Link>
        </div>
      </header>

      <main id="top">
        <section className="cf-hero">
          <div className="cf-hero__glow" aria-hidden="true" />
          <div className="cf-hero__grid">
            <div className="cf-hero__copy">
              <p className="cf-eyebrow">Instagram Reels + TikTok · Built for U.S. creators</p>
              <h1 className="cf-brand">
                <span className="cf-brand__row">
                  <LogoMark className="cf-brand__mark" />
                  <Brand />
                </span>
              </h1>
              <p className="cf-hero__headline">
                Go viral without guessing — ready-made video models + AI scripts.
              </p>
              <p className="cf-hero__sub">
                Steal the structure that already performs. Then let AI write a scroll-stopping script for your niche in under 5 minutes.
              </p>
              <div className="cf-hero__actions">
                <Link to={CHECKOUT_URL} className="cf-btn cf-btn--primary" onClick={trackInitiateCheckout}>
                  Get Instant Access — $47
                </Link>
                <p className="cf-hero__micro">One-time payment · Lifetime access · 7 days free or your money back</p>
              </div>
            </div>

            <div className="cf-hero__visual" aria-hidden="true">
              <div className="cf-phone">
                <div className="cf-phone__screen">
                  <div className="cf-feed">
                    <div className="cf-feed__bar">
                      <span>For You</span>
                      <span className="cf-feed__live">LIVE</span>
                    </div>
                    <div className="cf-feed__clip cf-feed__clip--a">
                      <span className="cf-feed__hook">“Stop scrolling if you…”</span>
                      <span className="cf-feed__stat">2.4M</span>
                    </div>
                    <div className="cf-feed__clip cf-feed__clip--b">
                      <span className="cf-feed__hook">POV: you finally post daily</span>
                      <span className="cf-feed__stat">891K</span>
                    </div>
                    <div className="cf-feed__clip cf-feed__clip--c">
                      <span className="cf-feed__hook">3 hooks that never fail</span>
                      <span className="cf-feed__stat">1.1M</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cf-float cf-float--prompt">
                <span className="cf-float__label">AI Prompt</span>
                <p>Rewrite this template for a fitness coach targeting busy moms…</p>
              </div>
              <div className="cf-float cf-float--script">
                <span className="cf-float__label">Script ready</span>
                <p>Hook → Beat → Proof → CTA · 18s</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cf-section cf-problem">
          <div className="cf-wrap">
            <Fade>
              <p className="cf-kicker">The real problem</p>
              <h2 className="cf-h2">You’re posting. The algorithm isn’t rewarding you.</h2>
              <p className="cf-lead">
                Not because you’re bad — because you’re guessing. Most creators waste weeks inventing ideas, rewriting hooks, and chasing dead trends. The feed doesn’t reward effort. It rewards patterns.
              </p>
            </Fade>
          </div>
        </section>

        <section className="cf-section cf-solution">
          <div className="cf-wrap">
            <Fade>
              <p className="cf-kicker">The unlock</p>
              <h2 className="cf-h2">Plug into formats that already go viral.</h2>
              <p className="cf-lead">
                ViralClip gives you the winning patterns — and the AI prompts to customize them for your brand, niche, and voice. You don’t “learn how to go viral.” You ship what already works.
              </p>
            </Fade>

            <div className="cf-steps">
              {[
                {
                  n: '01',
                  title: 'Pick a viral model',
                  text: 'Choose from 120+ templates built from high-performing Reels & TikTok formats.',
                },
                {
                  n: '02',
                  title: 'Run the AI prompt',
                  text: 'Paste into ChatGPT or Claude. Get a full script, hook, caption, and CTA for your niche.',
                },
                {
                  n: '03',
                  title: 'Post & compound',
                  text: 'Follow the 7-day sprint. Stack views on Instagram and TikTok without the burnout.',
                },
              ].map((step, i) => (
                <Fade key={step.n} delay={i * 90} className="cf-step">
                  <span className="cf-step__n">{step.n}</span>
                  <h3 className="cf-step__title">{step.title}</h3>
                  <p className="cf-step__text">{step.text}</p>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section className="cf-section cf-vault">
          <div className="cf-wrap">
            <Fade>
              <p className="cf-kicker">Inside the vault</p>
              <h2 className="cf-h2">Templates built to stop the scroll.</h2>
              <p className="cf-lead">
                Each model includes the hook formula, scene map, caption style, and the reason it performs — so you’re never inventing from zero.
              </p>
            </Fade>

            <div className="cf-templates">
              {TEMPLATES.map((t, i) => (
                <Fade key={t.title} delay={i * 60} className="cf-template">
                  <span className="cf-template__tag">{t.tag}</span>
                  <h3 className="cf-template__title">{t.title}</h3>
                  <p className="cf-template__meta">{t.meta}</p>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section className="cf-section cf-includes">
          <div className="cf-wrap">
            <Fade>
              <p className="cf-kicker">Everything you get</p>
              <h2 className="cf-h2">The full ViralClip system.</h2>
            </Fade>
            <div className="cf-includes__grid">
              {INCLUDES.map((item, i) => (
                <Fade key={item.title} delay={i * 50} className="cf-include">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section className="cf-section cf-bonuses">
          <div className="cf-wrap">
            <Fade>
              <p className="cf-kicker">Bonuses included</p>
              <h2 className="cf-h2">Stacked so you can move faster.</h2>
            </Fade>
            <div className="cf-bonuses__list">
              {BONUSES.map((b, i) => (
                <Fade key={b.title} delay={i * 70} className="cf-bonus">
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                  <span className="cf-bonus__value">{b.value} value</span>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section className="cf-section cf-audience">
          <div className="cf-wrap cf-wrap--narrow">
            <Fade>
              <p className="cf-kicker">Who it’s for</p>
              <h2 className="cf-h2">Built for people who want results, not homework.</h2>
              <ul className="cf-audience__list">
                {AUDIENCE.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Fade>
          </div>
        </section>

        <section className="cf-section cf-reviews">
          <div className="cf-wrap">
            <Fade>
              <p className="cf-kicker">Creator feedback</p>
              <h2 className="cf-h2">What happens when you stop guessing.</h2>
              <p className="cf-disclaimer">
                Results vary. Outcomes depend on effort, consistency, niche, and market conditions.
              </p>
            </Fade>
            <div className="cf-reviews__grid">
              {REVIEWS.map((r, i) => (
                <Fade key={r.name} delay={i * 80} className="cf-review">
                  <p className="cf-review__quote">“{r.quote}”</p>
                  <p className="cf-review__name">{r.name}</p>
                  <p className="cf-review__role">{r.role}</p>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section className="cf-section cf-pricing" id="checkout">
          <div className="cf-wrap cf-wrap--narrow">
            <Fade>
              <div className="cf-price">
                <p className="cf-kicker">Special offer</p>
                <h2 className="cf-h2">Get ViralClip today.</h2>
                <p className="cf-price__anchor">
                  <span className="cf-price__was">$147</span>
                  <span className="cf-price__now">$47</span>
                </p>
                <p className="cf-price__note">One-time payment · Instant access · Lifetime updates</p>
                <ul className="cf-price__list">
                  <li>120+ Viral Video Templates (IG + TikTok)</li>
                  <li>AI Script Engine Prompt Library</li>
                  <li>Hook formulas + caption swipe file</li>
                  <li>7-Day Posting Sprint</li>
                  <li>Algorithm playbooks + monetization kit</li>
                  <li>All bonuses unlocked</li>
                </ul>
                <Link
                  to={CHECKOUT_URL}
                  className="cf-btn cf-btn--primary cf-btn--block"
                  onClick={trackInitiateCheckout}
                >
                  Get Instant Access — $47
                </Link>
                <p className="cf-price__secure">Secure checkout · 7 days free or your money back</p>
              </div>
            </Fade>
          </div>
        </section>

        <section className="cf-section cf-guarantee">
          <div className="cf-wrap cf-wrap--narrow">
            <Fade>
              <p className="cf-kicker">Risk-free</p>
              <h2 className="cf-h2">7 days free — or your money back.</h2>
              <p className="cf-lead">
                Open the vault. Run the AI prompts. Post with the sprint. If within 7 days you’re not convinced ViralClip was worth it, email us and we’ll refund every dollar. Keep the clarity — or get your money back. No hoops.
              </p>
            </Fade>
          </div>
        </section>

        <section className="cf-section cf-faq">
          <div className="cf-wrap cf-wrap--narrow">
            <Fade>
              <p className="cf-kicker">FAQ</p>
              <h2 className="cf-h2">Questions, answered.</h2>
            </Fade>
            <div className="cf-faq__list">
              {FAQS.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </section>

        <section className="cf-section cf-final">
          <div className="cf-wrap cf-wrap--narrow">
            <Fade>
              <h2 className="cf-h2">Stop guessing. Start posting what already works.</h2>
              <p className="cf-lead">
                Instant access to the viral template vault + AI Script Engine — built for Instagram Reels and TikTok.
              </p>
              <Link to={CHECKOUT_URL} className="cf-btn cf-btn--primary" onClick={trackInitiateCheckout}>
                Get ViralClip — $47
              </Link>
            </Fade>
          </div>
        </section>
      </main>

      <footer className="cf-footer">
        <div className="cf-wrap">
          <p className="cf-footer__brand">
            <LogoMark className="cf-footer__mark" />
            <Brand />
          </p>
          <p className="cf-footer__legal">
            For educational and informational purposes only. No specific results or income are guaranteed. Individual outcomes vary based on effort, consistency, niche selection, and market conditions.
          </p>
          <p className="cf-footer__copy">© {new Date().getFullYear()} ViralClip. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
