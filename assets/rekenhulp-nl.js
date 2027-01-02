function E(x){return x.toLocaleString('nl-NL',{style:'currency',currency:'EUR'});}
var F={
  budget:function(a,b,c,d){var r=a-b-c-d;return [[r<0?'Tekort per maand':'Over per maand',E(Math.abs(r))]];},
  auto:function(k,l,p,v,m,o,a,r,q,w){var j=k/100*l*p+(v+m+r+q+w)*12+o+a;return [['Per jaar',E(j)],['Per maand',E(j/12)],['Per kilometer',k>0?E(j/k):'vul je kilometers in']];},
  energie:function(e,t,g,u,l,n,k){var j=Math.max(e*t+g*u+(l+n)*12-k,0);return [['Per jaar',E(j)],['Gemiddeld per maand',E(j/12)]];},
  verzekering:function(z,a,w,l,o){var m=z+a+w+l+o;return [['Per maand',E(m)],['Per jaar',E(m*12)]];},
  boodschap:function(w,n){var m=w*52/12;return [['Per maand',E(m)],['Per jaar',E(w*52)],['Per persoon per maand',n>0?E(m/n):'vul het aantal personen in']];},
  abonnement:function(a,b){var j=a*12+b;return [['Per jaar',E(j)],['Gemiddeld per maand',E(j/12)]];},
  spaar:function(d,h,n){return [['Per maand opzij',E(Math.max(d-h,0)/Math.max(n,1))]];}
};
document.querySelectorAll('[data-reken]').forEach(function(form){
  var inputs=form.querySelectorAll('input'),uit=form.querySelector('.uit');
  function run(){
    var v=[].map.call(inputs,function(i){return Math.max(+i.value||0,0)});
    uit.innerHTML=F[form.dataset.reken].apply(null,v).map(function(r){return '<p><strong>'+r[0]+': '+r[1]+'</strong></p>'}).join('');
  }
  form.addEventListener('input',run);
  form.addEventListener('submit',function(e){e.preventDefault()});
  run();
});
