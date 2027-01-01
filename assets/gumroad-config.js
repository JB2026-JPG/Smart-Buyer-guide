/* VERKOOP AAN OF UIT: false = alle knoppen "Coming soon". Zet op true om te verkopen. */
const VERKOOP_AAN = true;

/* Gumroad product-URL's. Laat leeg zolang een product nog niet gepubliceerd is. */
window.GUMROAD_PRODUCTS = {
  ondernemersoverzicht: '',
  uurtarief_offerte: '',
  cashflow_13_weken: '',
  winstcalculator_digitaal: '',
  complete_bundel: '',
  zzp_kilometerregistratie: '',
  zzp_administratiepakket: '',
  zzp_bundel: ''
};

/* ENGELSE VERSIE: plak hier je nieuwe Gumroad-links tussen de aanhalingstekens.
   Zonder link blijft de Engelse knop op "Coming soon". */
const EN_LINKS = {
  ondernemersoverzicht: '',      // Business Overview  €7,95
  uurtarief_offerte: '',         // Rate & Quote       €9,95
  cashflow_13_weken: '',         // 13-Week Cash Flow  €12,95
  winstcalculator_digitaal: '',  // Profit Calculator  €9,95
  complete_bundel: ''            // Complete bundle    €24,95
};
if((document.documentElement.lang||'').startsWith('en')) window.GUMROAD_PRODUCTS = EN_LINKS;
if(!VERKOOP_AAN) window.GUMROAD_PRODUCTS = {};
