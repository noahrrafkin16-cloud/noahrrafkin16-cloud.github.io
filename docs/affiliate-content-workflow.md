# Bonus Bandit Affiliate Research-To-Publishing Workflow

Last updated: 2026-05-13

## BB + BTS Content Plan Implementation Status

The v2 content plan is now represented in code by the Bonus Bandit vertical registry and generator:

- Canonical data: `scripts/data/bonus-verticals.js`
- Page generator: `scripts/generators/bonus-vertical-generator.js`
- Build gate: `scripts/validate-content-plan.js`
- Public routes: `/banks/`, `/credit-cards/`, `/sportsbooks/`, `/sweepstakes/`, `/offerwalls/`, `/crypto/`, `/brokerage/`, `/cashback/`, `/verticals/`, `/leaderboard/`, `/community/`, `/methodology/`, `/affiliate-disclosure/`, and `/tools/bonus-stacking-calculator/`

Implementation stance:

- Day-1 BB public skeleton is handled as generated pages: 8 hubs, 200 SEO affiliate offer pages, 8 stacking guides, and compliance support pages.
- Offer pages rotate across four generator layouts: `matrix`, `checklist`, `scorecard`, and `brief`.
- Every generated offer page includes a Screenshot QA note so the next human QA pass can capture the source terms before any offer moves to `affiliate_active`.
- Pre-approval content uses direct or informational links and `monetization_status: pending`.
- Affiliate links should only be introduced by flipping an offer to `affiliate_active` after network approval.
- BB's sweeps hub must link to BeatTheSpin as the canonical deep resource for operator reviews and extension workflows.
- External systems from the plan, such as Notion, Slack, Klaviyo, Make.com, Search Console, and legal review, remain operational setup tasks outside this repo unless connector automation is added later.

## Brief Template

Use this template before drafting any new Bonus Bandit affiliate page.

- Page type:
- URL slug:
- Target keyword:
- Search intent:
- Affiliate angle:
- Priority:
- Title:
- Meta title:
- Meta description:
- H1:
- Outline:
- Internal links:
- External citations:
- CTA placement:
- Affiliate disclosure notes:
- Compliance notes:
- Claims to verify before publish:

## Source Rules

- Do not invent bonus amounts, app availability, payment methods, state restrictions, playthrough, redemption minimums, or user sentiment.
- Prefer operator terms, official rules, help centers, app pages, and official responsible gaming resources for factual claims.
- Use competitor SERPs for angle selection and coverage gaps, not as the only source for operator claims.
- If a claim is pulled from Bonus Bandit catalog data, mark it as catalog-derived and verify against the operator source before using it in high-risk copy.
- Every page with affiliate CTAs should include a disclosure and an eligibility reminder.

## Source Pool

- Covers daily login bonus SERP: https://www.covers.com/casino/sweepstakes/daily-login-bonus
- Casino.us daily login bonus SERP: https://www.casino.us/sweepstakes/daily-login-bonus/
- WSN daily login bonus SERP: https://www.wsn.com/sweepstakes/best-sweepstakes-casino-daily-login-bonuses/
- ATS daily bonus SERP: https://ats.io/social-casinos/daily-bonus/
- Bonus.com sweepstakes casino SERP: https://www.bonus.com/sweepstakes-casinos/
- Beat the Spin daily bonus tracker: https://www.beatthespin.com/
- Stake.us terms: https://stake.us/policies/terms
- Stake.us help center social casino article: https://help.stake.us/en/articles/8513660-stake-us-social-casino
- Chumba Casino sweeps rules: https://www.vgw.co/sweeps-rules/chumba-casino/
- Chumba Casino terms PDF: https://media.www.chumbacasino.com/vgwholdings89e8-vgw-prod-817c/media/260303_POL_CHU_TCs_23-1.pdf
- Zula Casino terms: https://www.zulacasino.com/terms-and-conditions
- Zula Casino sweeps rules: https://www.zulacasino.com/sweeps-rules
- WOW Vegas redemption help: https://help.wowvegas.com/en/articles/10676686-how-do-i-redeem
- WOW Vegas location help: https://help.wowvegas.com/en/articles/10676742-can-i-play-outside-of-the-united-states
- WOW Vegas SC expiration help: https://help.wowvegas.com/en/articles/10676739-do-my-free-sc-ever-expire
- Pulsz terms: https://www.pulsz.com/terms-of-use
- Pulsz state availability: https://support.pulsz.com/hc/en-us/articles/8595606374161-Where-can-I-find-Pulsz-in-the-US
- Pulsz verification and redemption timing: https://support.pulsz.com/hc/en-us/articles/360017682078-How-long-is-Pulsz-verification
- NCPG help and treatment: https://www.ncpgambling.org/help-treatment/
- NCPG national helpline FAQ: https://www.ncpgambling.org/1-800-my-reset-national-problem-gambling-helpline-faq/
- Connecticut 2026 sweepstakes statute supplement: https://cga.ct.gov/2026/sup/chap_743n.htm
- New York Attorney General sweepstakes casino letters: https://ag.ny.gov/sites/default/files/letters/sweepstakes-casinos-letters-letters-2025.pdf

## Opportunity Queue

| Priority | Page Type | URL Slug | Target Keyword | Search Intent | Affiliate Angle | Source Leads |
| --- | --- | --- | --- | --- | --- | --- |
| P1 | Ranking | `/best/fast-payout-sweepstakes-casinos/` | fast payout sweepstakes casinos | Find casinos with lower redemption wait | Convert on cashout speed and verification readiness | WOW Vegas help, Pulsz help, Stake terms, Beat the Spin catalog |
| P1 | Ranking | `/best/low-minimum-redemption-sweepstakes-casinos/` | low minimum redemption sweepstakes casinos | Find lower cashout thresholds | Convert on easier first redemption | WOW Vegas help, Chumba sweeps rules, Pulsz terms, Beat the Spin catalog |
| P1 | Guide | `/guides/sweepstakes-casino-state-restrictions/` | sweepstakes casino restricted states | Check location eligibility before signup | Route eligible users to reviews and extension CTAs | Stake terms, Zula terms, Pulsz terms, WOW Vegas help, NCPG |
| P1 | Ranking | `/best/sweepstakes-casino-daily-login-bonuses/` | best sweepstakes casino daily login bonus | Compare daily free SC value | High-intent daily claimers, extension CTA | Covers, Casino.us, WSN, ATS, Beat the Spin |
| P1 | Comparison | `/compare/stake-us-vs-chumba-casino/` | Stake.us vs Chumba Casino | Choose between two known brands | Link to both reviews plus daily tracker | Stake terms/help, Chumba rules/terms |
| P1 | Sites Like | `/sites-like/chumba-casino-with-lower-redemption-minimums/` | sites like Chumba with lower redemption minimum | Chumba alternatives by cashout threshold | Convert Chumba searchers to lower-threshold operators | Chumba rules, WOW Vegas help, catalog |
| P2 | Guide | `/guides/how-sweeps-coins-redemption-works/` | how do sweeps coins redemptions work | Learn redemption, KYC, playthrough | Educational internal links to reviews | Chumba rules, Zula rules, Pulsz terms |
| P2 | Ranking | `/best/sweepstakes-casinos-with-mobile-apps/` | sweepstakes casino apps | Find mobile app availability | App users, operator review CTAs | Operator app/help pages, catalog claims requiring verification |
| P2 | Comparison | `/compare/zula-vs-fortune-wins/` | Zula vs Fortune Wins | Compare sister brands | Route to best daily-bonus option | Zula terms/rules, Fortune Wins source to verify |
| P2 | Comparison | `/compare/pulsz-vs-wow-vegas/` | Pulsz vs WOW Vegas | Compare two mainstream sweeps casinos | Highlight redemption timing and state availability | Pulsz help/terms, WOW Vegas help |
| P2 | Review | `/reviews/my-prize/` | MyPrize review | Operator review | Add new supported catalog operator page | Operator site/help to verify before publish |
| P2 | Ranking | `/best/sweepstakes-casinos-with-gift-card-redemptions/` | sweepstakes casinos gift card redemption | Find gift card cashout options | Convert lower-bank-friction users | WOW Vegas help, operator help pages |
| P2 | Guide | `/guides/sweepstakes-casino-playthrough-requirements/` | sweepstakes casino playthrough requirements | Understand 1x vs 3x impact | Internal links to 1x and caution reviews | Stake help, Pulsz terms, Chumba rules |
| P2 | Sites Like | `/sites-like/stake-us-with-bank-transfer/` | sites like Stake.us with bank transfer | Crypto-averse Stake searchers | Route to non-crypto redemption options | Stake terms, operator redemption help |
| P3 | Guide | `/guides/no-purchase-necessary-sweepstakes-casinos/` | no purchase necessary sweepstakes casinos | Understand AMOE and free entry | Compliance-safe educational CTA | Operator sweeps rules, NCPG |
| P3 | Ranking | `/best/sweepstakes-casinos-for-beginners/` | best sweepstakes casinos for beginners | Low-risk first choices | Route to transparent, low-threshold brands | Catalog plus operator terms |
| P3 | Comparison | `/compare/crown-coins-vs-wow-vegas/` | Crown Coins vs WOW Vegas | Compare daily bonuses and redemption | Strong affiliate comparison angle | Crown source to verify, WOW Vegas help |
| P3 | Guide | `/guides/sweepstakes-casino-responsible-play-checklist/` | sweepstakes casino responsible play | Safer play research | Trust-building, low-pressure internal links | NCPG, operator responsible gaming pages |

## First Publishing Batch

### `/best/fast-payout-sweepstakes-casinos/`

- Title: Fast Payout Sweepstakes Casinos: Redemption Speed Checklist
- Meta title: Fast Payout Sweepstakes Casinos 2026 - Bonus Bandit
- Meta description: Compare sweepstakes casinos by redemption speed, verification friction, minimum thresholds, and state eligibility before you chase a fast cashout.
- H1: Fast Payout Sweepstakes Casinos
- Internal links: `/best/daily-bonus-casinos/`, `/best/low-minimum-redemption-sweepstakes-casinos/`, `/guides/sweepstakes-casino-state-restrictions/`, `/reviews/chumba/`, `/reviews/pulsz/`, `/reviews/stake/`
- CTA placement: Top disclosure box, mid-page Beat the Spin tracker CTA, table row review CTAs, final responsible CTA.
- Disclosure notes: State that Bonus Bandit may earn from qualifying referrals and that terms can change.

### `/best/low-minimum-redemption-sweepstakes-casinos/`

- Title: Low Minimum Redemption Sweepstakes Casinos
- Meta title: Low Minimum Redemption Sweepstakes Casinos 2026 - Bonus Bandit
- Meta description: Compare sweepstakes casinos with lower redemption thresholds, including cash and gift card minimums, before choosing where to claim daily SC.
- H1: Low Minimum Redemption Sweepstakes Casinos
- Internal links: `/best/fast-payout-sweepstakes-casinos/`, `/best/daily-bonus-casinos/`, `/guides/how-sweeps-coins-redemption-works/`, `/reviews/chumba/`, `/reviews/wow-vegas/`, `/reviews/pulsz/`
- CTA placement: Top disclosure box, comparison cards, guide CTA after threshold explanation.
- Disclosure notes: Avoid saying "easy money"; emphasize KYC, playthrough, state restrictions, and operator approval.

### `/guides/sweepstakes-casino-state-restrictions/`

- Title: Sweepstakes Casino State Restrictions: What To Check Before You Sign Up
- Meta title: Sweepstakes Casino State Restrictions 2026 - Bonus Bandit
- Meta description: Learn how state restrictions, GC-only access, SC redemption limits, age checks, and KYC affect sweepstakes casino signups and cashouts.
- H1: Sweepstakes Casino State Restrictions
- Internal links: `/best/sweepstakes-casinos/`, `/best/daily-bonus-casinos/`, `/best/fast-payout-sweepstakes-casinos/`, `/reviews/stake/`, `/reviews/pulsz/`, `/reviews/zula/`
- CTA placement: After eligibility checklist and at the bottom with an extension-tracking angle.
- Disclosure notes: Include no legal advice disclaimer and encourage users to read operator terms.
