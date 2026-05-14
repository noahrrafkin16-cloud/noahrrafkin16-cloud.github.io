'use strict';
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const PAGES_DIR = path.join(ROOT_DIR, 'src', 'pages');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const CATALOG_PATH = path.join(PUBLIC_DIR, 'catalog', 'site-catalog.json');

const DISPLAY_NAMES = {
  McLuck: 'McLuck', CrownCoins: 'Crown Coins', FortuneWins: 'Fortune Wins',
  WowVegas: 'Wow Vegas', YayCasino: 'Yay Casino', SpinBlitz: 'Spin Blitz',
  AmericanLuck: 'American Luck', MegaBonanza: 'Mega Bonanza', PlayFame: 'Play Fame',
  SweepJungle: 'Sweep Jungle', LonestarCasino: 'Lonestar Casino',
};

function loadCatalog() {
  return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
}

function getPublishableSites() {
  const MIN_DESC = 250;
  const all = loadCatalog();
  return all
    .filter(s => s.tier === 'recommended' || (
      s.tier === 'supported' && (s.description || '').length >= MIN_DESC && s.daily_bonus_sc != null
    ))
    .sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999));
}

function getDisplayName(siteId) {
  return DISPLAY_NAMES[siteId] || siteId.replace(/([A-Z])/g, ' $1').trim();
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmtSC(v) { return v != null ? `${Number(v).toFixed(2)} SC/day` : '—'; }
function fmtPT(v) { return v != null ? `${v}×` : '—'; }
function fmtMin(v) { return v != null ? `$${Math.round(v)}` : '—'; }
function fmtPayout(v) {
  if (v == null) return 'Unknown';
  if (v === 0) return 'Instant';
  return `${v} day${v !== 1 ? 's' : ''}`;
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

function buildNav() {
  return `<nav>
  <a href="/" class="nav-logo">
    <span class="mask-icon">🎭</span>
    <span>BONUS<em>BANDIT</em><small>.WIN</small></span>
  </a>
  <button class="hamburger" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
  <ul class="nav-links">
    <li><a href="/banks/">Banks</a></li>
    <li><a href="/credit-cards/">Cards</a></li>
    <li><a href="/sportsbooks/">Sportsbooks</a></li>
    <li><a href="/sweepstakes/">Sweeps</a></li>
    <li><a href="/offerwalls/">Offerwalls</a></li>
    <li><a href="/verticals/">All Verticals</a></li>
    <li><a href="/tools/">Tools</a></li>
    <li><a href="https://beatthespin.com/download" class="nav-cta">Download</a></li>
  </ul>
</nav>`;
}

function buildFooter() {
  const year = new Date().getFullYear();
  return `<footer style="text-align:center;padding:40px 20px;color:var(--text-muted);font-size:0.85rem;border-top:1px solid var(--border);margin-top:60px;">
  <div style="display:flex;justify-content:center;gap:24px;flex-wrap:wrap;margin-bottom:12px;">
    <a href="/">Home</a>
    <a href="/verticals/">Verticals</a>
    <a href="/banks/">Banks</a>
    <a href="/credit-cards/">Cards</a>
    <a href="/sportsbooks/">Sportsbooks</a>
    <a href="/sweepstakes/">Sweeps</a>
    <a href="/tools/">Tools</a>
    <a href="/methodology/">Methodology</a>
    <a href="/affiliate-disclosure/">Affiliate Disclosure</a>
    <a href="/privacy/">Privacy</a>
    <a href="/disclaimer/">Disclaimer</a>
    <a href="https://beatthespin.com/download">Get the Extension</a>
  </div>
  <p>&copy; ${year} Bonus Bandit. All rights reserved.</p>
</footer>`;
}

function derivePros(site) {
  const pros = [];
  if (site.daily_bonus_sc >= 2) pros.push(`Strong daily bonus (${fmtSC(site.daily_bonus_sc)})`);
  else if (site.daily_bonus_sc >= 1) pros.push(`Solid daily bonus (${fmtSC(site.daily_bonus_sc)})`);
  if (site.playthrough_multiplier != null && site.playthrough_multiplier <= 1) pros.push('Low playthrough requirement');
  if (site.payout_speed_days != null && site.payout_speed_days <= 3) pros.push(`Fast payouts (${fmtPayout(site.payout_speed_days)})`);
  if (site.min_withdrawal_sc != null && site.min_withdrawal_sc <= 50) pros.push(`Low minimum redemption (${fmtMin(site.min_withdrawal_sc)})`);
  if (site.supportLevel && site.supportLevel.autoClaim) pros.push('Supported by Beat the Spin auto-claim');
  return pros.length ? pros : ['Established sweepstakes casino', 'Free to play — no deposit required'];
}

function deriveCons(site) {
  const cons = [];
  if (site.daily_bonus_sc != null && site.daily_bonus_sc < 1) cons.push('Below-average daily bonus value');
  if (site.payout_speed_days != null && site.payout_speed_days > 7) cons.push(`Slower payouts (${fmtPayout(site.payout_speed_days)})`);
  if (site.min_withdrawal_sc != null && site.min_withdrawal_sc > 100) cons.push(`High minimum redemption (${fmtMin(site.min_withdrawal_sc)})`);
  if (Array.isArray(site.restricted_states) && site.restricted_states.length > 5) cons.push('Restricted in multiple states');
  if (!cons.length) cons.push('Verify state restrictions before signing up');
  return cons;
}

function tierLabel(tier) {
  if (tier === 'recommended') return 'RECOMMENDED';
  if (tier === 'caution') return 'CAUTION';
  return 'STANDARD';
}

function tierColor(tier) {
  if (tier === 'recommended') return 'var(--neon-green)';
  if (tier === 'caution') return 'var(--red-accent)';
  return 'var(--gold)';
}

module.exports = {
  ROOT_DIR, PAGES_DIR, PUBLIC_DIR, CATALOG_PATH, loadCatalog, getPublishableSites,
  getDisplayName, esc, fmtSC, fmtPT, fmtMin, fmtPayout,
  ensureDir, todayISO, buildNav, buildFooter,
  derivePros, deriveCons, tierLabel, tierColor,
};
