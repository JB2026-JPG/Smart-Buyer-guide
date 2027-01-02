var FORMULES={
  'abonnementen':function(a,b){return a*12+b;},
  'maandbudget':function(a,b,c){return a-b-c;},
  'autokosten':function(k,l,p,m,o,a){return k/100*l*p+m*12+o+a;},
  'energieverbruik':function(e,t,g,u,v){return e*t+g*u+v*12;},
  'sparen':function(d,h,n){return Math.max(d-h,0)/Math.max(n,1);},
  'boodschappen':function(w){return w*52/12;},
  'verzekeringen':function(a){return a*12;},
  'zakelijke-kosten':function(m,j){return m*12+j;},
  'btw-voor-beginners':function(o,i,r){return o*r/100-i;}
};
document.querySelectorAll('[data-reken]').forEach(function(form){
  var nl=document.documentElement.lang.indexOf('en')!==0;
  var ids=[].map.call(form.querySelectorAll('input'),function(i){return i.id});
  var calc=FORMULES[form.dataset.reken];
  function run(){
    var n=calc.apply(null,ids.map(function(i){return +form.querySelector('#'+i).value||0}));
    form.querySelector('.uit').textContent=form.dataset.label+': '+n.toLocaleString(nl?'nl-NL':'en-IE',{style:'currency',currency:'EUR'});
  }
  form.addEventListener('input',run);
  form.addEventListener('submit',function(e){e.preventDefault()});
  run();
});
