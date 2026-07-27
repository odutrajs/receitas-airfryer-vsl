function buildPrompt(template) {
  return `You are an elite short-form video scriptwriter for Instagram Reels and TikTok.

Use this viral template exactly:

TEMPLATE: ${template.title}
CATEGORY: ${template.category}
DURATION: ${template.duration}
HOOK FORMULA: ${template.hook}
SCENE MAP:
${template.scenes.map((s, i) => `${i + 1}. ${s}`).join('\n')}
CTA STYLE: ${template.cta}
WHY IT WORKS: ${template.why}

My niche: [DESCRIBE YOUR NICHE]
My offer / goal: [WHAT YOU WANT VIEWERS TO DO]
My voice: [casual / bold / educational / witty]
Audience: [WHO YOU SPEAK TO]

Write:
1) A 1-second spoken/text hook
2) A full script timed to the scene map (${template.duration})
3) On-screen text lines for each beat
4) A caption under 150 characters
5) 5 hashtags (mix of broad + niche)
6) A comment CTA to boost engagement

Keep it native to 2026 Reels/TikTok — no cringe corporate tone.`;
}

const templateDefs = [
  {
    id: 'hook-pattern-interrupt',
    category: 'Hook',
    title: '1-Second Pattern Interrupt',
    duration: '12–18s',
    platforms: 'Reels · TikTok',
    hook: 'Say the opposite of what people expect in the first line.',
    scenes: [
      '0–1s: Bold interrupt on screen + face or text punch',
      '1–6s: Name the painful mistake everyone makes',
      '6–12s: Flip with the correct move',
      '12–18s: Soft CTA (“save this before you post again”)',
    ],
    cta: 'Save + follow for daily hooks',
    why: 'The algorithm watches the first second hardest. Interrupts spike hold rate.',
  },
  {
    id: 'hook-stop-scroll',
    category: 'Hook',
    title: 'Stop-Scroll Confession',
    duration: '15–25s',
    platforms: 'Reels · TikTok',
    hook: '“I almost deleted my account until I tried this…”',
    scenes: [
      '0–2s: Confession hook',
      '2–8s: What was broken',
      '8–18s: The one change that fixed it',
      '18–25s: Proof beat + CTA',
    ],
    cta: 'Comment “FIX” and I’ll DM the framework',
    why: 'Vulnerability + specificity = trust and comments.',
  },
  {
    id: 'hook-myth',
    category: 'Hook',
    title: 'Myth Bust Opener',
    duration: '20–30s',
    platforms: 'Reels · TikTok',
    hook: '“Stop doing X. It’s killing your reach.”',
    scenes: [
      '0–2s: Myth stated as a command',
      '2–10s: Why people believe it',
      '10–22s: What actually works instead',
      '22–30s: Mini example + CTA',
    ],
    cta: 'Follow for more myth-busts',
    why: 'Controversy with clarity drives shares and profile visits.',
  },
  {
    id: 'pov-relatable',
    category: 'POV',
    title: 'Relatable Micro-Story Arc',
    duration: '18–28s',
    platforms: 'Reels · TikTok',
    hook: 'POV: you’re posting every day and still stuck at 200 views',
    scenes: [
      '0–3s: POV setup',
      '3–12s: Relatable spiral (3 beats)',
      '12–22s: Turning point insight',
      '22–28s: Hopeful CTA',
    ],
    cta: 'Duet this with your before stats',
    why: 'Identity matching makes people watch to the end.',
  },
  {
    id: 'pov-day-in-life',
    category: 'POV',
    title: 'Day-in-the-Life Soft Flex',
    duration: '20–35s',
    platforms: 'Reels · TikTok',
    hook: 'POV: building [result] from your phone in 2026',
    scenes: [
      '0–3s: Aesthetic open + POV line',
      '3–15s: 3 quick process clips',
      '15–28s: Result flash',
      '28–35s: “Here’s the system” CTA',
    ],
    cta: 'Link in bio / comment SYSTEM',
    why: 'Lifestyle + process sells the dream without hard pitching.',
  },
  {
    id: 'pov-argument',
    category: 'POV',
    title: 'Silent Argument POV',
    duration: '12–20s',
    platforms: 'Reels · TikTok',
    hook: 'Text on screen arguing with a dumb trend — no talking required',
    scenes: [
      '0–2s: Hot take text',
      '2–10s: Rapid rebuttal lines synced to beat',
      '10–16s: Punchline',
      '16–20s: CTA sticker/text',
    ],
    cta: 'Share with someone who still does this',
    why: 'Faceless-friendly and extremely shareable.',
  },
  {
    id: 'list-3-tips',
    category: 'List',
    title: '3-Tip Authority Stack',
    duration: '25–40s',
    platforms: 'Reels · TikTok',
    hook: '3 things I wish I knew before posting Reels',
    scenes: [
      '0–2s: Numbered promise',
      '2–12s: Tip 1 + micro example',
      '12–22s: Tip 2 + micro example',
      '22–32s: Tip 3 (strongest)',
      '32–40s: CTA to save',
    ],
    cta: 'Save for your next posting day',
    why: 'Lists create completion loops and high save rates.',
  },
  {
    id: 'list-mistakes',
    category: 'List',
    title: '5 Mistakes Fast Cut',
    duration: '20–30s',
    platforms: 'Reels · TikTok',
    hook: '5 mistakes quietly destroying your TikTok',
    scenes: [
      '0–2s: Hook with number',
      '2–25s: Mistakes 1–5 in rapid cuts',
      '25–30s: “Fix #3 first” CTA',
    ],
    cta: 'Which one are you guilty of? Comment the number',
    why: 'Speed + guilt = comments and replays.',
  },
  {
    id: 'list-ranking',
    category: 'List',
    title: 'Ranked Framework',
    duration: '30–45s',
    platforms: 'Reels · TikTok',
    hook: 'Ranking the only 4 hooks that still work in 2026',
    scenes: [
      '0–3s: Ranking promise',
      '3–35s: Rank from worst to best with examples',
      '35–45s: Challenge CTA',
    ],
    cta: 'Try #1 today and reply with results',
    why: 'Rankings feel like insider intel and get saved.',
  },
  {
    id: 'faceless-text-loop',
    category: 'Faceless',
    title: 'Text-on-Visual Loop',
    duration: '10–18s',
    platforms: 'Reels · TikTok',
    hook: 'Big text claim over satisfying B-roll',
    scenes: [
      '0–2s: Claim in huge text',
      '2–10s: Supporting lines appear on beat',
      '10–15s: Twist or tip',
      '15–18s: Follow CTA',
    ],
    cta: 'Follow for daily faceless scripts',
    why: 'Works without a face; loopable endings boost watch time.',
  },
  {
    id: 'faceless-green-screen',
    category: 'Faceless',
    title: 'Green Screen Breakdown',
    duration: '25–40s',
    platforms: 'Reels · TikTok',
    hook: 'Screen recording + voiceover teaching one tactic',
    scenes: [
      '0–3s: Promise what you’ll show',
      '3–25s: Walk through the example on screen',
      '25–35s: Summarize in 3 bullets',
      '35–40s: CTA',
    ],
    cta: 'Save this walkthrough',
    why: 'Educational faceless content earns trust and follows.',
  },
  {
    id: 'faceless-story',
    category: 'Faceless',
    title: 'Caption Story Slideshow',
    duration: '15–25s',
    platforms: 'Reels · TikTok',
    hook: 'Slide 1 is an unfinished sentence people must swipe/watch to finish',
    scenes: [
      '0–3s: Incomplete hook line',
      '3–18s: Story beats across slides/clips',
      '18–25s: Payoff + CTA',
    ],
    cta: 'Part 2 if this hits 500 saves',
    why: 'Curiosity gaps create completion and series demand.',
  },
  {
    id: 'soft-value-offer',
    category: 'Soft Sell',
    title: 'Value → Offer Bridge',
    duration: '30–45s',
    platforms: 'Reels · TikTok',
    hook: 'Teach one valuable move, then bridge to your offer naturally',
    scenes: [
      '0–3s: Promise a quick win',
      '3–25s: Deliver the full tip',
      '25–35s: “If you want the full system…”',
      '35–45s: Soft CTA to offer',
    ],
    cta: 'Comment READY / link in bio',
    why: 'Gives before asking — converts without spam energy.',
  },
  {
    id: 'soft-case-study',
    category: 'Soft Sell',
    title: 'Mini Case Study',
    duration: '25–40s',
    platforms: 'Reels · TikTok',
    hook: '“How [person/page] went from X to Y in 14 days”',
    scenes: [
      '0–4s: Result headline',
      '4–15s: Starting point',
      '15–30s: 2–3 moves they used',
      '30–40s: How viewer can copy + CTA',
    ],
    cta: 'Want the templates? Link in bio',
    why: 'Proof sells better than promises.',
  },
  {
    id: 'trend-remix',
    category: 'Trend',
    title: 'Trend Remix Framework',
    duration: '12–25s',
    platforms: 'Reels · TikTok',
    hook: 'Use the trending audio/format but swap in your niche punchline',
    scenes: [
      '0–2s: Match the trend’s first beat exactly',
      '2–12s: Niche twist reveal',
      '12–20s: Value add unique to you',
      '20–25s: CTA',
    ],
    cta: 'Remix this with your niche',
    why: 'Trend distribution + original angle = reach without looking late.',
  },
  {
    id: 'trend-duet',
    category: 'Trend',
    title: 'Duet / Stitch Reaction',
    duration: '15–30s',
    platforms: 'TikTok · Reels',
    hook: 'React to a viral clip with one sharper take',
    scenes: [
      '0–3s: Agree or disagree hard',
      '3–18s: Your correction / upgrade',
      '18–30s: Actionable closer',
    ],
    cta: 'Stitch me with your version',
    why: 'Hijacks existing attention and invites collabs.',
  },
  {
    id: 'trend-sound-first',
    category: 'Trend',
    title: 'Sound-First Hook',
    duration: '10–20s',
    platforms: 'Reels · TikTok',
    hook: 'Start on the loudest/most recognizable beat of a rising sound',
    scenes: [
      '0–1s: Hit the beat with text/visual sync',
      '1–12s: Deliver tip in rhythm',
      '12–20s: Loop-friendly ending',
    ],
    cta: 'Use this sound this week',
    why: 'Sound discovery pages push well-timed clips.',
  },
];

export const TEMPLATES = templateDefs.map((t) => ({
  ...t,
  prompt: buildPrompt(t),
}));

export const TEMPLATE_CATEGORIES = ['All', 'Hook', 'POV', 'List', 'Faceless', 'Soft Sell', 'Trend'];

export const MASTER_PROMPTS = [
  {
    id: 'niche-adapter',
    title: 'Niche Adapter',
    desc: 'Rewrite any ViralClip template for your exact niche and voice.',
    prompt: `Take the following short-form video template and rewrite it for my niche.

TEMPLATE:
[PASTE TEMPLATE DETAILS]

My niche: [NICHE]
My audience: [AUDIENCE]
My product/offer: [OFFER]
Tone: [casual / bold / expert / playful]
Platforms: Instagram Reels + TikTok

Output:
- Customized hook (under 12 words)
- Full timed script
- On-screen text
- Caption + 5 hashtags
- 1 comment CTA
Do not change the underlying viral structure — only the niche packaging.`,
  },
  {
    id: 'hook-rewriter',
    title: 'Hook Rewriter',
    desc: 'Generate 10 stronger hooks from a weak first line.',
    prompt: `Rewrite this hook into 10 scroll-stopping alternatives for Reels/TikTok in 2026.

Original hook: [PASTE HOOK]
Niche: [NICHE]
Goal: [views / comments / saves / clicks]

Rules:
- Max 12 words each
- Mix styles: curiosity, confession, myth-bust, POV, command
- No clickbait that the script can’t pay off
Rank them 1–10 by predicted hold rate and explain the top 3 in one line each.`,
  },
  {
    id: 'caption-engine',
    title: 'Caption Engine',
    desc: 'Captions that earn saves and profile taps.',
    prompt: `Write 5 Instagram/TikTok captions for this video.

Script summary: [PASTE]
CTA goal: [follow / comment / link in bio / save]
Audience: [AUDIENCE]

For each caption include:
- Line 1 hook
- 1–2 value lines
- CTA
- 5 hashtags
Keep captions under 150 characters when possible (except hashtag block).`,
  },
  {
    id: 'cta-generator',
    title: 'CTA Generator',
    desc: 'Comment and conversion CTAs that don’t feel salesy.',
    prompt: `Create 12 CTAs for a short-form video.

Video topic: [TOPIC]
Offer (optional): [OFFER OR NONE]
Desired action: [comment keyword / follow / save / link click]

Give:
- 4 engagement CTAs (comments)
- 4 save/share CTAs
- 4 soft-sell CTAs
Keep each under 12 words. Native creator tone.`,
  },
  {
    id: 'series-builder',
    title: 'Series Builder',
    desc: 'Turn one winner into a 7-video content arc.',
    prompt: `I have a short-form video idea/script that performed (or I want to turn into a series).

Idea: [PASTE]
Niche: [NICHE]

Build a 7-video series:
- Episode titles
- Hook for each
- 3-bullet scene map each
- How each video leads to the next
- Where to place a soft CTA to my offer
Keep every episode under 40 seconds conceptually.`,
  },
  {
    id: 'faceless-pack',
    title: 'Faceless Pack Prompt',
    desc: 'Generate a week of no-camera scripts.',
    prompt: `Create 7 faceless Instagram Reels / TikTok scripts for my niche.

Niche: [NICHE]
Style: text-on-visual / green screen / slideshow (mix them)
Goal: grow followers without showing my face

For each day include:
- Format type
- Hook
- Scene map (timestamps)
- Voiceover or on-screen text
- Caption + CTA
Keep production simple (phone + CapCut).`,
  },
];

export const HOOK_LIBRARY = [
  {
    group: 'Curiosity',
    hooks: [
      'You’re losing views for a reason nobody talks about',
      'The 1-second rule that changed my Reels',
      'I tested 50 hooks. Only 4 still work.',
      'This posting schedule is quietly obsolete',
      'Watch what happens when you fix your first line',
      'The algorithm isn’t broken — your open is',
      'Steal this structure before it saturates',
      'I was wrong about “just be consistent”',
    ],
  },
  {
    group: 'Confession',
    hooks: [
      'I almost quit TikTok last month',
      'My first 90 days were embarrassing',
      'I wasted $2k on content advice that didn’t work',
      'I used to post and pray. Then I built a system',
      'Nobody told me this about faceless pages',
      'I deleted 40 drafts before this format clicked',
      'My engagement was fake until I changed one thing',
      'I stopped chasing trends and grew faster',
    ],
  },
  {
    group: 'POV',
    hooks: [
      'POV: you finally stop guessing what to post',
      'POV: your Reels start getting saved overnight',
      'POV: you batch a week of content in 90 minutes',
      'POV: you go faceless and still go viral',
      'POV: you post once and it compounds for days',
      'POV: your niche actually pays attention',
      'POV: you rewrite the hook and everything changes',
      'POV: soft selling without feeling salesy',
    ],
  },
  {
    group: 'Authority / List',
    hooks: [
      '3 hooks that never fail in 2026',
      '5 mistakes killing your TikTok reach',
      'Ranked: best CTAs for comments',
      'Do this before you hit post',
      'The only content calendar you need this week',
      'Stop doing these 4 things on Reels',
      'If your watch time is low, fix this first',
      'Save this before your next posting day',
    ],
  },
  {
    group: 'Soft Sell',
    hooks: [
      'I packaged my whole system so you don’t start from zero',
      'Want the templates I actually use?',
      'This is the exact prompt I paste into ChatGPT',
      'If you want the full vault, it’s linked',
      'Comment READY and I’ll show you the next step',
      'I turned this framework into a plug-and-play kit',
      'You don’t need more ideas — you need models',
      'Here’s how creators skip the guessing phase',
    ],
  },
];

export const SPRINT = [
  {
    day: 1,
    title: 'Audit + Hook Reset',
    focus: 'Pick 1 niche angle and rewrite your bio CTA.',
    post: 'Post a Myth Bust or Pattern Interrupt using a Hook template.',
    goal: 'Finish strong (watch past 3s). Don’t obsess over views yet.',
  },
  {
    day: 2,
    title: 'POV Relatability',
    focus: 'Speak to one painful identity (“stuck at 200 views”).',
    post: 'Ship a Relatable Micro-Story POV.',
    goal: 'Drive comments with a keyword CTA.',
  },
  {
    day: 3,
    title: 'Authority List',
    focus: 'Teach 3 tips. Make tip #3 the strongest.',
    post: '3-Tip Authority Stack.',
    goal: 'Prioritize saves — ask people to save for later.',
  },
  {
    day: 4,
    title: 'Faceless Day',
    focus: 'Prove you can grow without being on camera.',
    post: 'Text-on-Visual Loop or Green Screen Breakdown.',
    goal: 'Loopable ending + clear follow CTA.',
  },
  {
    day: 5,
    title: 'Trend Remix',
    focus: 'Find 1 rising sound/format and niche it.',
    post: 'Trend Remix Framework.',
    goal: 'Post while the sound is still climbing.',
  },
  {
    day: 6,
    title: 'Proof + Soft Sell',
    focus: 'Share a mini win (yours or a hypothetical case structure).',
    post: 'Mini Case Study or Value → Offer Bridge.',
    goal: 'Warm CTA to your offer or lead magnet.',
  },
  {
    day: 7,
    title: 'Series Seed',
    focus: 'Turn your best performer into episode 1 of a series.',
    post: 'Use Series Builder prompt + best template of the week.',
    goal: 'Announce “Part 2 if this hits X saves.”',
  },
];

export const PLAYBOOKS = [
  {
    id: 'instagram',
    title: 'Instagram Reels Playbook (2026)',
    points: [
      'Optimize for saves and shares more than raw likes — they signal topic relevance.',
      'Hook in the first second with text + motion; don’t waste the open on a logo.',
      'Keep most Reels 12–35s unless teaching demands longer — completion rate matters.',
      'Post when your audience is active, then engage comments in the first 30–60 minutes.',
      'Use a clean visual system (fonts/colors) so profile visits feel intentional.',
      'Series outperform one-offs: promise Part 2 only when Part 1 earns saves.',
      'Send traffic to a single clear CTA in bio — one link, one offer.',
      'Remix trends early; if the sound is already mega-saturated, skip it.',
    ],
  },
  {
    id: 'tiktok',
    title: 'TikTok Playbook (2026)',
    points: [
      'Treat every video like a cold audience — don’t assume they know you.',
      'Pattern interrupts and POV lines still win the For You page open.',
      'Native editing > overproduced ads. Jump cuts, on-screen text, clear audio.',
      'Pin a comment with a CTA or summary to guide engagement.',
      'Duet/Stitch strategically to borrow attention from adjacent niches.',
      'Post consistently for 7 days before judging a format — one video isn’t data.',
      'Faceless can scale if the text rhythm and B-roll quality are sharp.',
      'Track which hooks earn replays; double down on those structures next week.',
    ],
  },
];

export const BONUSES = [
  {
    id: 'faceless',
    title: '30 Faceless Angles (starter pack)',
    items: [
      'Text myth-bust over stock B-roll',
      'Green screen “I analyzed this viral clip”',
      'Slideshow unfinished-sentence story',
      'Screen recording tip walkthrough',
      'Quote card with voiceover',
      'Before/after metrics graphic',
      'Checklist reveal (1 item per beat)',
      'Hot take vs common advice split screen',
      'ASMR desk setup + tip overlays',
      'Caption-only story with beat sync',
      '“Things I wish I knew” rapid list',
      'Template demo: show CapCut timeline',
      'Comment reply compilation style',
      'Silent text argument to a trend',
      'Niche news reaction with screenshots',
    ],
  },
  {
    id: 'captions',
    title: 'Caption & Hook Swipes',
    items: [
      'Save this before your next posting day.',
      'Which tip hit hardest? Comment 1, 2, or 3.',
      'I packed the full system in my bio.',
      'Steal the structure — make it yours.',
      'Part 2 if this gets 500 saves.',
      'You’re not bad at content. You’re guessing.',
      'Follow for daily hooks that actually hold.',
      'Duet this with your niche version.',
      'The prompt is in the comments.',
      'If you’re starting from zero, start here.',
    ],
  },
  {
    id: 'trend-radar',
    title: 'Trend Radar Checklist',
    items: [
      'Is the sound/format still rising (not peaked)?',
      'Can I match the first 1–2 seconds exactly?',
      'Do I have a niche twist in under 5 seconds?',
      'Is the joke/tip still clear without the original context?',
      'Can I film it today with what I have?',
      'Does it fit my brand (or will it confuse new followers)?',
      'What’s my unique payoff only I can deliver?',
      'What’s the CTA after the remix?',
    ],
  },
  {
    id: 'monetization',
    title: 'Monetization Starter Scripts',
    items: [
      'Affiliate soft CTA: “I use this daily — link in bio if you want it too.”',
      'Digital product: “I turned my process into templates — comment READY.”',
      'Email lead: “Comment GUIDE and I’ll send the checklist.”',
      'Brand outreach DM: “Loved your recent campaign — I make niche short-form that drives saves. Open to a test collab?”',
      'Offer bridge line: “If you want the full vault I used, it’s in my bio.”',
      'Objection handler: “You don’t need more followers first — you need a repeatable format.”',
    ],
  },
];

export const START_STEPS = [
  {
    n: '01',
    title: 'Open Templates',
    text: 'Pick one model that matches your energy today — Hook or POV is perfect for day one.',
  },
  {
    n: '02',
    title: 'Copy the AI prompt',
    text: 'Paste into ChatGPT or Claude. Fill niche, audience, and offer. Generate your script.',
  },
  {
    n: '03',
    title: 'Post with the Sprint',
    text: 'Follow Day 1 of the 7-Day Sprint. Momentum beats perfection.',
  },
];

export const NAV_SECTIONS = [
  { id: 'start', label: 'Start here' },
  { id: 'templates', label: 'Templates' },
  { id: 'prompts', label: 'AI Prompts' },
  { id: 'hooks', label: 'Hook Library' },
  { id: 'sprint', label: '7-Day Sprint' },
  { id: 'playbooks', label: 'Playbooks' },
  { id: 'bonuses', label: 'Bonuses' },
];
