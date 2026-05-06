'use strict';
const fs = require('fs');
const path = require('path');
const {
  getPublishableSites, getDisplayName, esc, fmtSC, fmtMin, fmtPayout,
  ensureDir, buildNav, buildFooter,
} = require('../shared');

const OUT_DIR = path.join(__dirname, '..', '..', 'best');

function buildCasinoRow(site) {
  const name = getDisplayName(site.site_id);
  return `<div class="casino-card">
    <div class="casino-rank">#${site.rank ?? '—'}</div>
    <div class="casino-info">
      <a href="/reviews/${site.slug}/" class="casino-name">${esc(name)}</a>
      <div class="casino-stats">
        <span>${esc(fmtSC(site.daily_bonus_sc))}</span>
        <span>${esc(fmtMin(site.min_withdrawal_sc))} min</span>
        <span>${esc(fmtPayout(site.payout_speed_days))}</span>
      </div>
    </div>
    <a href="/reviews/${site.slug}/" class="casino-cta">Review →</a>
  </div>`;
}

const PAGE_STYLE = `<style>
.best-wrap { max-width: 860px; margin: 0 auto; padding: 120px 20px 60px; }
.page-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2rem, 5vw, 3.4rem); color: #fff; margin-bottom: 8px; }
.page-sub { color: var(--text-muted); margin-bottom: 36px; }
.casino-card { display: flex; align-items: center; gap: 16px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 16px 20px; margin-bottom: 12px; }
.casino-rank { font-family: 'Bebas Neue', sans-serif; font-size: 1.6rem; color: var(--gold); min-width: 40px; }
.casino-info { flex: 1; }
.casino-name { color: var(--text-primary); font-weight: 600; text-decoration: none; display: block; margin-bottom: 4px; }
.casino-name:hover { color: var(--neon-green); }
.casino-stats { display: flex; gap: 16px; font-size: 0.85rem; color: var(--text-muted); }
.casino-cta { color: var(--neon-green); font-weight: 700; text-decoration: none; white-space: nowrap; font-size: 0.9rem; }
.casino-cta:hover { text-decoration: underline; }
.extension-cta-banner { background: var(--gold-dim); border: 1px solid var(--gold); border-radius: 12px; padding: 16px 20px; margin: 28px 0; font-size: 0.95rem; }
.extension-cta-banner a { color: var(--gold); font-weight: 600; text-decoration: none; }
</style>`;

function buildBestPage({ slug, title, metaDesc, heading, subheading, sites }) {
  const canonicalUrl = `https://bonusbandit.win/best/${slug ? slug + '/' : ''}`;
  const structuredBreadcrumb = JSON.stringify({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://bonusbandit.win/" },
      { "@type": "ListItem", "position": 2, "name": title }
    ]
  });
  const cards = sites.map(buildCasinoRow).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} — Bonus Bandit</title>
<meta name="description" content="${esc(metaDesc)}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(metaDesc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:image" content="https://bonusbandit.win/og-image.png">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">
<script type="application/ld+json">${structuredBreadcrumb}</script>
${PAGE_STYLE}
</head>
<body>
${buildNav()}
<div class="best-wrap">
  <h1 class="page-title">${esc(heading)}</h1>
  <p class="page-sub">${esc(subheading)}</p>
  <div class="extension-cta-banner">
    🎭 Track every casino's daily bonus automatically →
    <a href="https://beatthespin.com/download" rel="noopener">Beat the Spin Extension</a>
  </div>
  ${cards}
</div>
${buildFooter()}
<script src="/js/main.js"></script>
</body>
</html>`;
}

function generate() {
  const sites = getPublishableSites();
  ensureDir(OUT_DIR);

  const pages = [
    {
      outPath: path.join(OUT_DIR, 'index.html'),
      slug: '',
      title: 'Best Sweepstakes Casinos 2026',
      metaDesc: 'The definitive ranking of sweepstakes casinos by daily SC value, minimum redemption, and payout speed.',
      heading: 'Best Sweepstakes Casinos',
      subheading: 'Ranked by daily bonus value, minimum redemption, and payout speed.',
      sites: sites.slice(0, 10),
    },
    {
      outPath: path.join(OUT_DIR, 'sweepstakes-casinos', 'index.html'),
      slug: 'sweepstakes-casinos',
      title: 'Top Sweepstakes Casinos 2026',
      metaDesc: 'Top sweepstakes casinos ranked by daily SC value, playthrough, and verified redemptions.',
      heading: 'Top Sweepstakes Casinos',
      subheading: 'Ranked by daily SC, playthrough, and payout speed. All personally tested.',
      sites,
    },
    {
      outPath: path.join(OUT_DIR, 'daily-bonus-casinos', 'index.html'),
      slug: 'daily-bonus-casinos',
      title: 'Best Daily Bonus Casinos 2026',
      metaDesc: 'Sweepstakes casinos with the highest daily login bonuses, ranked by free SC per day.',
      heading: 'Best Daily Bonus Casinos',
      subheading: 'Sorted by daily SC bonus value — more SC per day, more redemption potential.',
      sites: [...sites].sort((a, b) => (b.daily_bonus_sc || 0) - (a.daily_bonus_sc || 0)),
    },
    {
      outPath: path.join(OUT_DIR, 'new-sweepstakes-casinos-you-havent-heard-of', 'index.html'),
      slug: 'new-sweepstakes-casinos-you-havent-heard-of',
      title: "Underrated Sweepstakes Casinos You Haven't Heard Of (2026)",
      metaDesc: 'Smaller sweepstakes casinos with strong daily bonuses that most players overlook.',
      heading: "Underrated Picks You Haven't Heard Of",
      subheading: 'Smaller sites with strong bonuses that fly under the radar.',
      sites: sites.filter(s => (s.rank || 0) > 10).slice(0, 10),
    },
    {
      outPath: path.join(OUT_DIR, 'casino-index', 'index.html'),
      slug: 'casino-index',
      title: 'Full Sweepstakes Casino Index 2026',
      metaDesc: 'Every sweepstakes casino in the Bonus Bandit catalog with daily bonus, playthrough, and payout data.',
      heading: 'Full Casino Index',
      subheading: 'Every sweepstakes casino we track — sorted by rank.',
      sites,
    },
  ];

  for (const page of pages) {
    ensureDir(path.dirname(page.outPath));
    fs.writeFileSync(page.outPath, buildBestPage(page), 'utf8');
    console.log(`[generated] best/${page.slug ? page.slug + '/' : ''}`);
  }
  console.log(`[best-generator] Done — ${pages.length} pages`);
}

generate();
