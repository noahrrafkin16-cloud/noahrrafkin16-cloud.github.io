'use strict';
const fs = require('fs');
const path = require('path');
const {
  getPublishableSites, getDisplayName, esc, fmtSC, fmtPT, fmtMin, fmtPayout,
  ensureDir, buildNav, buildFooter,
} = require('../shared');

const OUT_DIR = path.join(__dirname, '..', '..', 'sites-like');

function findSimilarSites(source, all, limit = 5) {
  const sourceBonus = source.daily_bonus_sc || 0;
  return all
    .filter(s => s.site_id !== source.site_id)
    .map(s => {
      let score = 0;
      const bonus = s.daily_bonus_sc || 0;
      if (sourceBonus > 0 && bonus > 0) {
        const ratio = Math.abs(bonus - sourceBonus) / sourceBonus;
        if (ratio < 0.5) score += 3;
        else if (ratio < 1.0) score += 1;
      }
      if (s.tier === source.tier) score += 2;
      score += (100 - (s.rank || 50)) / 100;
      return { site: s, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.site);
}

function buildSitesLikePage(source, alternatives) {
  const name = getDisplayName(source.site_id);
  const slug = source.slug;
  const canonicalUrl = `https://bonusbandit.win/sites-like/${slug}/`;
  const title = `Sites Like ${esc(name)}: ${alternatives.length} Best Alternatives (2026) — Bonus Bandit`;
  const metaDesc = `Looking for alternatives to ${esc(name)}? Compare ${alternatives.slice(0, 3).map(a => getDisplayName(a.site_id)).join(', ')} and more — daily bonus, playthrough, and payout comparison.`;

  const structuredBreadcrumb = JSON.stringify({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://bonusbandit.win/" },
      { "@type": "ListItem", "position": 2, "name": `Sites Like ${name}` }
    ]
  });

  const altRows = alternatives.map(alt => {
    const altName = getDisplayName(alt.site_id);
    return `<tr>
      <td><a href="/reviews/${alt.slug}/">${esc(altName)}</a></td>
      <td>${esc(fmtSC(alt.daily_bonus_sc))}</td>
      <td>${esc(fmtMin(alt.min_withdrawal_sc))}</td>
      <td>${esc(fmtPayout(alt.payout_speed_days))}</td>
      <td>${esc(fmtPT(alt.playthrough_multiplier))}</td>
    </tr>`;
  }).join('\n');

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
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:image" content="https://bonusbandit.win/og-image.png">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">
<script type="application/ld+json">${structuredBreadcrumb}</script>
<style>
.sites-like-wrap { max-width: 860px; margin: 0 auto; padding: 120px 20px 60px; }
.page-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2rem, 5vw, 3.4rem); color: #fff; margin-bottom: 8px; }
.page-sub { color: var(--text-muted); margin-bottom: 36px; }
.source-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 32px; }
.source-card h2 { font-size: 1rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px; }
.source-card a { color: var(--neon-green); text-decoration: none; font-weight: 600; }
.comparison-table { width: 100%; border-collapse: collapse; margin-bottom: 36px; }
.comparison-table th { text-align: left; padding: 12px 14px; border-bottom: 1px solid var(--border); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); }
.comparison-table td { padding: 14px; border-bottom: 1px solid var(--border); color: var(--text-secondary); font-size: 0.95rem; }
.comparison-table td a { color: var(--neon-green); text-decoration: none; }
.comparison-table tr:hover td { background: var(--bg-card-hover); }
.extension-cta-banner { background: var(--gold-dim); border: 1px solid var(--gold); border-radius: 12px; padding: 16px 20px; margin: 28px 0; font-size: 0.95rem; }
.extension-cta-banner a { color: var(--gold); font-weight: 600; text-decoration: none; }
</style>
</head>
<body>
${buildNav()}
<div class="sites-like-wrap">
  <h1 class="page-title">Sites Like ${esc(name)}</h1>
  <p class="page-sub">Compare alternatives by daily bonus, minimum redemption, and payout speed.</p>

  <div class="source-card">
    <h2>Comparing against</h2>
    <a href="/reviews/${slug}/">→ Read the full ${esc(name)} review</a>
  </div>

  <div class="extension-cta-banner">
    🎭 Track all of these sites automatically →
    <a href="https://beatthespin.com/download" rel="noopener">Beat the Spin Extension</a>
  </div>

  <table class="comparison-table">
    <thead>
      <tr>
        <th>Casino</th>
        <th>Daily SC</th>
        <th>Min Redemption</th>
        <th>Payout Speed</th>
        <th>Playthrough</th>
      </tr>
    </thead>
    <tbody>
      ${altRows}
    </tbody>
  </table>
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
  for (const source of sites) {
    const alternatives = findSimilarSites(source, sites);
    if (!alternatives.length) continue;
    const outDir = path.join(OUT_DIR, source.slug);
    ensureDir(outDir);
    fs.writeFileSync(path.join(outDir, 'index.html'), buildSitesLikePage(source, alternatives), 'utf8');
    console.log(`[generated] sites-like/${source.slug}/`);
    count++;
  }
  console.log(`[sites-like-generator] Done — ${count} pages`);
}

generate();
