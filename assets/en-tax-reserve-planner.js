const fmt = n => new Intl.NumberFormat('en-IE', {style: 'currency', currency: 'EUR'}).format(Number.isFinite(n) ? n : 0);
    const $ = id => document.getElementById(id);

    function calc() {
      const p = +$('profit').value || 0,
            pct = Math.min(100, Math.max(0, +$('pct').value || 0)),
            v = p * pct / 100;
      $('reserve').textContent = fmt(v);
      $('remain').textContent = 'Remaining: ' + fmt(p - v);
    }

    ['profit', 'pct'].forEach(id => $(id).addEventListener('input', calc));
    calc();
