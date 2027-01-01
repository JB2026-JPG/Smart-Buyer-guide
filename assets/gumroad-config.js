
/* NEDERLANDSE GUMROAD PRODUCTEN */
window.GUMROAD_PRODUCTS = {
  ondernemersoverzicht: '',
  uurtarief_offerte: '',
  cashflow_13_weken: '',
  winstcalculator_digitaal: '',
  complete_bundel: '',

  // Losse kilometerregistratie
  zzp_kilometerregistratie: '',

  zzp_administratiepakket: '',
  zzp_bundel: '',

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
