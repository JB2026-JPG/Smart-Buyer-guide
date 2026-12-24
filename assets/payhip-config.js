/* VERKOOP AAN OF UIT: false = alle knoppen "Coming soon". Zet op true om te verkopen. */
const VERKOOP_AAN = false;

/* Payhip product-URL's vanuit je Payhip-dashboard. Laat leeg zolang een product nog niet gepubliceerd is. */
window.PAYHIP_PRODUCTS = {
  ondernemersoverzicht: 'https://payhip.com/b/TwKsh',
  uurtarief_offerte: 'https://payhip.com/b/pSDwr',
  cashflow_13_weken: 'https://payhip.com/b/JLsdM',
  winstcalculator_digitaal: 'https://payhip.com/b/B4Jf7',
  complete_bundel: 'https://payhip.com/b/tRIyX',
  zzp_kilometerregistratie: 'https://payhip.com/b/OXIxP',
  zzp_administratiepakket: 'https://payhip.com/b/VZKsH',
  zzp_bundel: 'https://payhip.com/b/H7lry'
};

/* ENGELSE VERSIE: plak hier je nieuwe Payhip-links tussen de aanhalingstekens.
   Zonder link blijft de Engelse knop op "Coming soon". */
const EN_LINKS = {
  ondernemersoverzicht: '',      // Business Overview  €7,95
  uurtarief_offerte: '',         // Rate & Quote       €9,95
  cashflow_13_weken: '',         // 13-Week Cash Flow  €12,95
  winstcalculator_digitaal: '',  // Profit Calculator  €9,95
  complete_bundel: ''            // Complete bundle    €24,95
};
if((document.documentElement.lang||'').startsWith('en')) window.PAYHIP_PRODUCTS = EN_LINKS;
if(!VERKOOP_AAN) window.PAYHIP_PRODUCTS = {};
