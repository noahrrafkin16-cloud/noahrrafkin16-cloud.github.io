// ===== HAMBURGER MENU =====
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== SMOOTH SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== EMAIL FORM =====
  var emailForms = document.querySelectorAll('.email-form');
  emailForms.forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var successMsg = form.nextElementSibling;
      if (input && input.value) {
        form.style.display = 'none';
        if (successMsg && successMsg.classList.contains('email-success')) {
          successMsg.classList.add('show');
        }
      }
    });
  });

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var item = this.parentElement;
      var isActive = item.classList.contains('active');

      // Close all
      item.closest('.faq-section').querySelectorAll('.faq-item').forEach(function(faq) {
        faq.classList.remove('active');
      });

      // Open clicked if it wasn't already open
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ===== CALCULATOR: FREE BET =====
  var fbCalcForm = document.getElementById('fb-calc');
  if (fbCalcForm) {
    var betTypeToggles = document.querySelectorAll('.bet-type-toggle');
    var betType = 'free'; // 'free' or 'risk-free'

    betTypeToggles.forEach(function(btn) {
      btn.addEventListener('click', function() {
        betTypeToggles.forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');
        betType = this.dataset.type;
        calculateFreeBet();
      });
    });

    function americanToDecimal(american) {
      american = parseFloat(american);
      if (isNaN(american)) return 0;
      if (american > 0) return (american / 100) + 1;
      return (100 / Math.abs(american)) + 1;
    }

    function calculateFreeBet() {
      var fbAmount = parseFloat(document.getElementById('fb-amount').value) || 0;
      var backOddsAm = document.getElementById('fb-back-odds').value;
      var layOddsAm = document.getElementById('fb-lay-odds').value;
      var commission = 0; // simplified, no exchange

      var backDec = americanToDecimal(backOddsAm);
      var layDec = americanToDecimal(layOddsAm);

      if (fbAmount <= 0 || backDec <= 1 || layDec <= 1) {
        document.getElementById('fb-results').style.display = 'none';
        return;
      }

      var layStake, profit, qualLoss, convRate;

      if (betType === 'free') {
        // Free bet (stake not returned)
        layStake = ((backDec - 1) * fbAmount) / (layDec - 1 - commission);
        var backProfit = (backDec - 1) * fbAmount; // if back wins (no stake return)
        var layLiability = (layDec - 1) * layStake;
        // If back wins: profit = backProfit - layLiability
        // If lay wins: profit = layStake (minus commission)
        profit = layStake - 0; // if lay wins (back loses, free bet lost but no cost)
        // More precisely:
        // Back wins scenario: (backDec-1)*fbAmount - (layDec-1)*layStake = profit_back
        // Lay wins scenario: layStake = profit_lay
        var profitBackWins = (backDec - 1) * fbAmount - (layDec - 1) * layStake;
        var profitLayWins = layStake;
        // These should be approximately equal
        profit = Math.min(profitBackWins, profitLayWins);
        qualLoss = 0;
        convRate = (profit / fbAmount) * 100;
      } else {
        // Risk-free bet (stake returned if wins)
        layStake = (backDec * fbAmount) / (layDec - commission);
        var profitBackWins2 = (backDec * fbAmount) - layStake * layDec;
        var profitLayWins2 = layStake - fbAmount;
        profit = Math.min(profitBackWins2, profitLayWins2);
        qualLoss = 0;
        convRate = (profit / fbAmount) * 100;
      }

      document.getElementById('fb-lay-stake').textContent = '$' + layStake.toFixed(2);
      document.getElementById('fb-profit').textContent = '+$' + profit.toFixed(2);
      document.getElementById('fb-conv-rate').textContent = convRate.toFixed(1) + '%';

      // Show math
      var mathEl = document.getElementById('fb-math');
      if (mathEl) {
        if (betType === 'free') {
          mathEl.innerHTML =
            'Back Odds (Decimal): ' + backDec.toFixed(3) + '<br>' +
            'Lay Odds (Decimal): ' + layDec.toFixed(3) + '<br>' +
            'Lay Stake = (Back Odds - 1) x Free Bet / (Lay Odds - 1)<br>' +
            'Lay Stake = (' + backDec.toFixed(3) + ' - 1) x $' + fbAmount.toFixed(2) + ' / (' + layDec.toFixed(3) + ' - 1)<br>' +
            'Lay Stake = $' + layStake.toFixed(2) + '<br><br>' +
            'If back wins: +$' + ((backDec - 1) * fbAmount).toFixed(2) + ' - $' + ((layDec - 1) * layStake).toFixed(2) + ' = +$' + profitBackWins.toFixed(2) + '<br>' +
            'If lay wins: +$' + layStake.toFixed(2) + ' (free bet lost, no cost)<br>' +
            'Guaranteed Profit: +$' + profit.toFixed(2);
        } else {
          mathEl.innerHTML =
            'Back Odds (Decimal): ' + backDec.toFixed(3) + '<br>' +
            'Lay Odds (Decimal): ' + layDec.toFixed(3) + '<br>' +
            'Lay Stake = Back Odds x Bet Amount / Lay Odds<br>' +
            'Lay Stake = ' + backDec.toFixed(3) + ' x $' + fbAmount.toFixed(2) + ' / ' + layDec.toFixed(3) + '<br>' +
            'Lay Stake = $' + layStake.toFixed(2) + '<br><br>' +
            'If back wins: +$' + (backDec * fbAmount).toFixed(2) + ' - $' + (layStake * layDec).toFixed(2) + ' = +$' + profitBackWins2.toFixed(2) + '<br>' +
            'If lay wins: +$' + layStake.toFixed(2) + ' - $' + fbAmount.toFixed(2) + ' = +$' + profitLayWins2.toFixed(2) + '<br>' +
            'Guaranteed Profit: +$' + profit.toFixed(2);
        }
      }

      document.getElementById('fb-results').style.display = 'block';
    }

    document.getElementById('fb-amount').addEventListener('input', calculateFreeBet);
    document.getElementById('fb-back-odds').addEventListener('input', calculateFreeBet);
    document.getElementById('fb-lay-odds').addEventListener('input', calculateFreeBet);
  }

  // ===== CALCULATOR: EV =====
  var evCalcForm = document.getElementById('ev-calc');
  if (evCalcForm) {
    var houseEdges = {
      'slots': 4,
      'blackjack': 0.5,
      'roulette': 5.26,
      'video-poker': 1,
      'baccarat': 1.06
    };

    var gameSelect = document.getElementById('ev-game');
    var customEdge = document.getElementById('ev-custom-edge');

    if (gameSelect) {
      gameSelect.addEventListener('change', function() {
        if (this.value === 'custom') {
          customEdge.style.display = 'block';
        } else {
          customEdge.style.display = 'none';
          calculateEV();
        }
      });
    }

    function calculateEV() {
      var bonusAmt = parseFloat(document.getElementById('ev-bonus').value) || 0;
      var wagerMult = parseFloat(document.getElementById('ev-wager').value) || 0;
      var game = gameSelect ? gameSelect.value : 'slots';
      var edge;

      if (game === 'custom') {
        edge = parseFloat(customEdge.value) || 0;
      } else {
        edge = houseEdges[game] || 4;
      }

      if (bonusAmt <= 0 || wagerMult <= 0) {
        document.getElementById('ev-results').style.display = 'none';
        return;
      }

      var totalWager = bonusAmt * wagerMult;
      var expectedLoss = totalWager * (edge / 100);
      var ev = bonusAmt - expectedLoss;

      document.getElementById('ev-total-wager').textContent = '$' + totalWager.toFixed(2);
      document.getElementById('ev-expected-loss').textContent = '-$' + expectedLoss.toFixed(2);

      var evEl = document.getElementById('ev-value');
      evEl.textContent = (ev >= 0 ? '+' : '') + '$' + ev.toFixed(2);
      evEl.className = 'cr-value big ' + (ev >= 0 ? 'green' : 'red');

      var verdict = document.getElementById('ev-verdict');
      if (ev >= 0) {
        verdict.textContent = '+EV — TAKE IT';
        verdict.className = 'calc-verdict positive';
      } else {
        verdict.textContent = '-EV — WALK AWAY';
        verdict.className = 'calc-verdict negative';
      }

      // Math breakdown
      var mathEl = document.getElementById('ev-math');
      if (mathEl) {
        mathEl.innerHTML =
          'Bonus Amount: $' + bonusAmt.toFixed(2) + '<br>' +
          'Wagering Requirement: ' + wagerMult + 'x<br>' +
          'Total Wagering: $' + bonusAmt.toFixed(2) + ' x ' + wagerMult + ' = $' + totalWager.toFixed(2) + '<br>' +
          'House Edge (' + (game === 'custom' ? 'Custom' : game.charAt(0).toUpperCase() + game.slice(1).replace('-', ' ')) + '): ' + edge + '%<br>' +
          'Expected Loss: $' + totalWager.toFixed(2) + ' x ' + edge + '% = $' + expectedLoss.toFixed(2) + '<br><br>' +
          'EV = Bonus - Expected Loss<br>' +
          'EV = $' + bonusAmt.toFixed(2) + ' - $' + expectedLoss.toFixed(2) + ' = ' + (ev >= 0 ? '+' : '') + '$' + ev.toFixed(2);
      }

      document.getElementById('ev-results').style.display = 'block';
    }

    document.getElementById('ev-bonus').addEventListener('input', calculateEV);
    document.getElementById('ev-wager').addEventListener('input', calculateEV);
    if (gameSelect) gameSelect.addEventListener('change', calculateEV);
    if (customEdge) customEdge.addEventListener('input', calculateEV);
  }
});
