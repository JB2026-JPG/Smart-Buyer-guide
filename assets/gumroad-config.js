
/* VERKOOP AAN OF UIT */
const VERKOOP_AAN = true;

/* NEDERLANDSE GUMROAD PRODUCTEN */
window.GUMROAD_PRODUCTS = {
  ondernemersoverzicht: '',
  uurtarief_offerte: '',
  cashflow_13_weken: '',
  winstcalculator_digitaal: '',
  complete_bundel: '',

  zzp_kilometerregistratie: '',

  zzp_administratiepakket: '',
  zzp_bundel: '',

  kilometer_urenregistratie_2027:
    'https://jam0.gumroad.com/l/km-uren-2027?wanted=true'
};

/* ENGELSE PRODUCTEN */
const EN_LINKS = {
  ondernemersoverzicht: '',
  uurtarief_offerte: '',
  cashflow_13_weken: '',
  winstcalculator_digitaal: '',
  complete_bundel: ''
};

/* TAAL */
if ((document.documentElement.lang || '').startsWith('en')) {
  window.GUMROAD_PRODUCTS = EN_LINKS;
}

/* VERKOOP UIT */
if (!VERKOOP_AAN) {
  window.GUMROAD_PRODUCTS = {};
}
