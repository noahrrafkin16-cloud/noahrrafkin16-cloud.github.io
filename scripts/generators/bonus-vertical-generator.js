'use strict';
const fs = require('fs');
const path = require('path');
const {
  PAGES_DIR, PUBLIC_DIR, ensureDir, esc, buildNav, buildFooter,
} = require('../shared');
const { LAST_VERIFIED, verticals } = require('../data/bonus-verticals');

const SITE = 'https://bonusbandit.win';

function pageShell({ title, description, canonical, body, schema = null }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} - Bonus Bandit</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
</head>
<body>
${buildNav()}
${body}
${buildFooter()}
<script src="/js/main.js"></script>
</body>
</html>`;
}

function offerUrl(vertical, offer) {
  return `${vertical.path}${offer.id}/`;
}

function fieldList(fields) {
  return Object.entries(fields || {}).map(([key, value]) => `
    <li><strong>${esc(key.replace(/_/g, ' '))}:</strong> ${esc(value)}</li>`).join('');
}

function offerLayoutSection(vertical, offer) {
  const fields = Object.entries(offer.vertical_fields || {});
  const first = fields[0] || ['terms', 'Verify current terms at the source'];
  const second = fields[1] || ['eligibility', offer.eligibility_summary];
  const third = fields[2] || ['status', offer.monetization_status];
  if (offer.layout_variant === 'checklist') {
    return `<section class="bb-layout-panel bb-layout-checklist">
      <div>
        <p class="eyebrow">Publishing checklist</p>
        <h2>What to verify before using this offer</h2>
        <p>${esc(offer.content_angle)}</p>
      </div>
      <ul class="bb-detail-list">
        <li><strong>${esc(first[0].replace(/_/g, ' '))}:</strong> ${esc(first[1])}</li>
        <li><strong>${esc(second[0].replace(/_/g, ' '))}:</strong> ${esc(second[1])}</li>
        <li><strong>Disclosure:</strong> Keep the pending affiliate status visible until approval is confirmed.</li>
        <li><strong>Screenshot QA:</strong> ${esc(offer.screenshot_note)}</li>
      </ul>
    </section>`;
  }
  if (offer.layout_variant === 'scorecard') {
    return `<section class="bb-layout-panel bb-layout-scorecard">
      <div>
        <p class="eyebrow">Scorecard layout</p>
        <h2>${esc(offer.brand)} fit check</h2>
        <p>${esc(offer.content_angle)}</p>
      </div>
      <div class="bb-score-grid">
        <article><span>Value</span><strong>${esc(offer.value)}</strong></article>
        <article><span>Status</span><strong>${esc(offer.monetization_status)}</strong></article>
        <article><span>Keyword</span><strong>${esc(offer.target_keyword)}</strong></article>
        <article><span>Screenshot QA</span><strong>${esc(offer.screenshot_note)}</strong></article>
      </div>
    </section>`;
  }
  if (offer.layout_variant === 'brief') {
    return `<section class="bb-layout-panel bb-layout-brief">
      <aside>
        <p class="eyebrow">Brief layout</p>
        <h2>Editor note</h2>
        <p>${esc(offer.content_angle)}</p>
      </aside>
      <div>
        <h3 class="bb-subhead">Publishing brief</h3>
        <p><strong>Target keyword:</strong> ${esc(offer.target_keyword)}</p>
        <p><strong>${esc(third[0].replace(/_/g, ' '))}:</strong> ${esc(third[1])}</p>
        <p><strong>Screenshot QA:</strong> ${esc(offer.screenshot_note)}</p>
      </div>
    </section>`;
  }
  return `<section class="bb-layout-panel bb-layout-matrix">
    <div>
      <p class="eyebrow">Matrix layout</p>
      <h2>Fast comparison notes</h2>
      <p>${esc(offer.content_angle)}</p>
    </div>
    <div class="bb-matrix-grid">
      <article><span>Brand</span><strong>${esc(offer.brand)}</strong></article>
      <article><span>Value</span><strong>${esc(offer.value)}</strong></article>
      <article><span>${esc(first[0].replace(/_/g, ' '))}</span><strong>${esc(first[1])}</strong></article>
      <article><span>Screenshot QA</span><strong>${esc(offer.screenshot_note)}</strong></article>
    </div>
  </section>`;
}

function complianceBlock(vertical) {
  const packs = vertical.compliancePack.map(pack => `<span>${esc(pack)}</span>`).join('');
  return `<section class="bb-compliance-block">
    <div>
      <p class="eyebrow">Compliance pack</p>
      <h2>Read this before acting on any offer</h2>
      <p>Bonus Bandit publishes educational offer research. We may earn referral compensation after approvals land, but pre-approval pages use direct or informational links. Always verify terms at the source before opening an account, making a deposit, placing a bet, investing, or completing a task.</p>
    </div>
    <div class="bb-pack-list">${packs}</div>
  </section>`;
}

function offerCard(vertical, offer, index) {
  return `<article class="bb-offer-card">
    <div class="bb-offer-rank">#${index + 1}</div>
    <div class="bb-offer-copy">
      <p class="eyebrow">${esc(offer.brand)} - ${esc(offer.monetization_status)}</p>
      <h3><a href="${esc(offerUrl(vertical, offer))}">${esc(offer.name)}</a></h3>
      <p>${esc(offer.our_take)}</p>
      <div class="bb-offer-meta">
        <span>${esc(offer.value)}</span>
        <span>Verified ${LAST_VERIFIED}</span>
      </div>
    </div>
    <a class="bb-text-cta" href="${esc(offerUrl(vertical, offer))}">Details</a>
  </article>`;
}

function buildHub(vertical) {
  const title = `Best ${vertical.name} 2026`;
  const description = `${vertical.tagline} Last verified ${LAST_VERIFIED}.`;
  const canonical = `${SITE}${vertical.path}`;
  const otherVerticals = verticals
    .filter(v => v.id !== vertical.id)
    .map(v => `<a href="${v.path}">${esc(v.name)}</a>`)
    .join('');
  const btsWidget = vertical.id === 'sweepstakes'
    ? `<div class="bb-bts-widget">
        <p class="eyebrow">Deep sweeps resource</p>
        <h2>Use BeatTheSpin for the serious sweepstakes research</h2>
        <p>Bonus Bandit keeps this vertical as a wide overview. Operator reviews, state restrictions, and extension workflows live at BeatTheSpin.</p>
        <div class="bb-button-row">
          <a class="btn-primary" href="https://beatthespin.com/download">Open the BTS Optimizer</a>
          <a class="btn-secondary" href="https://beatthespin.com/reviews/">Read BeatTheSpin reviews</a>
        </div>
      </div>`
    : '';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    url: canonical,
    description
  };
  const body = `<main class="bb-vertical-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>${esc(vertical.voice)}</p>
      <h1>${esc(vertical.name)}</h1>
      <p class="hero-sub">${esc(vertical.tagline)}</p>
      <div class="bb-button-row">
        <a class="btn-primary" href="#offers">${esc(vertical.primaryCta)}</a>
        <a class="btn-secondary" href="/methodology/">Methodology</a>
      </div>
    </section>
    <section class="bb-summary-grid">
      <article>
        <p class="eyebrow">Strategy</p>
        <h2>How Bonus Bandit covers this vertical</h2>
        <p>${esc(vertical.summary)}</p>
      </article>
      <article>
        <p class="eyebrow">Networks to apply to</p>
        <h2>Affiliate status is tracked separately</h2>
        <p>${esc(vertical.affiliateNetworks.join(', '))}</p>
      </article>
      <article>
        <p class="eyebrow">Language guardrails</p>
        <h2>Banned claims</h2>
        <p>${esc(vertical.bannedPhrases.join(', '))}</p>
      </article>
    </section>
    ${btsWidget}
    <section class="content-section" id="offers">
      <div class="section-header">
        <div class="section-tag">// Hero offers</div>
        <h2 class="section-title">Five offers to track first</h2>
        <p class="section-desc">Pre-approval pages use direct links or informational links. Affiliate URLs can be swapped in once each offer moves to affiliate_active.</p>
      </div>
      <div class="bb-offer-list">
        ${vertical.offers.map((offer, index) => offerCard(vertical, offer, index)).join('')}
      </div>
    </section>
    <section class="bb-stacking-callout">
      <div>
        <p class="eyebrow">Stacking guide</p>
        <h2>Build the first stack for ${esc(vertical.name)}</h2>
        <p>Use the vertical stacking guide to combine this category with cashback, card rewards, or the BeatTheSpin sweeps workflow without creating compliance drift.</p>
      </div>
      <a class="btn-secondary" href="${esc(vertical.path)}stacking-guide/">Open stacking guide</a>
    </section>
    ${complianceBlock(vertical)}
    <section class="bb-cross-links">
      <p class="eyebrow">Other verticals</p>
      <div>${otherVerticals}</div>
    </section>
  </main>`;
  return pageShell({ title, description, canonical, body, schema });
}

function buildOfferPage(vertical, offer) {
  const title = `${offer.name} Review and Bonus Terms`;
  const description = `${offer.name}: eligibility, compliance notes, tracking status, and current Bonus Bandit take. Last verified ${LAST_VERIFIED}.`;
  const canonical = `${SITE}${offerUrl(vertical, offer)}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    datePublished: LAST_VERIFIED,
    dateModified: LAST_VERIFIED,
    author: { '@type': 'Organization', name: 'Bonus Bandit' },
    publisher: { '@type': 'Organization', name: 'Bonus Bandit' },
    mainEntityOfPage: canonical
  };
  const body = `<main class="bb-offer-page offer-layout-${esc(offer.layout_variant)}">
    <section class="bb-vertical-hero bb-offer-hero">
      <p class="hero-badge"><span class="dot"></span>${esc(vertical.name)}</p>
      <h1>${esc(offer.name)}</h1>
      <p class="hero-sub">${esc(offer.eligibility_summary)}</p>
      <div class="bb-button-row">
        <a class="btn-primary" href="${esc(offer.direct_url)}" rel="nofollow noopener">Verify current terms</a>
        <a class="btn-secondary" href="${esc(vertical.path)}">Back to ${esc(vertical.name)}</a>
      </div>
    </section>
    <section class="bb-summary-grid">
      <article>
        <p class="eyebrow">Tracked value</p>
        <h2>${esc(offer.value)}</h2>
        <p>Value is a planning shorthand, not a promise. Confirm the current public terms before acting.</p>
      </article>
      <article>
        <p class="eyebrow">Monetization status</p>
        <h2>${esc(offer.monetization_status)}</h2>
        <p>Affiliate URLs are only used after this offer is explicitly marked affiliate_active in the registry.</p>
      </article>
      <article>
        <p class="eyebrow">Last verified</p>
        <h2>${LAST_VERIFIED}</h2>
        <p>Offer terms can change quickly. This page is queued for recurring verification.</p>
      </article>
    </section>
    <section class="content-section">
      <div class="section-header">
        <div class="section-tag">// Bonus Bandit take</div>
        <h2 class="section-title">Where this offer fits</h2>
      </div>
      <p>${esc(offer.our_take)}</p>
      <h3 class="bb-subhead">Eligibility snapshot</h3>
      <p>${esc(offer.eligibility_summary)}</p>
      <h3 class="bb-subhead">Terms to verify</h3>
      <ul class="bb-detail-list">${fieldList(offer.vertical_fields)}</ul>
    </section>
    ${offerLayoutSection(vertical, offer)}
    ${complianceBlock(vertical)}
  </main>`;
  return pageShell({ title, description, canonical, body, schema });
}

function buildStackingGuide(vertical) {
  const title = `${vertical.name} Stacking Guide`;
  const description = `How to stack ${vertical.name.toLowerCase()} with other Bonus Bandit verticals while preserving compliance guardrails.`;
  const canonical = `${SITE}${vertical.path}stacking-guide/`;
  const body = `<main class="bb-offer-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>Stacking playbook</p>
      <h1>${esc(vertical.name)} Stacking Guide</h1>
      <p class="hero-sub">${esc(description)}</p>
    </section>
    <section class="content-section">
      <div class="section-header">
        <div class="section-tag">// Stack order</div>
        <h2 class="section-title">The safe sequence</h2>
      </div>
      <ol class="bb-detail-list">
        <li><strong>Verify the offer first.</strong> Check the operator, issuer, or platform page before relying on any value estimate.</li>
        <li><strong>Check the compliance pack.</strong> ${esc(vertical.compliancePack.join(', '))} must be present before any monetized CTA ships.</li>
        <li><strong>Pair with a second vertical only when the rules allow it.</strong> Cashback, card rewards, bank bonuses, and sweeps workflows often have separate restrictions.</li>
        <li><strong>Record the last verified date.</strong> Any fact-bearing offer older than 90 days should go back into review.</li>
      </ol>
    </section>
    <section class="bb-stacking-callout">
      <div>
        <p class="eyebrow">Cross-property anchor</p>
        <h2>Stack with sweeps only through BeatTheSpin</h2>
        <p>When this vertical touches sweepstakes casinos, route users to BeatTheSpin for operator-level reviews, state restrictions, and extension workflows.</p>
      </div>
      <a class="btn-secondary" href="https://beatthespin.com/guides/stack-sweepstakes-with-bonus-arbitrage/">Open BTS sweeps stack</a>
    </section>
    ${complianceBlock(vertical)}
  </main>`;
  return pageShell({ title, description, canonical, body });
}

function buildIndexPage() {
  const cards = verticals.map(v => `<article class="bb-vertical-card">
    <p class="eyebrow">${esc(v.voice)}</p>
    <h3><a href="${v.path}">${esc(v.name)}</a></h3>
    <p>${esc(v.tagline)}</p>
    <a class="bb-text-cta" href="${v.path}">Open vertical</a>
  </article>`).join('');
  const body = `<main class="bb-vertical-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>8-vertical bonus-arbitrage authority</p>
      <h1>Bonus Bandit Vertical Command Center</h1>
      <p class="hero-sub">Banks, cards, sportsbooks, sweeps, offerwalls, crypto, brokerage, and cashback in one compliance-first content system.</p>
    </section>
    <section class="bb-card-grid">${cards}</section>
  </main>`;
  return pageShell({
    title: 'Bonus Bandit Bonus Arbitrage Verticals',
    description: 'Browse the Bonus Bandit vertical system across bank bonuses, cards, sportsbooks, sweeps, offerwalls, crypto, brokerage, and cashback.',
    canonical: `${SITE}/verticals/`,
    body
  });
}

function buildLeaderboardPage() {
  const rows = verticals.flatMap(v => v.offers.slice(0, 2).map(offer => ({ vertical: v, offer })))
    .map(({ vertical, offer }, index) => `<article class="bb-offer-card">
      <div class="bb-offer-rank">#${index + 1}</div>
      <div class="bb-offer-copy">
        <p class="eyebrow">${esc(vertical.name)}</p>
        <h3><a href="${esc(offerUrl(vertical, offer))}">${esc(offer.name)}</a></h3>
        <p>${esc(offer.our_take)}</p>
      </div>
      <span class="bb-text-cta">${esc(offer.value)}</span>
    </article>`).join('');
  const body = `<main class="bb-vertical-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>Community signal placeholder</p>
      <h1>Bonus Leaderboard</h1>
      <p class="hero-sub">A cross-vertical shortlist until live community voting and analytics are wired in.</p>
    </section>
    <section class="bb-offer-list">${rows}</section>
  </main>`;
  return pageShell({
    title: 'Bonus Leaderboard',
    description: 'Cross-vertical Bonus Bandit leaderboard for top tracked promotional offers.',
    canonical: `${SITE}/leaderboard/`,
    body
  });
}

function buildCommunityPage() {
  const body = `<main class="bb-offer-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>Discord and Reddit ops</p>
      <h1>Bonus Bandit Community</h1>
      <p class="hero-sub">Channel routing, posting rules, and moderation guardrails for the 8-vertical plan.</p>
    </section>
    <section class="content-section">
      <h2 class="section-title">Channel rules</h2>
      <ul class="bb-detail-list">
        <li>Reddit posts are drafted by vertical and hand-posted only. No autoposting.</li>
        <li>Discord routes by vertical: banks, cards, sportsbooks, sweeps, offerwalls, crypto, brokerage, and cashback.</li>
        <li>TikTok remains educational only with no issuer, operator, exchange, signup, play, or earn calls to action.</li>
        <li>Sportsbook and sweeps channels keep responsible-gaming resources pinned.</li>
      </ul>
    </section>
  </main>`;
  return pageShell({
    title: 'Bonus Bandit Community',
    description: 'Community and social distribution rules for Bonus Bandit.',
    canonical: `${SITE}/community/`,
    body
  });
}

function buildMethodologyPage() {
  const body = `<main class="bb-offer-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>Editorial standards</p>
      <h1>Methodology and Editorial Standards</h1>
      <p class="hero-sub">How Bonus Bandit evaluates offers before affiliate approvals, monetized links, and traffic scale.</p>
    </section>
    <section class="content-section">
      <h2 class="section-title">Review method</h2>
      <ul class="bb-detail-list">
        <li>Every fact-bearing page shows a last verified date.</li>
        <li>Every offer has a monetization_status: unaffiliated, pending, or affiliate_active.</li>
        <li>Pre-approval pages use direct links or informational routing, not hidden affiliate links.</li>
        <li>Vertical compliance packs determine the required disclosure modules.</li>
        <li>Thin programmatic pages require human QA before launch batches are promoted.</li>
      </ul>
    </section>
  </main>`;
  return pageShell({
    title: 'Methodology and Editorial Standards',
    description: 'Bonus Bandit methodology, affiliate status rules, and editorial standards.',
    canonical: `${SITE}/methodology/`,
    body
  });
}

function buildFtcPage() {
  const body = `<main class="bb-offer-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>FTC disclosure</p>
      <h1>Affiliate Disclosure</h1>
      <p class="hero-sub">Bonus Bandit may receive compensation when affiliate_active links are used. Compensation does not control editorial conclusions.</p>
    </section>
    <section class="content-section">
      <p>Some links on Bonus Bandit may become affiliate links after network approval. Pages marked pending or unaffiliated are not treated as active affiliate placements. We identify material connections, keep educational context on the page, and require offer terms to be verified at the original source.</p>
    </section>
  </main>`;
  return pageShell({
    title: 'Affiliate Disclosure',
    description: 'Bonus Bandit FTC affiliate disclosure and monetization status policy.',
    canonical: `${SITE}/affiliate-disclosure/`,
    body
  });
}

function buildBonusStackingCalculator() {
  const body = `<main class="bb-offer-page">
    <section class="bb-vertical-hero">
      <p class="hero-badge"><span class="dot"></span>Tool placeholder</p>
      <h1>Bonus Stacking Calculator</h1>
      <p class="hero-sub">Estimate gross bonus value, required spend or deposits, fees, and expected time cost across verticals.</p>
    </section>
    <section class="bb-calculator" aria-label="Bonus stacking calculator">
      <label>Bonus value <input id="bonus-value" type="number" value="300" min="0" step="1"></label>
      <label>Fees or expected cost <input id="bonus-cost" type="number" value="25" min="0" step="1"></label>
      <label>Hours required <input id="bonus-hours" type="number" value="2" min="0" step="0.25"></label>
      <output id="bonus-output">$275 net, $137.50/hour</output>
    </section>
    <script>
      const value = document.getElementById('bonus-value');
      const cost = document.getElementById('bonus-cost');
      const hours = document.getElementById('bonus-hours');
      const output = document.getElementById('bonus-output');
      function recalc() {
        const net = Number(value.value || 0) - Number(cost.value || 0);
        const hourly = Number(hours.value || 0) > 0 ? net / Number(hours.value || 0) : 0;
        output.textContent = '$' + net.toFixed(0) + ' net, $' + hourly.toFixed(2) + '/hour';
      }
      [value, cost, hours].forEach(input => input.addEventListener('input', recalc));
    </script>
  </main>`;
  return pageShell({
    title: 'Bonus Stacking Calculator',
    description: 'Estimate net promotional value across Bonus Bandit verticals.',
    canonical: `${SITE}/tools/bonus-stacking-calculator/`,
    body
  });
}

function writePage(route, html) {
  const outDir = path.join(PAGES_DIR, route);
  ensureDir(outDir);
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`[generated] ${route}/`);
}

function writeSitemap() {
  const routes = [
    '/',
    '/verticals/',
    '/leaderboard/',
    '/community/',
    '/methodology/',
    '/affiliate-disclosure/',
    '/tools/bonus-stacking-calculator/',
    ...verticals.flatMap(v => [v.path, `${v.path}stacking-guide/`, ...v.offers.map(o => offerUrl(v, o))])
  ];
  const urls = Array.from(new Set(routes)).map(route => `  <url><loc>${SITE}${route}</loc><lastmod>${LAST_VERIFIED}</lastmod></url>`).join('\n');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
}

function generate() {
  writePage('verticals', buildIndexPage());
  writePage('leaderboard', buildLeaderboardPage());
  writePage('community', buildCommunityPage());
  writePage('methodology', buildMethodologyPage());
  writePage('affiliate-disclosure', buildFtcPage());
  writePage(path.join('tools', 'bonus-stacking-calculator'), buildBonusStackingCalculator());

  for (const vertical of verticals) {
    writePage(vertical.id, buildHub(vertical));
    writePage(path.join(vertical.id, 'stacking-guide'), buildStackingGuide(vertical));
    for (const offer of vertical.offers) {
      writePage(path.join(vertical.id, offer.id), buildOfferPage(vertical, offer));
    }
  }
  writeSitemap();
  console.log(`[bonus-vertical-generator] Done - ${verticals.length} hubs, ${verticals.reduce((sum, v) => sum + v.offers.length, 0)} offers`);
}

generate();
