
const EN = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');

const pref = (k, d) => {
  try {
    return localStorage.getItem(k) || d;
  } catch (e) {
    return d;
  }
};

window.intl = {
  cur: () => EN() ? pref('srcCurrency', 'USD') : 'EUR',
  unit: () => EN() ? pref('srcUnit', 'km') : 'km',

  select(key, label, opts, value) {
    const d = document.createElement('div');
    d.className = 'field';
    const id = 'intl-' + key;

    d.innerHTML =
      '<label for="' + id + '">' + label + '</label>' +
      '<select id="' + id + '">' +
      opts.map(o => '<option value="' + o[0] + '">' + o[1] + '</option>').join('') +
      '</select>';

    const s = d.querySelector('select');
    s.value = value;

    s.addEventListener('change', () => {
      try {
        localStorage.setItem(key, s.value);
      } catch (e) {}
    });

    return d;
  },

  currency() {
    return this.select(
      'srcCurrency',
      'Currency',
      ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'CHF', 'INR'].map(c => [c, c]),
      this.cur()
    );
  },

  units() {
    return this.select(
      'srcUnit',
      'Distance unit',
      [['km', 'Kilometres'], ['mi', 'Miles']],
      this.unit()
    );
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const lang = (document.documentElement.lang || 'nl').toLowerCase().startsWith('en')
    ? 'en'
    : 'nl';

  const locale = lang === 'en' ? 'en-US' : 'nl-NL';

  const T = {
    nl: {
      emailLabel: 'E-mail',
      buy: 'Bekijk en koop via Gumroad',
      soon: 'Binnenkort beschikbaar',

      biz: {
        naam: 'Naam',
        adres: 'Adres',
        kvk: 'KVK-nummer',
        btw: 'Btw-identificatienummer',
        telefoon: 'Telefoon'
      },

      perHour: ' per uur',

      hourly: 'Indicatief benodigd tarief vóór eventuele persoonlijke inkomstenbelasting. Controleer ook je markt, btw en overige verplichtingen.',

      vat: (ex, v, inc) =>
        'Bedrag exclusief btw: ' + ex +
        ' · Btw: ' + v +
        ' · Inclusief btw: ' + inc,

      reserve: p =>
        'Indicatieve reserve op basis van het door jou gekozen percentage (' + p + '%).',

      profit: (m, u) =>
        'Marge: ' + m + ' · Per eenheid: ' + u,

      cashflow: (s, i, e, t) =>
        'Verwacht eindsaldo: beginsaldo ' + s +
        ' + inkomsten ' + i +
        ' − uitgaven ' + e +
        ' − reservering ' + t + '.',

      sales: ' verkopen',
      na: 'Niet berekenbaar',

      breakeven: (m, r) =>
        'Bijdrage per verkoop: ' + m +
        '. Omzet op break-even: ' + r + '.',

      util: (b, t) =>
        'Declarabele uren: ' + b + ' van ' + t + ' beschikbare uren.',

      selling: (p, d) =>
        'Verkoopprijs bij ' + p +
        '% brutomarge. Verschil met kostprijs: ' + d + '.',

      mileage: (k, r) =>
        k + ' km × ' + r +
        ' per kilometer. Controleer welk tarief voor jouw situatie geldt.',

      personnel: p =>
        'Indicatieve totale werkgeverskosten per maand, uitgaande van ' +
        p + '% extra werkgeverslasten.'
    },

    en: {
      emailLabel: 'Email',
      buy: 'View and buy on Gumroad',
      soon: 'Coming soon',

      biz: {
        naam: 'Name',
        adres: 'Address',
        kvk: 'Chamber of Commerce (KVK) number',
        btw: 'VAT identification number',
        telefoon: 'Phone'
      },

      perHour: ' per hour',

      hourly: 'Indicative rate needed before any personal income tax. Also check your market, VAT and other obligations.',

      vat: (ex, v, inc) =>
        'Amount excluding VAT: ' + ex +
        ' · VAT: ' + v +
        ' · Including VAT: ' + inc,

      reserve: p =>
        'Indicative reserve based on the percentage you chose (' + p + '%).',

      profit: (m, u) =>
        'Margin: ' + m + ' · Per unit: ' + u,

      cashflow: (s, i, e, t) =>
        'Expected closing balance: opening balance ' + s +
        ' + income ' + i +
        ' − expenses ' + e +
        ' − reserves ' + t + '.',

      sales: ' sales',
      na: 'Not calculable',

      breakeven: (m, r) =>
        'Contribution per sale: ' + m +
        '. Revenue at break-even: ' + r + '.',

      util: (b, t) =>
        'Billable hours: ' + b + ' of ' + t + ' available hours.',

      selling: (p, d) =>
        'Selling price at a ' + p +
        '% gross margin. Difference from cost price: ' + d + '.',

      mileage: (k, r) =>
        k + ' ' + window.intl.unit() +
        ' × ' + r + ' per ' +
        (window.intl.unit() === 'mi' ? 'mile' : 'kilometre') +
        '. Check which rate applies to your situation.',

      personnel: p =>
        'Indicative total employer cost per month, assuming ' +
        p + '% additional employer costs.'
    }
  }[lang];

  // Mobiel menu
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');

      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.querySelector('span').textContent = open ? '✕' : '☰';
    });

    nav.addEventListener('click', e => {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.querySelector('span').textContent = '☰';
      }
    });
  }

  // Gumroad-productknoppen
  // Geen algemene verkoopschakelaar.
  // Een geldige URL in GUMROAD_PRODUCTS activeert uitsluitend die productknop.
  document.querySelectorAll('[data-gumroad-product]').forEach(el => {
    const key = el.dataset.gumroadProduct;
    const url = (window.GUMROAD_PRODUCTS || {})[key];

    if (
      typeof url === 'string' &&
      /^https:\/\/([\w-]+\.)?gumroad\.com\/l\/[^\s]+$/i.test(url)
    ) {
      el.href = url;
      el.classList.remove('disabled');
      el.removeAttribute('aria-disabled');

      el.textContent = el.dataset.readyText || T.buy;

      if (el.tagName === 'A') {
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      }
    } else {
      el.removeAttribute('href');
      el.classList.add('disabled');
      el.setAttribute('aria-disabled', 'true');
      el.textContent = T.soon;
    }
  });

  // Bedrijfsgegevens
  document.querySelectorAll('[data-business]').forEach(el => {
    const b = window.BUSINESS || {};
    const lab = T.biz;

    const keys = Object.keys(lab).filter(
      k => b[k] && String(b[k]).trim()
    );

    if (!keys.length) return;

    const dl = document.createElement('dl');
    dl.className = 'business-block';

    keys.forEach(k => {
      const dt = document.createElement('dt');
      dt.textContent = lab[k];

      const dd = document.createElement('dd');
      dd.textContent = b[k];

      dl.append(dt, dd);
    });

    const mt = document.createElement('dt');
    mt.textContent = T.emailLabel;

    const md = document.createElement('dd');
    const ma = document.createElement('a');

    ma.href = 'mailto:contact@saasrealcost.com';
    ma.textContent = 'contact@saasrealcost.com';

    md.append(ma);
    dl.append(mt, md);

    el.replaceChildren(dl);
  });

  // Rekenmodules
  document.querySelectorAll('[data-calc]').forEach(form => {
    const type = form.dataset.calc;
    const out = document.querySelector(
      form.dataset.output || '#calc-result'
    );

    const money = n =>
      new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: window.intl.cur()
      }).format(Number.isFinite(n) ? n : 0);

    const num = (n, o) => n.toLocaleString(locale, o);

    // Internationale instellingen
    if (lang === 'en') {
      if (type !== 'utilization') {
        const c = window.intl.currency();
        form.prepend(c);
      }

      if (type === 'mileage') {
        const u = window.intl.units();
        form.prepend(u);

        const lab = () => {
          const mi = window.intl.unit() === 'mi';

          const distanceLabel = form.querySelector('label[for=km]');
          const rateLabel = form.querySelector('label[for=rate]');

          if (distanceLabel) {
            distanceLabel.textContent =
              'Distance driven (' + window.intl.unit() + ')';
          }

          if (rateLabel) {
            rateLabel.textContent =
              'Allowance per ' + (mi ? 'mile' : 'kilometre');
          }
        };

        u.addEventListener('change', lab);
        lab();
      }
    }

    const val = n => Number(form.elements[n]?.value || 0);

    const update = () => {
      let main = '';
      let sub = '';

      switch (type) {
        case 'hourly': {
          const need = val('income') + val('costs');
          const hours = val('hours');
          const rate = hours > 0 ? need / hours : 0;

          main = money(rate) + T.perHour;
          sub = T.hourly;
          break;
        }

        case 'vat': {
          const amount = val('amount');
          const rate = val('rate') / 100;
          const mode = form.elements.mode.value;

          const ex = mode === 'incl'
            ? amount / (1 + rate)
            : amount;

          const vat = ex * rate;

          main = money(mode === 'incl' ? vat : ex + vat);
          sub = T.vat(
            money(ex),
            money(vat),
            money(ex + vat)
          );
          break;
        }

        case 'reserve': {
          const base = val('base');
          const pct = val('percent') / 100;

          main = money(base * pct);
          sub = T.reserve(num(pct * 100));
          break;
        }

        case 'profit': {
          const rev = val('revenue');
          const cost = val('costs');
          const units = val('units');

          const profit = rev - cost;

          main = money(profit);

          sub = T.profit(
            rev > 0
              ? num(profit / rev * 100, {
                  maximumFractionDigits: 1
                }) + '%'
              : '—',
            money(units > 0 ? profit / units : 0)
          );
          break;
        }

        case 'cashflow': {
          const start = val('start');
          const inc = val('income');
          const exp = val('expenses');
          const tax = val('tax');

          const end = start + inc - exp - tax;

          main = money(end);

          sub = T.cashflow(
            money(start),
            money(inc),
            money(exp),
            money(tax)
          );
          break;
        }

        case 'breakeven': {
          const fixed = val('fixed');
          const price = val('price');
          const variable = val('variable');
          const margin = price - variable;

          const units = margin > 0
            ? Math.ceil(fixed / margin - 1e-9)
            : 0;

          main = units
            ? num(units) + T.sales
            : T.na;

          sub = T.breakeven(
            money(margin),
            money(units * price)
          );
          break;
        }

        case 'utilization': {
          const total = val('total');
          const bill = val('billable');

          const rate = total > 0
            ? bill / total * 100
            : 0;

          main = num(rate, {
            maximumFractionDigits: 1
          }) + '%';

          sub = T.util(
            num(bill),
            num(total)
          );
          break;
        }

        case 'selling': {
          const cost = val('cost');
          const margin = val('margin') / 100;

          const price = margin < 1
            ? cost / (1 - margin)
            : 0;

          main = margin < 1
            ? money(price)
            : T.na;

          sub = T.selling(
            num(margin * 100),
            money(price - cost)
          );
          break;
        }

        case 'mileage': {
          const km = val('km');
          const rate = val('rate');

          main = money(km * rate);
          sub = T.mileage(
            num(km),
            money(rate)
          );
          break;
        }

        case 'personnel': {
          const gross = val('gross');
          const extra = val('extra') / 100;
          const total = gross * (1 + extra);

          main = money(total);
          sub = T.personnel(num(extra * 100));
          break;
        }
      }

      if (out) {
        const resultNumber = out.querySelector('.result-number');
        const resultDetail = out.querySelector('.result-detail');

        if (resultNumber) resultNumber.textContent = main;
        if (resultDetail) resultDetail.textContent = sub;
      }
    };

    form.addEventListener('input', () => setTimeout(update));
    form.addEventListener('change', () => setTimeout(update));

    update();
  });
});
