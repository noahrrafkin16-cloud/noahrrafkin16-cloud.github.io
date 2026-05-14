# BB + BTS Content Plan Ops Checklist

Last updated: 2026-05-13

This repo implements the code-owned parts of `bts-bb-content-plan.md`. It does not create third-party accounts or submit affiliate applications.

## Day 1-14 Repo Scope

- 8 Bonus Bandit vertical hubs generated from `scripts/data/bonus-verticals.js`.
- 200 SEO affiliate offer pages generated with `monetization_status`, target keywords, layout variants, and screenshot QA notes.
- 8 vertical stacking guides generated.
- Public support pages for methodology, affiliate disclosure, community routing, leaderboard, and the bonus-stacking calculator.
- Build-time validation for page presence, compliance packs, the 200-offer minimum, layout variant markers, screenshot QA blocks, monetization status, and BB to BTS sweeps deep links.

## External Setup Still Manual

- Submit affiliate applications.
- Create Notion databases for briefs, production, affiliate applications, KPI dashboard, and voice guide.
- Create Slack channels: `#intel`, `#content-review`, `#compliance`, `#affiliate-status`, `#exec`.
- Configure Klaviyo lists and flows.
- Configure Make.com webhooks and fan-out.
- Add Search Console and Looker Studio reporting.
- Schedule the Day-30 legal review for bank, card, and brokerage templates.

## Release Gates

Run these before promoting a Bonus Bandit content-plan release:

```powershell
npm run generate:pages
npm run validate:content-plan
npm run build
```

Representative screenshot artifacts from the 200-page release are stored under `output/playwright/`:

- `bonusbandit-verticals.png`
- `offer-layout-matrix.png`
- `offer-layout-checklist.png`
- `offer-layout-scorecard.png`
- `offer-layout-brief.png`

Check generated pages manually for:

- `/banks/`
- `/credit-cards/`
- `/sportsbooks/`
- `/sweepstakes/`
- `/tools/bonus-stacking-calculator/`
- `/methodology/`
- `/affiliate-disclosure/`
