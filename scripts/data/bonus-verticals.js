'use strict';

const LAST_VERIFIED = '2026-05-13';

const verticals = [
  {
    id: 'banks',
    name: 'Bank Bonuses',
    path: '/banks/',
    voice: 'Conservative, financial-trust',
    tagline: 'Checking and savings bonuses ranked by real requirements, fees, and clawback risk.',
    summary: 'Use Bonus Bandit to compare deposit requirements, direct-deposit rules, monthly fees, and hold periods before you open a new account.',
    compliancePack: ['FTC', 'RegDD', 'FDIC'],
    affiliateNetworks: ['FlexOffers', 'Impact', 'Bankrate Partner Network', 'Direct issuer programs'],
    primaryCta: 'Compare bank bonuses',
    bannedPhrases: ['free money', 'guaranteed approval', 'risk-free profit'],
    offers: [
      {
        id: 'chase-checking-300',
        name: 'Chase Total Checking $300 Bonus',
        brand: 'Chase',
        value: '$300',
        monetization_status: 'pending',
        direct_url: 'https://www.chase.com/personal/checking/total-checking',
        eligibility_summary: 'Open an eligible checking account and complete qualifying direct deposits under the current Chase terms.',
        our_take: 'A strong mainstream checking bonus if you can meet the direct-deposit requirement and avoid monthly fees.',
        vertical_fields: {
          deposit_required: 'Qualifying direct deposit required',
          hold_period: 'Keep the account open through the bonus posting window',
          fees: 'Monthly fee may apply unless waiver requirements are met',
          clawback: 'Review current early-closure terms before applying'
        }
      },
      {
        id: 'sofi-checking-savings-300',
        name: 'SoFi Checking and Savings Bonus',
        brand: 'SoFi',
        value: 'Up to $300',
        monetization_status: 'pending',
        direct_url: 'https://www.sofi.com/banking/',
        eligibility_summary: 'Bonus size depends on qualifying direct-deposit volume during the evaluation period.',
        our_take: 'Useful for users already routing payroll because the bonus tiers reward higher direct-deposit volume.',
        vertical_fields: {
          deposit_required: 'Direct-deposit tier required',
          hold_period: 'Evaluation period applies',
          fees: 'No common monthly maintenance fee',
          clawback: 'Confirm current promotional terms'
        }
      },
      {
        id: 'citi-checking-325',
        name: 'Citi Checking Bonus',
        brand: 'Citi',
        value: '$325',
        monetization_status: 'pending',
        direct_url: 'https://www.citi.com/banking/checking',
        eligibility_summary: 'Open an eligible Citi checking account and meet qualifying deposit or activity rules.',
        our_take: 'A solid bank-bonus candidate when Citi is actively promoting a simple deposit path.',
        vertical_fields: {
          deposit_required: 'Qualifying activity required',
          hold_period: 'Maintain eligibility until bonus posts',
          fees: 'Monthly account fees may apply',
          clawback: 'Check promotion-specific closure rules'
        }
      },
      {
        id: 'wells-fargo-checking-300',
        name: 'Wells Fargo Everyday Checking Bonus',
        brand: 'Wells Fargo',
        value: '$300',
        monetization_status: 'pending',
        direct_url: 'https://www.wellsfargo.com/checking/everyday/',
        eligibility_summary: 'Open an eligible account and complete qualifying direct deposits during the offer window.',
        our_take: 'A predictable checking-bonus play if you can route payroll and track the fee waiver.',
        vertical_fields: {
          deposit_required: 'Qualifying direct deposits required',
          hold_period: 'Keep account open and in good standing',
          fees: 'Monthly fee may apply without waiver',
          clawback: 'Verify offer page before opening'
        }
      },
      {
        id: 'bmo-checking-350',
        name: 'BMO Checking Bonus',
        brand: 'BMO',
        value: 'Up to $350',
        monetization_status: 'pending',
        direct_url: 'https://www.bmo.com/en-us/main/personal/checking-accounts/',
        eligibility_summary: 'Bonus tiers and eligibility depend on account type and qualifying activity.',
        our_take: 'Good regional coverage candidate, especially when stacked with a low-friction checking setup.',
        vertical_fields: {
          deposit_required: 'Account-specific activity required',
          hold_period: 'Maintain account through promotional window',
          fees: 'Fee waiver requirements vary by product',
          clawback: 'Review regional offer restrictions'
        }
      }
    ]
  },
  {
    id: 'credit-cards',
    name: 'Credit Card Bonuses',
    path: '/credit-cards/',
    voice: 'Conservative, points-savvy',
    tagline: 'Signup bonuses compared by spend threshold, fee drag, and practical redemption value.',
    summary: 'Track welcome offers, annual fees, spend windows, and issuer restrictions before applying.',
    compliancePack: ['FTC', 'CARDAct'],
    affiliateNetworks: ['CardRatings', 'Bankrate', 'FlexOffers', 'Impact', 'Direct issuer programs'],
    primaryCta: 'Compare card bonuses',
    bannedPhrases: ['guaranteed approval', 'free travel', 'no-risk points'],
    offers: [
      {
        id: 'chase-sapphire-preferred-60k',
        name: 'Chase Sapphire Preferred 60k',
        brand: 'Chase',
        value: '60,000 points',
        monetization_status: 'pending',
        direct_url: 'https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred',
        eligibility_summary: 'Earn the welcome offer after meeting the current spend requirement in the stated time window.',
        our_take: 'A flexible travel-card benchmark when the spend threshold fits your normal budget.',
        vertical_fields: {
          spend_threshold: 'Issuer-stated spend requirement applies',
          annual_fee: 'Annual fee applies',
          apr: 'See issuer for current APR and full terms',
          credit_profile: 'Issuer approval standards apply'
        }
      },
      {
        id: 'amex-gold-60k',
        name: 'American Express Gold Card Bonus',
        brand: 'American Express',
        value: '60,000 points',
        monetization_status: 'pending',
        direct_url: 'https://www.americanexpress.com/us/credit-cards/card/gold-card/',
        eligibility_summary: 'Welcome offer depends on eligibility, spend, and current American Express offer terms.',
        our_take: 'Best reviewed against your food and grocery spend because fee offsets matter.',
        vertical_fields: {
          spend_threshold: 'Issuer-stated spend requirement applies',
          annual_fee: 'Annual fee applies',
          apr: 'See issuer for APR and pay-over-time terms',
          credit_profile: 'Approval and welcome-offer eligibility vary'
        }
      },
      {
        id: 'capital-one-venture-x',
        name: 'Capital One Venture X Bonus',
        brand: 'Capital One',
        value: '75,000 miles',
        monetization_status: 'pending',
        direct_url: 'https://www.capitalone.com/credit-cards/venture-x/',
        eligibility_summary: 'Earn miles after meeting current purchase requirements under issuer terms.',
        our_take: 'A premium travel-card offer where credits and travel habits decide the real net value.',
        vertical_fields: {
          spend_threshold: 'Issuer-stated purchase requirement applies',
          annual_fee: 'Premium annual fee applies',
          apr: 'See issuer for current rates and fees',
          credit_profile: 'Approval standards apply'
        }
      },
      {
        id: 'chase-ink-cash',
        name: 'Chase Ink Business Cash Bonus',
        brand: 'Chase',
        value: 'Cash bonus',
        monetization_status: 'pending',
        direct_url: 'https://creditcards.chase.com/business-credit-cards/ink/cash',
        eligibility_summary: 'Business-card eligibility and spend requirements apply under issuer terms.',
        our_take: 'Strong for legitimate business spend, but do not force spend just to chase a bonus.',
        vertical_fields: {
          spend_threshold: 'Issuer-stated business spend applies',
          annual_fee: 'See issuer terms',
          apr: 'See issuer for current APR',
          credit_profile: 'Business and credit approval required'
        }
      },
      {
        id: 'citi-double-cash',
        name: 'Citi Double Cash Bonus',
        brand: 'Citi',
        value: 'Cashback offer',
        monetization_status: 'pending',
        direct_url: 'https://www.citi.com/credit-cards/citi-double-cash-credit-card',
        eligibility_summary: 'Welcome offer and cashback structure depend on current Citi terms.',
        our_take: 'A simple baseline cashback card to compare against higher-fee travel offers.',
        vertical_fields: {
          spend_threshold: 'Issuer-stated spend may apply',
          annual_fee: 'See issuer terms',
          apr: 'See issuer for current rates',
          credit_profile: 'Approval standards apply'
        }
      }
    ]
  },
  {
    id: 'sportsbooks',
    name: 'Sportsbook Promos',
    path: '/sportsbooks/',
    voice: 'Punchy but compliance-disciplined',
    tagline: 'Sportsbook offers filtered by state availability, promo mechanics, and responsible-gaming rules.',
    summary: 'Compare legal sportsbook promotions without the banned "risk-free" language that causes compliance problems.',
    compliancePack: ['FTC', 'RG', 'StateLegalStatus'],
    affiliateNetworks: ['Direct operator programs', 'Income Access', 'Better Collective network'],
    primaryCta: 'Compare sportsbook promos',
    bannedPhrases: ['guaranteed win', 'risk-free', 'loss-free', 'sure thing'],
    offers: [
      {
        id: 'draftkings-sportsbook',
        name: 'DraftKings Sportsbook Promo',
        brand: 'DraftKings',
        value: 'Bonus bets vary',
        monetization_status: 'pending',
        direct_url: 'https://sportsbook.draftkings.com/',
        eligibility_summary: 'Available only in eligible states and subject to current operator terms.',
        our_take: 'A major sportsbook with frequent promos, best evaluated by state and rollover mechanics.',
        vertical_fields: {
          age: '21+ where required',
          state_status: 'State-by-state availability required',
          rg: 'Gambling problem? Call 1-800-GAMBLER or visit ncpgambling.org',
          terms_age: 'Verify within 7 days of publishing'
        }
      },
      {
        id: 'fanduel-sportsbook',
        name: 'FanDuel Sportsbook Promo',
        brand: 'FanDuel',
        value: 'Bonus bets vary',
        monetization_status: 'pending',
        direct_url: 'https://sportsbook.fanduel.com/',
        eligibility_summary: 'Promos depend on state, account eligibility, and current FanDuel terms.',
        our_take: 'A core comparison point for state launch pages and mainstream sportsbook promos.',
        vertical_fields: {
          age: '21+ where required',
          state_status: 'State-by-state availability required',
          rg: 'Gambling problem? Call 1-800-GAMBLER or visit ncpgambling.org',
          terms_age: 'Verify within 7 days of publishing'
        }
      },
      {
        id: 'betmgm-sportsbook',
        name: 'BetMGM Sportsbook Promo',
        brand: 'BetMGM',
        value: 'Bonus bets vary',
        monetization_status: 'pending',
        direct_url: 'https://sports.betmgm.com/',
        eligibility_summary: 'Offer availability and terms vary by state and account status.',
        our_take: 'Useful for state matrices because the casino and sportsbook brands overlap in many markets.',
        vertical_fields: {
          age: '21+ where required',
          state_status: 'State-by-state availability required',
          rg: 'Gambling problem? Call 1-800-GAMBLER or visit ncpgambling.org',
          terms_age: 'Verify within 7 days of publishing'
        }
      },
      {
        id: 'caesars-sportsbook',
        name: 'Caesars Sportsbook Promo',
        brand: 'Caesars',
        value: 'Bonus bets vary',
        monetization_status: 'pending',
        direct_url: 'https://www.caesars.com/sportsbook-and-casino',
        eligibility_summary: 'Current promo terms and legal availability vary by jurisdiction.',
        our_take: 'Often relevant for users who value loyalty-program tie-ins across casino and travel.',
        vertical_fields: {
          age: '21+ where required',
          state_status: 'State-by-state availability required',
          rg: 'Gambling problem? Call 1-800-GAMBLER or visit ncpgambling.org',
          terms_age: 'Verify within 7 days of publishing'
        }
      },
      {
        id: 'betrivers-sportsbook',
        name: 'BetRivers Sportsbook Promo',
        brand: 'BetRivers',
        value: 'Bonus bets vary',
        monetization_status: 'pending',
        direct_url: 'https://www.betrivers.com/',
        eligibility_summary: 'Promo terms and availability vary by state.',
        our_take: 'A useful non-top-two comparison point for state-specific sportsbook pages.',
        vertical_fields: {
          age: '21+ where required',
          state_status: 'State-by-state availability required',
          rg: 'Gambling problem? Call 1-800-GAMBLER or visit ncpgambling.org',
          terms_age: 'Verify within 7 days of publishing'
        }
      }
    ]
  },
  {
    id: 'sweepstakes',
    name: 'Sweepstakes Casinos',
    path: '/sweepstakes/',
    voice: 'BB overview, BTS for depth',
    tagline: 'A high-level gateway into the BeatTheSpin sweeps engine, reviews, and extension.',
    summary: 'Bonus Bandit keeps this page broad and routes deep sweepstakes research to BeatTheSpin.',
    compliancePack: ['FTC', 'RG', 'Sweepstakes'],
    affiliateNetworks: ['Existing BTS networks'],
    primaryCta: 'Open BeatTheSpin',
    btsDeepLink: 'https://beatthespin.com/reviews/',
    bannedPhrases: ['guaranteed redemption', 'cash value guaranteed', 'risk-free gambling'],
    offers: [
      {
        id: 'stake-us-sweeps',
        name: 'Stake.us Sweepstakes Casino',
        brand: 'Stake.us',
        value: 'Daily bonus varies',
        monetization_status: 'pending',
        direct_url: 'https://beatthespin.com/reviews/stake/',
        eligibility_summary: 'Availability and redemption rules vary by state and operator terms.',
        our_take: 'A priority operator for users comparing daily bonus consistency and redemption flow.',
        vertical_fields: {
          age: '18+/21+ depending on state and terms',
          purchase: 'No purchase necessary',
          state_status: 'State restrictions apply',
          bts_review: 'https://beatthespin.com/reviews/stake/'
        }
      },
      {
        id: 'chumba-sweeps',
        name: 'Chumba Casino',
        brand: 'Chumba',
        value: 'Daily bonus varies',
        monetization_status: 'pending',
        direct_url: 'https://beatthespin.com/reviews/chumba/',
        eligibility_summary: 'Check current Chumba terms for eligibility, mail-in rules, and state restrictions.',
        our_take: 'A long-running sweeps brand that belongs in every serious daily-bonus comparison.',
        vertical_fields: {
          age: '18+/21+ depending on state and terms',
          purchase: 'No purchase necessary',
          state_status: 'State restrictions apply',
          bts_review: 'https://beatthespin.com/reviews/chumba/'
        }
      },
      {
        id: 'mcluck-sweeps',
        name: 'McLuck',
        brand: 'McLuck',
        value: 'Daily bonus varies',
        monetization_status: 'pending',
        direct_url: 'https://beatthespin.com/reviews/mcluck/',
        eligibility_summary: 'Eligibility, promotions, and redemption terms depend on current operator rules.',
        our_take: 'Worth tracking for recurring promos and broad sweepstakes-casino comparisons.',
        vertical_fields: {
          age: '18+/21+ depending on state and terms',
          purchase: 'No purchase necessary',
          state_status: 'State restrictions apply',
          bts_review: 'https://beatthespin.com/reviews/mcluck/'
        }
      },
      {
        id: 'pulsz-sweeps',
        name: 'Pulsz',
        brand: 'Pulsz',
        value: 'Daily bonus varies',
        monetization_status: 'pending',
        direct_url: 'https://beatthespin.com/reviews/pulsz/',
        eligibility_summary: 'Check Pulsz terms for state restrictions and redemption eligibility.',
        our_take: 'A familiar sweeps operator for daily collectors and comparison shoppers.',
        vertical_fields: {
          age: '18+/21+ depending on state and terms',
          purchase: 'No purchase necessary',
          state_status: 'State restrictions apply',
          bts_review: 'https://beatthespin.com/reviews/pulsz/'
        }
      },
      {
        id: 'wow-vegas-sweeps',
        name: 'WOW Vegas',
        brand: 'WOW Vegas',
        value: 'Daily bonus varies',
        monetization_status: 'pending',
        direct_url: 'https://beatthespin.com/reviews/wow-vegas/',
        eligibility_summary: 'Promotions and redemption rules vary under current WOW Vegas terms.',
        our_take: 'A high-priority operator for BeatTheSpin tracking and recurring sweeps coverage.',
        vertical_fields: {
          age: '18+/21+ depending on state and terms',
          purchase: 'No purchase necessary',
          state_status: 'State restrictions apply',
          bts_review: 'https://beatthespin.com/reviews/wow-vegas/'
        }
      }
    ]
  },
  {
    id: 'offerwalls',
    name: 'Offerwalls and GPT',
    path: '/offerwalls/',
    voice: 'Punchy, community-native',
    tagline: 'GPT and offerwall promos compared by payout method, minimum cashout, and time-to-credit.',
    summary: 'Find the signup bonuses and task sites that are worth testing, with earnings-variance warnings up front.',
    compliancePack: ['FTC', 'EarningsVary'],
    affiliateNetworks: ['FlexOffers', 'ShareASale', 'Direct programs'],
    primaryCta: 'Compare GPT offers',
    bannedPhrases: ['guaranteed income', 'easy money', 'replace your job'],
    offers: [
      {
        id: 'freecash-gpt',
        name: 'Freecash Signup Offer',
        brand: 'Freecash',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://freecash.com/',
        eligibility_summary: 'Rewards depend on completed tasks, advertiser validation, and current terms.',
        our_take: 'A useful offerwall benchmark because task volume is broad and payout options are visible.',
        vertical_fields: {
          payout_method: 'Gift cards, crypto, and cash-style options may vary',
          minimum_cashout: 'Check current minimum payout',
          payout_time: 'Varies by task and validation',
          earnings_note: 'Earnings vary and are not guaranteed'
        }
      },
      {
        id: 'swagbucks-gpt',
        name: 'Swagbucks Signup Offer',
        brand: 'Swagbucks',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.swagbucks.com/',
        eligibility_summary: 'Rewards depend on eligible activities and current Swagbucks terms.',
        our_take: 'A mainstream GPT option with enough history to compare against newer offerwalls.',
        vertical_fields: {
          payout_method: 'Gift cards and PayPal-style options may vary',
          minimum_cashout: 'Check current minimum payout',
          payout_time: 'Varies by reward type',
          earnings_note: 'Earnings vary and are not guaranteed'
        }
      },
      {
        id: 'inboxdollars-gpt',
        name: 'InboxDollars Bonus',
        brand: 'InboxDollars',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.inboxdollars.com/',
        eligibility_summary: 'Rewards and eligibility depend on current task and payout terms.',
        our_take: 'Worth comparing for users who prefer simple survey and cashout flows.',
        vertical_fields: {
          payout_method: 'Cash and gift-card options may vary',
          minimum_cashout: 'Check current minimum payout',
          payout_time: 'Varies by activity',
          earnings_note: 'Earnings vary and are not guaranteed'
        }
      },
      {
        id: 'mistplay-gpt',
        name: 'Mistplay Rewards',
        brand: 'Mistplay',
        value: 'Rewards vary',
        monetization_status: 'pending',
        direct_url: 'https://www.mistplay.com/',
        eligibility_summary: 'Rewards depend on games, availability, device eligibility, and current terms.',
        our_take: 'A mobile-first option best compared by time commitment and redemption options.',
        vertical_fields: {
          payout_method: 'Gift-card options may vary',
          minimum_cashout: 'Check current redemption threshold',
          payout_time: 'Varies by reward',
          earnings_note: 'Earnings vary and are not guaranteed'
        }
      },
      {
        id: 'kashkick-gpt',
        name: 'KashKick Offerwall',
        brand: 'KashKick',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.kashkick.com/',
        eligibility_summary: 'Rewards depend on advertiser validation and current platform terms.',
        our_take: 'Best used as part of a rotation rather than a guaranteed payout source.',
        vertical_fields: {
          payout_method: 'Cash-style options may vary',
          minimum_cashout: 'Check current minimum payout',
          payout_time: 'Varies by advertiser validation',
          earnings_note: 'Earnings vary and are not guaranteed'
        }
      }
    ]
  },
  {
    id: 'crypto',
    name: 'Crypto Exchange Bonuses',
    path: '/crypto/',
    voice: 'Cautious, with hard risk disclosures',
    tagline: 'Exchange bonuses with volatility, jurisdiction, and custody risk called out before the CTA.',
    summary: 'Compare crypto promos only after understanding that assets are volatile and may not be FDIC-insured.',
    compliancePack: ['FTC', 'CryptoRisk'],
    affiliateNetworks: ['Direct exchange referral programs', 'Impact'],
    primaryCta: 'Compare exchange bonuses',
    bannedPhrases: ['guaranteed returns', 'safe yield', 'risk-free crypto'],
    offers: [
      {
        id: 'coinbase-bonus',
        name: 'Coinbase Bonus',
        brand: 'Coinbase',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.coinbase.com/',
        eligibility_summary: 'Eligibility depends on jurisdiction, account status, and current Coinbase terms.',
        our_take: 'A mainstream exchange bonus, but volatility and fee drag must be part of the math.',
        vertical_fields: {
          risk: 'Crypto values are volatile and you can lose principal',
          insurance: 'Crypto assets are not FDIC-insured',
          jurisdiction: 'Availability varies by state and product',
          advice: 'Not investment advice'
        }
      },
      {
        id: 'kraken-bonus',
        name: 'Kraken Bonus',
        brand: 'Kraken',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.kraken.com/',
        eligibility_summary: 'Eligibility and product availability vary by jurisdiction and current terms.',
        our_take: 'A credible comparison target, especially when bonus value exceeds expected fees and spread.',
        vertical_fields: {
          risk: 'Crypto values are volatile and you can lose principal',
          insurance: 'Crypto assets are not FDIC-insured',
          jurisdiction: 'Availability varies by state and product',
          advice: 'Not investment advice'
        }
      },
      {
        id: 'gemini-bonus',
        name: 'Gemini Bonus',
        brand: 'Gemini',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.gemini.com/',
        eligibility_summary: 'Eligibility depends on state, verification, and current Gemini promotional terms.',
        our_take: 'Best evaluated for users who care about compliance posture and simple onboarding.',
        vertical_fields: {
          risk: 'Crypto values are volatile and you can lose principal',
          insurance: 'Crypto assets are not FDIC-insured',
          jurisdiction: 'Availability varies by state and product',
          advice: 'Not investment advice'
        }
      },
      {
        id: 'crypto-com-bonus',
        name: 'Crypto.com Bonus',
        brand: 'Crypto.com',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://crypto.com/',
        eligibility_summary: 'Bonus eligibility and product access depend on current Crypto.com terms and location.',
        our_take: 'A broad ecosystem offer where card, staking, and trading terms must be separated carefully.',
        vertical_fields: {
          risk: 'Crypto values are volatile and you can lose principal',
          insurance: 'Crypto assets are not FDIC-insured',
          jurisdiction: 'Availability varies by state and product',
          advice: 'Not investment advice'
        }
      },
      {
        id: 'binance-us-bonus',
        name: 'Binance.US Bonus',
        brand: 'Binance.US',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.binance.us/',
        eligibility_summary: 'Availability varies significantly by state and current platform terms.',
        our_take: 'A jurisdiction-sensitive offer that needs careful state and product eligibility checks.',
        vertical_fields: {
          risk: 'Crypto values are volatile and you can lose principal',
          insurance: 'Crypto assets are not FDIC-insured',
          jurisdiction: 'Availability varies by state and product',
          advice: 'Not investment advice'
        }
      }
    ]
  },
  {
    id: 'brokerage',
    name: 'Brokerage Bonuses',
    path: '/brokerage/',
    voice: 'Conservative, do your own research',
    tagline: 'Brokerage promos sorted by transfer requirements, lockups, and investing-risk disclosures.',
    summary: 'Compare signup and transfer bonuses without treating market exposure as guaranteed value.',
    compliancePack: ['FTC', 'InvestmentRisk', 'SIPC'],
    affiliateNetworks: ['Direct broker programs', 'FlexOffers'],
    primaryCta: 'Compare brokerage promos',
    bannedPhrases: ['guaranteed returns', 'free investing money', 'riskless portfolio'],
    offers: [
      {
        id: 'robinhood-brokerage',
        name: 'Robinhood Brokerage Bonus',
        brand: 'Robinhood',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://robinhood.com/',
        eligibility_summary: 'Eligibility depends on account type, transfers, and current Robinhood terms.',
        our_take: 'Simple onboarding, but users should separate the promo from investing decisions.',
        vertical_fields: {
          risk: 'Investing involves risk of loss',
          advice: 'Not investment advice',
          insurance: 'SIPC coverage is not protection against market losses',
          lockup: 'Review transfer and withdrawal restrictions'
        }
      },
      {
        id: 'webull-brokerage',
        name: 'Webull Bonus',
        brand: 'Webull',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.webull.com/',
        eligibility_summary: 'Bonus eligibility varies by deposit, transfer, and current offer terms.',
        our_take: 'Frequently promotional, but the expected value depends on exact reward mechanics.',
        vertical_fields: {
          risk: 'Investing involves risk of loss',
          advice: 'Not investment advice',
          insurance: 'SIPC coverage is not protection against market losses',
          lockup: 'Review transfer and withdrawal restrictions'
        }
      },
      {
        id: 'm1-finance-brokerage',
        name: 'M1 Finance Bonus',
        brand: 'M1 Finance',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://m1.com/',
        eligibility_summary: 'Promos depend on deposits, transfers, product eligibility, and current terms.',
        our_take: 'Better for users already interested in long-term allocation than quick bonus flipping.',
        vertical_fields: {
          risk: 'Investing involves risk of loss',
          advice: 'Not investment advice',
          insurance: 'SIPC coverage is not protection against market losses',
          lockup: 'Review transfer and withdrawal restrictions'
        }
      },
      {
        id: 'public-brokerage',
        name: 'Public Brokerage Bonus',
        brand: 'Public',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://public.com/',
        eligibility_summary: 'Bonus eligibility depends on account status and current Public terms.',
        our_take: 'A straightforward comparison candidate when the bonus terms are transparent.',
        vertical_fields: {
          risk: 'Investing involves risk of loss',
          advice: 'Not investment advice',
          insurance: 'SIPC coverage is not protection against market losses',
          lockup: 'Review transfer and withdrawal restrictions'
        }
      },
      {
        id: 'schwab-brokerage',
        name: 'Charles Schwab Bonus',
        brand: 'Charles Schwab',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.schwab.com/',
        eligibility_summary: 'Eligibility depends on account type, transfer amount, and current Schwab terms.',
        our_take: 'A more conservative brokerage target where transfer thresholds matter more than hype.',
        vertical_fields: {
          risk: 'Investing involves risk of loss',
          advice: 'Not investment advice',
          insurance: 'SIPC coverage is not protection against market losses',
          lockup: 'Review transfer and withdrawal restrictions'
        }
      }
    ]
  },
  {
    id: 'cashback',
    name: 'Cashback and Shopping',
    path: '/cashback/',
    voice: 'Friendly, mainstream-consumer',
    tagline: 'Shopping bonuses and cashback portals compared by payout threshold, exclusions, and stackability.',
    summary: 'Find low-friction shopping and cashback offers that can stack with cards, coupons, and portal promos.',
    compliancePack: ['FTC', 'CashbackAccuracy'],
    affiliateNetworks: ['Direct programs', 'Awin', 'ShareASale'],
    primaryCta: 'Compare cashback offers',
    bannedPhrases: ['guaranteed cashback', 'always best rate', 'free money'],
    offers: [
      {
        id: 'rakuten-cashback',
        name: 'Rakuten Cashback Bonus',
        brand: 'Rakuten',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.rakuten.com/',
        eligibility_summary: 'Cashback rates, welcome bonuses, and payout timing vary by current Rakuten terms.',
        our_take: 'A mainstream portal that is useful for stacking with credit-card rewards when rates are strong.',
        vertical_fields: {
          payout_method: 'Check current payout options',
          minimum_payout: 'Payout threshold and schedule apply',
          exclusions: 'Merchant exclusions and category limits may apply',
          stacking: 'Confirm coupon and portal stacking rules'
        }
      },
      {
        id: 'capital-one-shopping',
        name: 'Capital One Shopping',
        brand: 'Capital One Shopping',
        value: 'Rewards vary',
        monetization_status: 'pending',
        direct_url: 'https://capitaloneshopping.com/',
        eligibility_summary: 'Rewards and offers depend on merchant availability and current terms.',
        our_take: 'Useful as a price-watch and shopping-reward layer, not a guaranteed best-rate portal.',
        vertical_fields: {
          payout_method: 'Reward options may vary',
          minimum_payout: 'Check current redemption terms',
          exclusions: 'Merchant exclusions may apply',
          stacking: 'Confirm coupon and portal stacking rules'
        }
      },
      {
        id: 'ibotta-cashback',
        name: 'Ibotta Bonus',
        brand: 'Ibotta',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://home.ibotta.com/',
        eligibility_summary: 'Cashback depends on activated offers, receipt rules, and current Ibotta terms.',
        our_take: 'Best for grocery and household purchases where users can verify offers before checkout.',
        vertical_fields: {
          payout_method: 'Cash and gift-card options may vary',
          minimum_payout: 'Check current threshold',
          exclusions: 'Offer activation and receipt rules apply',
          stacking: 'Confirm store loyalty and coupon compatibility'
        }
      },
      {
        id: 'topcashback',
        name: 'TopCashback Bonus',
        brand: 'TopCashback',
        value: 'Promos vary',
        monetization_status: 'pending',
        direct_url: 'https://www.topcashback.com/',
        eligibility_summary: 'Cashback rates and payout timelines vary by merchant and current terms.',
        our_take: 'Worth checking before large purchases because portal rates can move quickly.',
        vertical_fields: {
          payout_method: 'Payout options may vary',
          minimum_payout: 'Check current payout terms',
          exclusions: 'Merchant exclusions and tracking rules apply',
          stacking: 'Confirm coupon and portal stacking rules'
        }
      },
      {
        id: 'paypal-honey',
        name: 'PayPal Honey Rewards',
        brand: 'Honey',
        value: 'Rewards vary',
        monetization_status: 'pending',
        direct_url: 'https://www.joinhoney.com/',
        eligibility_summary: 'Rewards and coupons depend on merchant availability and current Honey terms.',
        our_take: 'A useful browser-based layer for coupon discovery, with reward value treated as variable.',
        vertical_fields: {
          payout_method: 'Reward options may vary',
          minimum_payout: 'Check current redemption rules',
          exclusions: 'Merchant and coupon exclusions may apply',
          stacking: 'Confirm portal and coupon compatibility'
        }
      }
    ]
  }
];

const LAYOUT_VARIANTS = ['matrix', 'checklist', 'scorecard', 'brief'];

const supplementalOffers = {
  banks: [
    ['ally-bank-bonus', 'Ally Bank Bonus Tracker', 'Ally Bank', 'https://www.ally.com/bank/'],
    ['discover-bank-bonus', 'Discover Bank Bonus Tracker', 'Discover Bank', 'https://www.discover.com/online-banking/'],
    ['capital-one-360-bonus', 'Capital One 360 Bonus Tracker', 'Capital One', 'https://www.capitalone.com/bank/'],
    ['td-bank-checking-bonus', 'TD Bank Checking Bonus', 'TD Bank', 'https://www.td.com/us/en/personal-banking/checking-accounts'],
    ['truist-checking-bonus', 'Truist Checking Bonus', 'Truist', 'https://www.truist.com/checking'],
    ['us-bank-checking-bonus', 'U.S. Bank Checking Bonus', 'U.S. Bank', 'https://www.usbank.com/bank-accounts/checking-accounts.html'],
    ['pnc-checking-bonus', 'PNC Checking Bonus', 'PNC', 'https://www.pnc.com/en/personal-banking/banking/checking.html'],
    ['huntington-checking-bonus', 'Huntington Checking Bonus', 'Huntington', 'https://www.huntington.com/Personal/checking'],
    ['citizens-bank-bonus', 'Citizens Bank Bonus', 'Citizens Bank', 'https://www.citizensbank.com/checking/overview.aspx'],
    ['keybank-checking-bonus', 'KeyBank Checking Bonus', 'KeyBank', 'https://www.key.com/personal/checking/checking-accounts.html'],
    ['m-and-t-bank-bonus', 'M&T Bank Checking Bonus', 'M&T Bank', 'https://www3.mtb.com/personal-banking/checking'],
    ['regions-bank-bonus', 'Regions Bank Checking Bonus', 'Regions Bank', 'https://www.regions.com/personal-banking/checking'],
    ['fifth-third-bank-bonus', 'Fifth Third Checking Bonus', 'Fifth Third Bank', 'https://www.53.com/content/fifth-third/en/personal-banking/bank/checking-accounts.html'],
    ['bank-of-america-checking-bonus', 'Bank of America Checking Bonus', 'Bank of America', 'https://www.bankofamerica.com/deposits/checking/'],
    ['santander-checking-bonus', 'Santander Checking Bonus', 'Santander', 'https://www.santanderbank.com/personal/checking'],
    ['axos-bank-bonus', 'Axos Bank Bonus Tracker', 'Axos Bank', 'https://www.axosbank.com/Personal/Checking'],
    ['upgrade-rewards-checking-bonus', 'Upgrade Rewards Checking Bonus', 'Upgrade', 'https://www.upgrade.com/rewards-checking/'],
    ['current-banking-bonus', 'Current Banking Bonus', 'Current', 'https://current.com/'],
    ['varobank-bonus', 'Varo Bank Bonus Tracker', 'Varo Bank', 'https://www.varomoney.com/'],
    ['chime-banking-bonus', 'Chime Banking Bonus Tracker', 'Chime', 'https://www.chime.com/']
  ],
  'credit-cards': [
    ['amex-platinum-bonus', 'American Express Platinum Bonus', 'American Express', 'https://www.americanexpress.com/us/credit-cards/card/platinum/'],
    ['chase-freedom-flex-bonus', 'Chase Freedom Flex Bonus', 'Chase', 'https://creditcards.chase.com/cash-back-credit-cards/freedom/flex'],
    ['chase-freedom-unlimited-bonus', 'Chase Freedom Unlimited Bonus', 'Chase', 'https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited'],
    ['capital-one-quicksilver-bonus', 'Capital One Quicksilver Bonus', 'Capital One', 'https://www.capitalone.com/credit-cards/quicksilver/'],
    ['capital-one-savor-bonus', 'Capital One Savor Bonus', 'Capital One', 'https://www.capitalone.com/credit-cards/savor/'],
    ['citi-premier-bonus', 'Citi Strata Premier Bonus', 'Citi', 'https://www.citi.com/credit-cards/citi-strata-premier-credit-card'],
    ['citi-custom-cash-bonus', 'Citi Custom Cash Bonus', 'Citi', 'https://www.citi.com/credit-cards/citi-custom-cash-credit-card'],
    ['wells-fargo-active-cash-bonus', 'Wells Fargo Active Cash Bonus', 'Wells Fargo', 'https://creditcards.wellsfargo.com/active-cash-credit-card/'],
    ['wells-fargo-autograph-bonus', 'Wells Fargo Autograph Bonus', 'Wells Fargo', 'https://creditcards.wellsfargo.com/autograph-visa-credit-card/'],
    ['discover-it-cash-back-bonus', 'Discover it Cash Back Bonus', 'Discover', 'https://www.discover.com/credit-cards/cash-back/it-card.html'],
    ['bank-of-america-customized-cash-bonus', 'Bank of America Customized Cash Bonus', 'Bank of America', 'https://www.bankofamerica.com/credit-cards/products/cash-back-credit-card/'],
    ['us-bank-altitude-connect-bonus', 'U.S. Bank Altitude Connect Bonus', 'U.S. Bank', 'https://www.usbank.com/credit-cards/altitude-connect-visa-signature-credit-card.html'],
    ['us-bank-cash-plus-bonus', 'U.S. Bank Cash Plus Bonus', 'U.S. Bank', 'https://www.usbank.com/credit-cards/cash-plus-visa-signature-credit-card.html'],
    ['barclays-aviator-bonus', 'Barclays AAdvantage Aviator Bonus', 'Barclays', 'https://cards.barclaycardus.com/'],
    ['capital-one-spark-cash-bonus', 'Capital One Spark Cash Bonus', 'Capital One', 'https://www.capitalone.com/small-business/credit-cards/spark-cash/'],
    ['chase-ink-preferred-bonus', 'Chase Ink Business Preferred Bonus', 'Chase', 'https://creditcards.chase.com/business-credit-cards/ink/business-preferred'],
    ['amex-blue-cash-preferred-bonus', 'Amex Blue Cash Preferred Bonus', 'American Express', 'https://www.americanexpress.com/us/credit-cards/card/blue-cash-preferred/'],
    ['amex-green-card-bonus', 'American Express Green Card Bonus', 'American Express', 'https://www.americanexpress.com/us/credit-cards/card/green/'],
    ['bilt-mastercard-bonus', 'Bilt Mastercard Bonus Tracker', 'Bilt', 'https://www.biltrewards.com/card'],
    ['synchrony-premier-bonus', 'Synchrony Premier World Mastercard Bonus', 'Synchrony', 'https://www.synchronybank.com/creditcard/']
  ],
  sportsbooks: [
    ['espn-bet-sportsbook', 'ESPN BET Promo', 'ESPN BET', 'https://espnbet.com/'],
    ['fanatics-sportsbook', 'Fanatics Sportsbook Promo', 'Fanatics', 'https://sportsbook.fanatics.com/'],
    ['hard-rock-bet', 'Hard Rock Bet Promo', 'Hard Rock Bet', 'https://hardrock.bet/'],
    ['bet365-sportsbook', 'bet365 Sportsbook Promo', 'bet365', 'https://www.bet365.com/'],
    ['betway-sportsbook', 'Betway Sportsbook Promo', 'Betway', 'https://betway.com/'],
    ['pointsbet-sportsbook', 'PointsBet Sportsbook Promo', 'PointsBet', 'https://pointsbet.com/'],
    ['circa-sportsbook', 'Circa Sports Promo', 'Circa Sports', 'https://www.circasports.com/'],
    ['betparx-sportsbook', 'betPARX Sportsbook Promo', 'betPARX', 'https://betparx.com/'],
    ['betfred-sportsbook', 'Betfred Sportsbook Promo', 'Betfred', 'https://www.betfredsports.com/'],
    ['tipico-sportsbook', 'Tipico Sportsbook Promo', 'Tipico', 'https://www.tipico.com/us/'],
    ['unibet-sportsbook', 'Unibet Sportsbook Promo', 'Unibet', 'https://www.unibet.com/'],
    ['bally-bet-sportsbook', 'Bally Bet Sportsbook Promo', 'Bally Bet', 'https://www.ballybet.com/'],
    ['betopenly-sportsbook', 'BetOpenly Promo', 'BetOpenly', 'https://www.betopenly.com/'],
    ['fliff-social-sportsbook', 'Fliff Promo', 'Fliff', 'https://www.getfliff.com/'],
    ['prizepicks-promo', 'PrizePicks Promo', 'PrizePicks', 'https://www.prizepicks.com/'],
    ['underdog-fantasy-promo', 'Underdog Fantasy Promo', 'Underdog Fantasy', 'https://underdogfantasy.com/'],
    ['sleeper-picks-promo', 'Sleeper Picks Promo', 'Sleeper', 'https://sleeper.com/'],
    ['betr-sportsbook', 'Betr Sportsbook Promo', 'Betr', 'https://www.betr.app/'],
    ['prophet-exchange-promo', 'Prophet Exchange Promo', 'Prophet Exchange', 'https://www.prophetexchange.com/'],
    ['mojo-sportsbook-promo', 'Mojo Sportsbook Promo', 'Mojo', 'https://www.mojo.com/']
  ],
  sweepstakes: [
    ['zula-sweeps', 'Zula Casino Sweepstakes', 'Zula Casino', 'https://beatthespin.com/reviews/zula/'],
    ['crown-coins-sweeps', 'Crown Coins Sweepstakes', 'Crown Coins', 'https://beatthespin.com/reviews/crown-coins/'],
    ['fortune-wins-sweeps', 'Fortune Wins Sweepstakes', 'Fortune Wins', 'https://beatthespin.com/reviews/fortune-wins/'],
    ['sportzino-sweeps', 'Sportzino Sweepstakes', 'Sportzino', 'https://beatthespin.com/reviews/sportzino/'],
    ['spree-sweeps', 'Spree Sweepstakes', 'Spree', 'https://beatthespin.com/reviews/spree/'],
    ['real-prize-sweeps', 'Real Prize Sweepstakes', 'Real Prize', 'https://beatthespin.com/reviews/real-prize/'],
    ['chanced-sweeps', 'Chanced Sweepstakes', 'Chanced', 'https://beatthespin.com/reviews/chanced/'],
    ['jackpota-sweeps', 'Jackpota Sweepstakes', 'Jackpota', 'https://beatthespin.com/reviews/jackpota/'],
    ['yay-casino-sweeps', 'Yay Casino Sweepstakes', 'Yay Casino', 'https://beatthespin.com/reviews/yay-casino/'],
    ['modo-sweeps', 'Modo Sweepstakes', 'Modo', 'https://beatthespin.com/reviews/modo/'],
    ['funrize-sweeps', 'Funrize Sweepstakes', 'Funrize', 'https://beatthespin.com/reviews/funrize/'],
    ['play-fame-sweeps', 'PlayFame Sweepstakes', 'PlayFame', 'https://beatthespin.com/reviews/play-fame/'],
    ['mega-bonanza-sweeps', 'Mega Bonanza Sweepstakes', 'Mega Bonanza', 'https://beatthespin.com/reviews/mega-bonanza/'],
    ['spin-blitz-sweeps', 'Spin Blitz Sweepstakes', 'Spin Blitz', 'https://beatthespin.com/reviews/spin-blitz/'],
    ['sweep-jungle-sweeps', 'Sweep Jungle Sweepstakes', 'Sweep Jungle', 'https://beatthespin.com/reviews/sweep-jungle/'],
    ['lonestar-casino-sweeps', 'Lonestar Casino Sweepstakes', 'Lonestar Casino', 'https://beatthespin.com/reviews/lonestar-casino/'],
    ['american-luck-sweeps', 'American Luck Sweepstakes', 'American Luck', 'https://beatthespin.com/reviews/american-luck/'],
    ['luck-party-sweeps', 'Luck Party Sweepstakes', 'Luck Party', 'https://beatthespin.com/reviews/luck-party/'],
    ['sidepot-sweeps', 'Sidepot Sweepstakes', 'Sidepot', 'https://beatthespin.com/reviews/sidepot/'],
    ['gainz-sweeps', 'Gainz Sweepstakes', 'Gainz', 'https://beatthespin.com/reviews/gainz/']
  ],
  offerwalls: [
    ['scrambly-gpt', 'Scrambly Rewards Offer', 'Scrambly', 'https://scrambly.io/'],
    ['rewarded-play-gpt', 'Rewarded Play Offer', 'Rewarded Play', 'https://www.rewardedplay.com/'],
    ['fetch-rewards-bonus', 'Fetch Rewards Bonus', 'Fetch', 'https://fetch.com/'],
    ['upside-cashback-bonus', 'Upside Bonus', 'Upside', 'https://www.upside.com/'],
    ['mypoints-gpt', 'MyPoints Bonus', 'MyPoints', 'https://www.mypoints.com/'],
    ['branded-surveys-gpt', 'Branded Surveys Bonus', 'Branded Surveys', 'https://surveys.gobranded.com/'],
    ['survey-junkie-gpt', 'Survey Junkie Bonus', 'Survey Junkie', 'https://www.surveyjunkie.com/'],
    ['influencer-review-gpt', 'Product Testing USA Bonus Tracker', 'Product Testing USA', 'https://producttestingusa.com/'],
    ['qmee-gpt', 'Qmee Bonus Tracker', 'Qmee', 'https://www.qmee.com/'],
    ['prime-opinion-gpt', 'Prime Opinion Bonus', 'Prime Opinion', 'https://primeopinion.com/'],
    ['paidviewpoint-gpt', 'PaidViewpoint Bonus', 'PaidViewpoint', 'https://paidviewpoint.com/'],
    ['yougov-gpt', 'YouGov Rewards', 'YouGov', 'https://yougov.com/'],
    ['opinion-outpost-gpt', 'Opinion Outpost Rewards', 'Opinion Outpost', 'https://www.opinionoutpost.com/'],
    ['attapoll-gpt', 'AttaPoll Bonus', 'AttaPoll', 'https://www.attapoll.com/'],
    ['prolific-gpt', 'Prolific Rewards', 'Prolific', 'https://www.prolific.com/'],
    ['clickworker-gpt', 'Clickworker Bonus Tracker', 'Clickworker', 'https://www.clickworker.com/'],
    ['remotasks-gpt', 'Remotasks Bonus Tracker', 'Remotasks', 'https://www.remotasks.com/'],
    ['telus-international-ai-gpt', 'TELUS Digital AI Community Rewards', 'TELUS Digital', 'https://www.telusdigital.com/careers/ai-community'],
    ['appkarma-gpt', 'AppKarma Rewards', 'AppKarma', 'https://www.appkarma.io/'],
    ['cashgiraffe-gpt', 'Cash Giraffe Rewards', 'Cash Giraffe', 'https://cashgiraffe.app/']
  ],
  crypto: [
    ['etoro-crypto-bonus', 'eToro Crypto Bonus Tracker', 'eToro', 'https://www.etoro.com/'],
    ['bitstamp-bonus', 'Bitstamp Bonus Tracker', 'Bitstamp', 'https://www.bitstamp.net/'],
    ['okcoin-bonus', 'Okcoin Bonus Tracker', 'Okcoin', 'https://www.okcoin.com/'],
    ['bitflyer-bonus', 'bitFlyer Bonus Tracker', 'bitFlyer', 'https://bitflyer.com/'],
    ['robinhood-crypto-bonus', 'Robinhood Crypto Bonus', 'Robinhood', 'https://robinhood.com/us/en/about/crypto/'],
    ['paypal-crypto-bonus', 'PayPal Crypto Bonus Tracker', 'PayPal', 'https://www.paypal.com/us/digital-wallet/manage-money/crypto'],
    ['sofi-crypto-watchlist', 'SoFi Crypto Promo Watchlist', 'SoFi', 'https://www.sofi.com/invest/'],
    ['uphold-crypto-bonus', 'Uphold Bonus Tracker', 'Uphold', 'https://uphold.com/'],
    ['bitmart-bonus', 'BitMart Bonus Tracker', 'BitMart', 'https://www.bitmart.com/'],
    ['kucoin-bonus', 'KuCoin Bonus Tracker', 'KuCoin', 'https://www.kucoin.com/'],
    ['bybit-bonus', 'Bybit Bonus Tracker', 'Bybit', 'https://www.bybit.com/'],
    ['bitget-bonus', 'Bitget Bonus Tracker', 'Bitget', 'https://www.bitget.com/'],
    ['crypto-com-exchange-bonus', 'Crypto.com Exchange Bonus', 'Crypto.com', 'https://crypto.com/exchange'],
    ['coinlist-bonus', 'CoinList Bonus Tracker', 'CoinList', 'https://coinlist.co/'],
    ['river-bitcoin-bonus', 'River Bitcoin Bonus Tracker', 'River', 'https://river.com/'],
    ['strike-bitcoin-bonus', 'Strike Bitcoin Bonus Tracker', 'Strike', 'https://strike.me/'],
    ['swan-bitcoin-bonus', 'Swan Bitcoin Bonus Tracker', 'Swan Bitcoin', 'https://www.swanbitcoin.com/'],
    ['cash-app-bitcoin-bonus', 'Cash App Bitcoin Bonus Tracker', 'Cash App', 'https://cash.app/bitcoin'],
    ['blockfi-alternatives-bonus', 'Crypto Bonus Alternatives After BlockFi', 'Crypto Platforms', 'https://bonusbandit.win/crypto/'],
    ['ledger-market-bonus', 'Ledger Market Bonus Tracker', 'Ledger', 'https://www.ledger.com/']
  ],
  brokerage: [
    ['fidelity-brokerage-bonus', 'Fidelity Brokerage Bonus', 'Fidelity', 'https://www.fidelity.com/trading/the-fidelity-account'],
    ['etrade-brokerage-bonus', 'E*TRADE Brokerage Bonus', 'E*TRADE', 'https://us.etrade.com/what-we-offer/our-accounts/brokerage-account'],
    ['interactive-brokers-bonus', 'Interactive Brokers Bonus', 'Interactive Brokers', 'https://www.interactivebrokers.com/'],
    ['tastytrade-brokerage-bonus', 'tastytrade Bonus', 'tastytrade', 'https://tastytrade.com/'],
    ['ally-invest-bonus', 'Ally Invest Bonus', 'Ally Invest', 'https://www.ally.com/invest/'],
    ['merrill-edge-bonus', 'Merrill Edge Bonus', 'Merrill Edge', 'https://www.merrilledge.com/'],
    ['jpmorgan-self-directed-bonus', 'J.P. Morgan Self-Directed Investing Bonus', 'J.P. Morgan', 'https://www.chase.com/personal/investments/online-investing'],
    ['vanguard-brokerage-bonus', 'Vanguard Brokerage Bonus Tracker', 'Vanguard', 'https://investor.vanguard.com/accounts-plans/brokerage-accounts'],
    ['firstrade-brokerage-bonus', 'Firstrade Bonus', 'Firstrade', 'https://www.firstrade.com/'],
    ['tradestation-brokerage-bonus', 'TradeStation Bonus', 'TradeStation', 'https://www.tradestation.com/'],
    ['moomoo-brokerage-bonus', 'Moomoo Bonus', 'Moomoo', 'https://www.moomoo.com/us'],
    ['sofi-invest-bonus', 'SoFi Invest Bonus', 'SoFi', 'https://www.sofi.com/invest/'],
    ['acorns-invest-bonus', 'Acorns Bonus', 'Acorns', 'https://www.acorns.com/'],
    ['stash-invest-bonus', 'Stash Bonus', 'Stash', 'https://www.stash.com/'],
    ['betterment-bonus', 'Betterment Bonus', 'Betterment', 'https://www.betterment.com/'],
    ['wealthfront-bonus', 'Wealthfront Bonus', 'Wealthfront', 'https://www.wealthfront.com/'],
    ['empower-investing-bonus', 'Empower Investing Bonus', 'Empower', 'https://www.empower.com/'],
    ['stockpile-brokerage-bonus', 'Stockpile Bonus', 'Stockpile', 'https://www.stockpile.com/'],
    ['tradier-brokerage-bonus', 'Tradier Bonus', 'Tradier', 'https://tradier.com/'],
    ['lightspeed-brokerage-bonus', 'Lightspeed Bonus', 'Lightspeed', 'https://www.lightspeed.com/']
  ],
  cashback: [
    ['retailmenot-cashback', 'RetailMeNot Cashback Bonus', 'RetailMeNot', 'https://www.retailmenot.com/'],
    ['couponcabin-cashback', 'CouponCabin Cashback Bonus', 'CouponCabin', 'https://www.couponcabin.com/'],
    ['dosh-cashback', 'Dosh Cashback Bonus', 'Dosh', 'https://www.dosh.com/'],
    ['be-frugal-cashback', 'BeFrugal Cashback Bonus', 'BeFrugal', 'https://www.befrugal.com/'],
    ['shopkick-cashback', 'Shopkick Rewards Bonus', 'Shopkick', 'https://www.shopkick.com/'],
    ['drop-rewards-cashback', 'Drop Rewards Bonus', 'Drop', 'https://www.joindrop.com/'],
    ['receipt-hog-cashback', 'Receipt Hog Rewards', 'Receipt Hog', 'https://www.receipthog.com/'],
    ['checkout-51-cashback', 'Checkout 51 Cashback', 'Checkout 51', 'https://www.checkout51.com/'],
    ['fluz-cashback', 'Fluz Cashback Bonus', 'Fluz', 'https://fluz.app/'],
    ['slickdeals-rewards', 'Slickdeals Rewards Tracker', 'Slickdeals', 'https://slickdeals.net/'],
    ['shopmium-cashback', 'Shopmium Cashback', 'Shopmium', 'https://www.shopmium.com/us/'],
    ['coupert-cashback', 'Coupert Cashback', 'Coupert', 'https://www.coupert.com/'],
    ['giving-assistant-cashback', 'Giving Assistant Cashback', 'Giving Assistant', 'https://givingassistant.org/'],
    ['simplycodes-cashback', 'SimplyCodes Rewards Tracker', 'SimplyCodes', 'https://simplycodes.com/'],
    ['capital-one-offers-cashback', 'Capital One Offers Tracker', 'Capital One Offers', 'https://www.capitalone.com/learn-grow/more-than-money/capital-one-offers/'],
    ['chase-offers-cashback', 'Chase Offers Tracker', 'Chase Offers', 'https://www.chase.com/personal/merchant-offers'],
    ['amex-offers-cashback', 'Amex Offers Tracker', 'Amex Offers', 'https://www.americanexpress.com/us/credit-cards/features-benefits/offers/'],
    ['citi-merchant-offers-cashback', 'Citi Merchant Offers Tracker', 'Citi Merchant Offers', 'https://www.citi.com/credit-cards/credit-card-offers'],
    ['wells-fargo-deals-cashback', 'Wells Fargo Deals Tracker', 'Wells Fargo Deals', 'https://www.wellsfargo.com/go-far-rewards/'],
    ['cash-app-offers-cashback', 'Cash App Offers Tracker', 'Cash App', 'https://cash.app/']
  ]
};

function verticalFieldDefaults(vertical) {
  const defaults = {
    banks: {
      deposit_required: 'Check current direct-deposit, balance, or activity rules',
      hold_period: 'Keep the account open through the stated bonus window',
      fees: 'Monthly fees and waiver paths may apply',
      clawback: 'Review early-closure and bonus reversal rules'
    },
    'credit-cards': {
      spend_threshold: 'Issuer-stated spend requirement may apply',
      annual_fee: 'Review annual fee and statement-credit offsets',
      apr: 'See issuer for current APR and full rates and fees',
      credit_profile: 'Approval and welcome-offer eligibility vary'
    },
    sportsbooks: {
      age: '21+ where required',
      state_status: 'Legal availability varies by state',
      rg: 'Gambling problem? Call 1-800-GAMBLER or visit ncpgambling.org',
      terms_age: 'Verify within 7 days of publishing'
    },
    sweepstakes: {
      age: '18+/21+ depending on state and operator terms',
      purchase: 'No purchase necessary',
      state_status: 'State restrictions apply',
      bts_review: 'Use BeatTheSpin for operator-level review depth'
    },
    offerwalls: {
      payout_method: 'Cash, gift card, or platform rewards may vary',
      minimum_cashout: 'Check current minimum payout',
      payout_time: 'Advertiser validation can delay crediting',
      earnings_note: 'Earnings vary and are not guaranteed'
    },
    crypto: {
      risk: 'Crypto values are volatile and you can lose principal',
      insurance: 'Crypto assets are not FDIC-insured',
      jurisdiction: 'Availability varies by state and product',
      advice: 'Not investment advice'
    },
    brokerage: {
      risk: 'Investing involves risk of loss',
      advice: 'Not investment advice',
      insurance: 'SIPC coverage is not protection against market losses',
      lockup: 'Review transfer and withdrawal restrictions'
    },
    cashback: {
      payout_method: 'Reward and payout options may vary',
      minimum_payout: 'Check current redemption threshold',
      exclusions: 'Merchant exclusions and tracking rules may apply',
      stacking: 'Confirm coupon, card, and portal stacking rules'
    }
  };
  return defaults[vertical.id] || {};
}

function buildSupplementalOffer(vertical, tuple, index) {
  const [id, name, brand, directUrl] = tuple;
  return {
    id,
    name,
    brand,
    value: 'Promos vary',
    monetization_status: 'pending',
    direct_url: directUrl,
    target_keyword: `${brand} bonus`,
    content_angle: `Compare ${brand} against other ${vertical.name.toLowerCase()} before acting on a current public offer.`,
    screenshot_note: `Capture the public ${brand} terms page before this offer is moved to affiliate_active.`,
    eligibility_summary: `Eligibility, location, account status, and promotional value depend on the current ${brand} terms.`,
    our_take: `${brand} belongs in the ${vertical.name.toLowerCase()} queue because users search for its bonus terms, but Bonus Bandit treats the page as pending until the current source terms are rechecked.`,
    vertical_fields: verticalFieldDefaults(vertical),
    layout_variant: LAYOUT_VARIANTS[index % LAYOUT_VARIANTS.length]
  };
}

for (const vertical of verticals) {
  const supplemental = (supplementalOffers[vertical.id] || []).map((tuple, index) => buildSupplementalOffer(vertical, tuple, index));
  vertical.offers = [...vertical.offers, ...supplemental].map((offer, index) => ({
    ...offer,
    target_keyword: offer.target_keyword || `${offer.brand} bonus`,
    content_angle: offer.content_angle || `Compare ${offer.brand} inside the ${vertical.name.toLowerCase()} stack before relying on the headline offer.`,
    screenshot_note: offer.screenshot_note || `Capture the public ${offer.brand} terms page during the next human QA pass.`,
    layout_variant: offer.layout_variant || LAYOUT_VARIANTS[index % LAYOUT_VARIANTS.length]
  }));
}

module.exports = { LAST_VERIFIED, verticals };
