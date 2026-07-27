import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brand, LogoMark } from '../components/Logo';
import { useClipboard } from '../hooks/useClipboard';
import { useLocalSet } from '../hooks/useLocalSet';
import {
  BONUSES,
  HOOK_LIBRARY,
  MASTER_PROMPTS,
  NAV_SECTIONS,
  PLAYBOOKS,
  SPRINT,
  START_STEPS,
  TEMPLATE_CATEGORIES,
  TEMPLATES,
} from '../data/vault';
import './access.css';

function CopyButton({ id, text, copiedId, onCopy, label = 'Copy' }) {
  const active = copiedId === id;
  return (
    <button
      type="button"
      className={`vc-btn vc-btn--sm ${active ? 'is-copied' : 'vc-btn--ghost'}`}
      onClick={() => onCopy(id, text)}
    >
      {active ? 'Copied' : label}
    </button>
  );
}

function StartPanel() {
  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">Member vault</p>
        <h2 className="vc-h2">Start here — then ship today.</h2>
        <p>Don’t binge the whole library. Pick one path, generate a script, and post.</p>
      </div>

      <div className="vc-start-grid">
        {START_STEPS.map((step) => (
          <article key={step.n} className="vc-start-card">
            <div className="vc-start-card__n">{step.n}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>

      <div className="vc-callout">
        <h3>Recommended order</h3>
        <p>
          Templates → copy the AI prompt → Hook Library for a stronger open → Day 1 of the Sprint. Playbooks and bonuses are there when you need depth — not before your first post.
        </p>
      </div>
    </section>
  );
}

function TemplatesPanel({ copiedId, onCopy }) {
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(TEMPLATES[0]?.id ?? null);
  const viewed = useLocalSet('viralclip-templates-viewed');

  const filtered = useMemo(
    () => (category === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === category)),
    [category],
  );

  const toggleOpen = (id) => {
    setOpenId((current) => (current === id ? null : id));
    viewed.add(id);
  };

  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">Viral models</p>
        <h2 className="vc-h2">Templates built to stop the scroll.</h2>
        <p>Open a model, copy the AI prompt, and customize it for your niche in minutes.</p>
        <div className="vc-progress">
          {viewed.size} / {TEMPLATES.length} templates explored
        </div>
      </div>

      <div className="vc-filters">
        {TEMPLATE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`vc-chip ${category === cat ? 'is-active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="vc-template-list">
        {filtered.map((template) => {
          const open = openId === template.id;
          return (
            <article key={template.id} className={`vc-template ${open ? 'is-open' : ''}`}>
              <button type="button" className="vc-template__head" onClick={() => toggleOpen(template.id)}>
                <div>
                  <span className="vc-template__tag">{template.category}</span>
                  <div className="vc-template__title">{template.title}</div>
                  <div className="vc-template__meta">
                    {template.duration} · {template.platforms}
                    {viewed.has(template.id) ? ' · Viewed' : ''}
                  </div>
                </div>
                <span className="vc-template__chev" aria-hidden="true" />
              </button>

              {open && (
                <div className="vc-template__body">
                  <div className="vc-template__grid">
                    <div className="vc-field">
                      <h4>Hook formula</h4>
                      <p>{template.hook}</p>
                    </div>
                    <div className="vc-field">
                      <h4>CTA</h4>
                      <p>{template.cta}</p>
                    </div>
                    <div className="vc-field">
                      <h4>Scene map</h4>
                      <ul>
                        {template.scenes.map((scene) => (
                          <li key={scene}>{scene}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="vc-field">
                      <h4>Why it works</h4>
                      <p>{template.why}</p>
                    </div>
                  </div>

                  <div className="vc-prompt-box">
                    <div className="vc-prompt-box__bar">
                      <span>AI Script Prompt</span>
                      <CopyButton
                        id={`tpl-${template.id}`}
                        text={template.prompt}
                        copiedId={copiedId}
                        onCopy={onCopy}
                        label="Copy AI prompt"
                      />
                    </div>
                    <pre>{template.prompt}</pre>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function PromptsPanel({ copiedId, onCopy }) {
  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">AI Script Engine</p>
        <h2 className="vc-h2">Master prompts — paste and go.</h2>
        <p>Use these in ChatGPT or Claude. Fill the brackets. Ship faster.</p>
      </div>

      <div className="vc-cards">
        {MASTER_PROMPTS.map((item) => (
          <article key={item.id} className="vc-card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="vc-prompt-box">
              <div className="vc-prompt-box__bar">
                <span>Prompt</span>
                <CopyButton id={item.id} text={item.prompt} copiedId={copiedId} onCopy={onCopy} />
              </div>
              <pre>{item.prompt}</pre>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HooksPanel({ copiedId, onCopy }) {
  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">Swipe file</p>
        <h2 className="vc-h2">Hook library.</h2>
        <p>Copy a line, drop it into the Hook Rewriter prompt, or use it raw.</p>
      </div>

      {HOOK_LIBRARY.map((group) => (
        <div key={group.group} className="vc-hook-group">
          <h3>{group.group}</h3>
          {group.hooks.map((hook) => (
            <div key={hook} className="vc-hook-row">
              <p>{hook}</p>
              <CopyButton id={hook} text={hook} copiedId={copiedId} onCopy={onCopy} />
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

function SprintPanel() {
  const done = useLocalSet('viralclip-sprint-done');

  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">Execution plan</p>
        <h2 className="vc-h2">7-Day Posting Sprint.</h2>
        <p>One clear post per day. Check them off as you ship.</p>
        <div className="vc-progress">
          {done.size} / {SPRINT.length} days completed
        </div>
      </div>

      <div className="vc-sprint-list">
        {SPRINT.map((day) => {
          const on = done.has(String(day.day));
          return (
            <article key={day.day} className={`vc-sprint ${on ? 'is-done' : ''}`}>
              <div className="vc-sprint__day">Day {day.day}</div>
              <div>
                <h3>{day.title}</h3>
                <p>
                  <strong>Focus:</strong> {day.focus}
                </p>
                <p>
                  <strong>Post:</strong> {day.post}
                </p>
                <p>
                  <strong>Goal:</strong> {day.goal}
                </p>
              </div>
              <button
                type="button"
                className={`vc-check ${on ? 'is-on' : ''}`}
                aria-label={`Mark day ${day.day} complete`}
                aria-pressed={on}
                onClick={() => done.toggle(String(day.day))}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function PlaybooksPanel() {
  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">Platform notes</p>
        <h2 className="vc-h2">IG + TikTok playbooks.</h2>
        <p>Actionable rules — not theory dumps.</p>
      </div>

      <div className="vc-playbooks">
        {PLAYBOOKS.map((book) => (
          <article key={book.id} className="vc-playbook">
            <h3>{book.title}</h3>
            <ol>
              {book.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}

function BonusesPanel({ copiedId, onCopy }) {
  return (
    <section className="vc-panel">
      <div className="vc-panel__head">
        <p className="vc-kicker">Included extras</p>
        <h2 className="vc-h2">Bonuses unlocked.</h2>
        <p>Faceless angles, caption swipes, trend checks, and monetization lines.</p>
      </div>

      {BONUSES.map((bonus) => {
        const blob = bonus.items.map((item, i) => `${i + 1}. ${item}`).join('\n');
        return (
          <article key={bonus.id} className="vc-bonus-block">
            <div className="vc-prompt-box__bar" style={{ marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>{bonus.title}</h3>
              <CopyButton id={`bonus-${bonus.id}`} text={blob} copiedId={copiedId} onCopy={onCopy} label="Copy all" />
            </div>
            <ul>
              {bonus.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}

export default function AccessPage() {
  const [section, setSection] = useState('start');
  const { copiedId, copy } = useClipboard();

  return (
    <div className="vc">
      <header className="vc-top">
        <div className="vc-top__inner">
          <Link to="/access" className="vc-top__brand">
            <LogoMark className="vc-top__mark" />
            <Brand />
          </Link>
          <div className="vc-top__actions">
            <span className="vc-top__meta">Member access · Lifetime</span>
            <Link to="/thanks" className="vc-link">
              Welcome
            </Link>
          </div>
        </div>
      </header>

      <div className="vc-access__body">
        <nav className="vc-side" aria-label="Vault sections">
          {NAV_SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`vc-side__btn ${section === item.id ? 'is-active' : ''}`}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="vc-main">
          <div className="vc-mobile-nav" aria-label="Vault sections">
            {NAV_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`vc-mobile-nav__btn ${section === item.id ? 'is-active' : ''}`}
                onClick={() => setSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {section === 'start' && <StartPanel />}
          {section === 'templates' && <TemplatesPanel copiedId={copiedId} onCopy={copy} />}
          {section === 'prompts' && <PromptsPanel copiedId={copiedId} onCopy={copy} />}
          {section === 'hooks' && <HooksPanel copiedId={copiedId} onCopy={copy} />}
          {section === 'sprint' && <SprintPanel />}
          {section === 'playbooks' && <PlaybooksPanel />}
          {section === 'bonuses' && <BonusesPanel copiedId={copiedId} onCopy={copy} />}
        </div>
      </div>
    </div>
  );
}
