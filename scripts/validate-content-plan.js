'use strict';
const fs = require('fs');
const path = require('path');
const { verticals } = require('./data/bonus-verticals');

const ROOT = path.join(__dirname, '..');
const PAGES = path.join(ROOT, 'src', 'pages');

const REQUIRED_PACKS = {
  banks: ['FTC', 'RegDD'],
  'credit-cards': ['FTC', 'CARDAct'],
  sportsbooks: ['FTC', 'RG', 'StateLegalStatus'],
  sweepstakes: ['FTC', 'RG', 'Sweepstakes'],
  offerwalls: ['FTC', 'EarningsVary'],
  crypto: ['FTC', 'CryptoRisk'],
  brokerage: ['FTC', 'InvestmentRisk'],
  cashback: ['FTC', 'CashbackAccuracy'],
};

function fail(message) {
  console.error(`[content-plan] ${message}`);
  process.exitCode = 1;
}

function assertFile(route) {
  const file = path.join(PAGES, route, 'index.html');
  if (!fs.existsSync(file)) fail(`Missing page: ${route}/`);
  return file;
}

for (const vertical of verticals) {
  const packs = vertical.compliancePack || [];
  for (const required of REQUIRED_PACKS[vertical.id] || []) {
    if (!packs.includes(required)) fail(`${vertical.id} missing compliance pack ${required}`);
  }
  if (vertical.offers.length < 5) fail(`${vertical.id} has fewer than 5 hero offers`);
  assertFile(vertical.id);
  assertFile(path.join(vertical.id, 'stacking-guide'));
  for (const offer of vertical.offers) {
    if (!['unaffiliated', 'pending', 'affiliate_active'].includes(offer.monetization_status)) {
      fail(`${offer.id} has invalid monetization_status ${offer.monetization_status}`);
    }
    if (!offer.direct_url) fail(`${offer.id} missing direct_url`);
    const offerFile = assertFile(path.join(vertical.id, offer.id));
    const offerHtml = fs.readFileSync(offerFile, 'utf8');
    if (!offerHtml.includes(`offer-layout-${offer.layout_variant}`)) {
      fail(`${offer.id} generated page is missing layout marker ${offer.layout_variant}`);
    }
    if (!offerHtml.includes('Screenshot QA')) fail(`${offer.id} generated page is missing screenshot QA notes`);
  }
}

const totalOffers = verticals.reduce((sum, vertical) => sum + vertical.offers.length, 0);
if (totalOffers < 200) fail(`Expected at least 200 affiliate offer pages, found ${totalOffers}`);

const layoutVariants = new Set(verticals.flatMap(vertical => vertical.offers.map(offer => offer.layout_variant)));
for (const expected of ['matrix', 'checklist', 'scorecard', 'brief']) {
  if (!layoutVariants.has(expected)) fail(`Missing offer layout variant: ${expected}`);
}

const sweeps = fs.readFileSync(path.join(PAGES, 'sweepstakes', 'index.html'), 'utf8');
if (!sweeps.includes('beatthespin.com/download') || !sweeps.includes('beatthespin.com/reviews')) {
  fail('BB sweepstakes hub must deep-link to BeatTheSpin optimizer and reviews');
}

for (const route of ['verticals', 'leaderboard', 'community', 'methodology', 'affiliate-disclosure', path.join('tools', 'bonus-stacking-calculator')]) {
  assertFile(route);
}

if (process.exitCode) process.exit(process.exitCode);
console.log(`[content-plan] OK - ${verticals.length} verticals and ${verticals.reduce((sum, v) => sum + v.offers.length, 0)} offers validated`);
