const fmt = n => new Intl.NumberFormat('en-IE', {style: 'currency', currency: 'EUR'}).format(Number.isFinite(n) ? n : 0);
    const $ = id => document.getElementById(id);

    function calc() {
      const a = +$('amount').value || 0,
            r = (+$('vat').value || 0) / 100,
            add = $('mode').value === 'add',
            base = add ? a : a / (1 + r),
            v = add ? a * r : a - base,
            total = add ? a + v : base;
      $('vatlabel').textContent = add ? 'Total including VAT' : 'Amount excluding VAT';
      $('vatresult').textContent = fmt(total);
      $('vatsub').textContent = 'VAT amount: ' + fmt(v);
    }

    ['mode', 'amount', 'vat'].forEach(id => $(id).addEventListener('input', calc));
    calc();
