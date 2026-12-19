const fmt = n => new Intl.NumberFormat('en-IE', {style: 'currency', currency: 'EUR'}).format(Number.isFinite(n) ? n : 0);
    const $ = id => document.getElementById(id);

    function calc() {
      const income = +$('income').value || 0,
            costs = +$('costs').value || 0,
            extra = +$('extra').value || 0,
            hours = +$('hours').value || 0,
            revenue = income + costs + extra;
      $('rate').textContent = fmt(hours ? revenue / hours : 0);
      $('revenue').textContent = 'Annual revenue needed (excl. VAT): ' + fmt(revenue);
    }

    ['income', 'costs', 'extra', 'hours'].forEach(id => $(id).addEventListener('input', calc));
    calc();
