'use strict';
const fs = require('fs');
const path = require('path');
const {
  getPublishableSites, getDisplayName, esc, fmtSC, fmtPT, fmtMin, fmtPayout,
  ensureDir, todayISO, buildNav, buildFooter,
  derivePros, deriveCons, tierLabel, tierColor,
} = require('../shared');

const OUT_DIR = path.join(__dirname, '..', '..', 'reviews');

function buildReviewPage(site) {
  const name = getDisplayName(site.site_id);
  const slug = site.slug;
  const daily = fmtSC(site.daily_bonus_sc);
  const minW = fmtMin(site.min_withdrawal_sc);
  const payout = fmtPayout(site.payout_speed_days);
  const pt = fmtPT(site.playthrough_multiplier);
  const pros = derivePros(site);
  const cons = deriveCons(site);
  const tLabel = tierLabel(site.tier);
  const tColor = tierColor(site.tier);
  const updatedDate = site.last_updated || todayISO();
  const canonicalUrl = `https://bonusbandit.win/reviews/${slug}/`;
  const description = esc(site.description || `${name} is a sweepstakes casino offering daily bonuses and free-play SC rewards.`);
  const referralUrl = esc(site.referral_url || site.claim_url || '#');
  const extensionUrl = `https://beatthespin.com/download?sites=${esc(site.site_id)}`;

  const title = `${esc(name)} Review (2026): ${daily}, ${minW} Min Redemption — Bonus Bandit`;
  const metaDesc = `${esc(name)} review: ${daily}, ${minW} min redemption, ${payout} payouts. Pros, cons, and claim flow tested by Bonus Bandit.`;

  const structuredArticle = JSON.stringify({
    "@context": "https://schema.org", "@type": "Article",
    "headline": `${name} Review (2026)`,
    "description": metaDesc,
    "dateModified": updatedDate,
    "author": [{ "@type": "Person", "name": "Bonus Bandit Editorial" }],
    "publisher": {
      "@type": "Organization", "name": "Bonus Bandit",
      "url": "https://bonusbandit.win"
    }
  });

  const structuredBreadcrumb = JSON.stringify({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://bonusbandit.win/" },
      { "@type": "ListItem", "position": 2, "name": "Reviews", "item": "https://bonusbandit.win/reviews/" },
      { "@type": "ListItem", "position": 3, "name": `${name} Review` }
    ]
  });

  const prosHtml = pros.map(p => `<li><span class="pro-icon">✓</span> ${esc(p)}</li>`).join('\n');
  const consHtml = cons.map(c => `<li><span class="con-icon">✗</span> ${esc(c)}</li>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${metaDesc}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${metaDesc}">
<meta property="og:type" content="article">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:image" content="https://bonusbandit.win/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${metaDesc}">
<meta name="twitter:image" content="https://bonusbandit.win/og-image.png">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">
<script type="application/ld+json">${structuredArticle}</script>
<script type="application/ld+json">${structuredBreadcrumb}</script>
<style>
.review-wrap { max-width: 860px; margin: 0 auto; padding: 120px 20px 60px; }
.tier-badge { display: inline-block; padding: 4px 14px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; border: 1px solid currentColor; margin-bottom: 16px; }
.review-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.4rem, 6vw, 4rem); color: #fff; margin: 0 0 8px; }
.review-subtitle { color: var(--text-secondary); font-size: 1rem; margin-bottom: 32px; }
.stats-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin: 28px 0; }
.stat-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; text-align: center; }
.stat-value { font-family: 'Bebas Neue', sans-serif; font-size: 1.8rem; display: block; margin-bottom: 4px; }
.stat-label { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
.extension-cta-banner { background: var(--gold-dim); border: 1px solid var(--gold); border-radius: 12px; padding: 16px 20px; margin: 28px 0; font-size: 0.95rem; color: var(--text-primary); }
.extension-cta-banner a { color: var(--gold); font-weight: 600; text-decoration: none; }
.extension-cta-banner a:hover { text-decoration: underline; }
.pros-cons-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 28px 0; }
.pros-box, .cons-box { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
.pros-box h3 { color: var(--neon-green); margin: 0 0 12px; font-size: 0.9rem; letter-spacing: 0.06em; text-transform: uppercase; }
.cons-box h3 { color: var(--red-accent); margin: 0 0 12px; font-size: 0.9rem; letter-spacing: 0.06em; text-transform: uppercase; }
.pros-box ul, .cons-box ul { list-style: none; padding: 0; margin: 0; }
.pros-box li, .cons-box li { padding: 5px 0; font-size: 0.92rem; color: var(--text-secondary); display: flex; gap: 8px; align-items: flex-start; }
.pro-icon { color: var(--neon-green); font-weight: 700; flex-shrink: 0; }
.con-icon { color: var(--red-accent); font-weight: 700; flex-shrink: 0; }
.review-body { margin: 32px 0; }
.review-body h2 { font-family: 'Bebas Neue', sans-serif; font-size: 1.8rem; color: #fff; margin: 32px 0 12px; }
.review-body p { color: var(--text-secondary); line-height: 1.8; margin-bottom: 16px; }
.bandit-verdict { background: var(--gold-dim); border: 1px solid var(--gold); border-radius: 14px; padding: 20px 24px; margin: 28px 0; }
.bandit-verdict h3 { font-family: 'Bebas Neue', sans-serif; color: var(--gold); font-size: 1.4rem; margin: 0 0 8px; }
.bandit-verdict p { color: var(--text-secondary); margin: 0; }
.signup-cta-footer { display: block; text-align: center; margin: 36px 0; padding: 16px 28px; background: var(--neon-green); color: #000; font-weight: 700; border-radius: 12px; text-decoration: none; font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; letter-spacing: 0.04em; transition: opacity 0.2s; }
.signup-cta-footer:hover { opacity: 0.88; }
@media (max-width: 600px) { .pros-cons-grid { grid-template-columns: 1fr; } }
</style>
</head>
<body>
${buildNav()}
<div class="review-wrap">
  <span class="tier-badge" style="color:${tColor};border-color:${tColor}">${tLabel}</span>
  <h1 class="review-title">${esc(name)} Review</h1>
  <p class="review-subtitle">Daily bonus, min redemption, payout speed — everything tested.</p>

  <div class="stats-strip">
    <div class="stat-card">
      <span class="stat-value" style="color:var(--neon-green)">${esc(fmtSC(site.daily_bonus_sc))}</span>
      <span class="stat-label">Daily SC</span>
    </div>
    <div class="stat-card">
      <span class="stat-value" style="color:var(--gold)">${esc(minW)}</span>
      <span class="stat-label">Min Redemption</span>
    </div>
    <div class="stat-card">
      <span class="stat-value" style="color:var(--text-primary)">${esc(payout)}</span>
      <span class="stat-label">Payout Speed</span>
    </div>
    <div class="stat-card">
      <span class="stat-value" style="color:var(--text-secondary)">${esc(pt)}</span>
      <span class="stat-label">Playthrough</span>
    </div>
  </div>

  <div class="extension-cta-banner">
    🎭 Track ${esc(name)}'s daily bonuses for free →
    <a href="${extensionUrl}" rel="noopener">Beat the Spin Extension</a>
  </div>

  <div class="pros-cons-grid">
    <div class="pros-box">
      <h3>Pros</h3>
      <ul>${prosHtml}</ul>
    </div>
    <div class="cons-box">
      <h3>Cons</h3>
      <ul>${consHtml}</ul>
    </div>
  </div>

  <div class="review-body">
    <h2>About ${esc(name)}</h2>
    <p>${description}</p>

    <div class="bandit-verdict">
      <h3>Bandit Verdict</h3>
      <p>${esc(name)} is ${site.tier === 'recommended' ? 'one of our recommended picks' : 'a standard sweepstakes casino'} — ${esc(derivePros(site)[0].toLowerCase())}. ${cons[0] ? `Watch out for ${esc(cons[0].toLowerCase())}.` : ''}</p>
    </div>
  </div>

  ${referralUrl !== '#' ? `<a class="signup-cta-footer" href="${referralUrl}" rel="nofollow noopener noreferrer" target="_blank">Play ${esc(name)} →</a>` : ''}
</div>
${buildFooter()}
<script src="/js/main.js"></script>
</body>
</html>`;
}

function generate() {
  const sites = getPublishableSites();
  ensureDir(OUT_DIR);
  let count = 0;
  for (const site of sites) {
    const outDir = path.join(OUT_DIR, site.slug);
    ensureDir(outDir);
    const html = buildReviewPage(site);
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    console.log(`[generated] reviews/${site.slug}/`);
    count++;
  }
  console.log(`[review-generator] Done — ${count} pages`);
}

generate();
