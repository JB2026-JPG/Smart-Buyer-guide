
/* NEDERLANDSE GUMROAD PRODUCTEN */
window.GUMROAD_PRODUCTS = {
  ondernemersoverzicht: 'https://jam0.gumroad.com/l/ondernemersoverzicht?wanted=true',
  uurtarief_offerte: 'https://jam0.gumroad.com/l/UurtariefOffertePlanner?wanted=true',
  cashflow_13_weken: 'https://jam0.gumroad.com/l/cashflow-planner-13-weken?wanted=true',
  winstcalculator_digitaal: 'https://jam0.gumroad.com/l/winstcalculator-digitaal?wanted=true',
  complete_bundel: 'https://jam0.gumroad.com/l/zakelijke-bundel?wanted=true',

  // Losse kilometerregistratie
  zzp_kilometerregistratie: 'https://jam0.gumroad.com/l/zzp-kilometerregistratie-2027?wanted=true',

  zzp_administratiepakket: 'https://jam0.gumroad.com/l/zzp-administratiepakket-2027?wanted=true',

  // Gecombineerde kilometer- en urenregistratie 2027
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

/* TAALINSTELLING */
if ((document.documentElement.lang || '').toLowerCase().startsWith('en')) {
  window.GUMROAD_PRODUCTS = EN_LINKS;
}
