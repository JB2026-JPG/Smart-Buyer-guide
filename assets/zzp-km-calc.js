(()=>{
const lang=(document.documentElement.lang||'nl').toLowerCase().startsWith('en')?'en':'nl';
const locale=lang==='en'?'en-US':'nl-NL';
const TX={
 nl:{all:'Alle jaren',none:'Nog geen maandtotalen.',noTrips:'Nog geen ritten toegevoegd.',noSel:'Geen ritten in deze selectie.',biz:'Zakelijk',priv:'Privé',del:'Verwijder rit',
  invalid:'Vul een datum en geldige kilometerstanden in. De eindstand moet gelijk aan of hoger dan de beginstand zijn.',
  saveFail:'Opslaan in deze browser lukte niet. Download regelmatig je CSV-bestand als reservekopie.',
  km:' km',cols:['Datum','Vertrekadres','Bestemming','Omschrijving','Soort rit','Beginstand km','Eindstand km','Afstand km','Kenteken'],file:'zzp-rittenregistratie.csv'},
 en:{all:'All years',none:'No monthly totals yet.',noTrips:'No trips added yet.',noSel:'No trips in this selection.',biz:'Business',priv:'Private',del:'Delete trip',
  invalid:'Enter a date and valid odometer readings. The end reading must be equal to or higher than the start reading.',
  saveFail:'Saving in this browser failed. Download your CSV file regularly as a backup.',
  km:' '+window.intl.unit(),cols:['Date','From','To','Description','Trip type','Start odometer','End odometer','Distance ('+window.intl.unit()+')','Licence plate'],file:'mileage-log.csv'}
}[lang];
const $=id=>document.getElementById(id);
if(!$('kc-add'))return;
const KEY='saasrealcost_zzp_kilometertrips_v3',OLD='saasrealcost_zzp_kilometertrips_v2';
const kindOf=k=>(k==='Zakelijk'||k==='biz')?'biz':'priv';
let trips=[];
try{
 let raw=localStorage.getItem(KEY);
 if(raw===null){const old=localStorage.getItem(OLD);if(old)raw=old;}
 const saved=JSON.parse(raw||'[]');
 if(Array.isArray(saved))trips=saved.filter(t=>t&&typeof t.date==='string'&&Number.isFinite(Number(t.distance))).map(t=>({...t,kind:kindOf(t.kind),start:Number(t.start),end:Number(t.end),distance:Number(t.distance)}));
}catch(e){trips=[];}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(trips));}catch(e){alert(TX.saveFail);}};
const fmt=n=>new Intl.NumberFormat(locale,{minimumFractionDigits:1,maximumFractionDigits:1}).format(n);
const eur=n=>new Intl.NumberFormat(locale,{style:'currency',currency:window.intl.cur()}).format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kindLabel=k=>k==='biz'?TX.biz:TX.priv;
const monthLabel=m=>{const[y,mo]=m.split('-').map(Number);const s=new Date(y,mo-1,1).toLocaleDateString(locale,{month:'long',year:'numeric'});return s.charAt(0).toUpperCase()+s.slice(1);};
const t0=new Date();$('kc-date').value=[t0.getFullYear(),String(t0.getMonth()+1).padStart(2,'0'),String(t0.getDate()).padStart(2,'0')].join('-');
function years(){const cur=$('kc-year').value;const ys=[...new Set(trips.map(t=>t.date.slice(0,4)))].sort().reverse();$('kc-year').innerHTML='<option value="all">'+TX.all+'</option>'+ys.map(y=>`<option value="${esc(y)}">${esc(y)}</option>`).join('');$('kc-year').value=ys.includes(cur)?cur:'all';}
function render(){
 years();const y=$('kc-year').value;const shown=trips.filter(t=>y==='all'||t.date.startsWith(y));
 const biz=shown.filter(t=>t.kind==='biz').reduce((a,t)=>a+t.distance,0),priv=shown.filter(t=>t.kind==='priv').reduce((a,t)=>a+t.distance,0);
 $('kc-biz').textContent=fmt(biz)+TX.km;$('kc-private').textContent=fmt(priv)+TX.km;$('kc-total').textContent=fmt(biz+priv)+TX.km;$('kc-count').textContent=shown.length;
 $('kc-value').textContent=eur(biz*(Number($('kc-rate').value)||0));
 const monthly={};shown.forEach(t=>{const m=t.date.slice(0,7);if(!monthly[m])monthly[m]={biz:0,priv:0};monthly[m][t.kind]+=t.distance;});
 const keys=Object.keys(monthly).sort().reverse();$('kc-months').textContent=keys.length;
 $('kc-monthRows').innerHTML=keys.length?keys.map(m=>`<tr><td>${esc(monthLabel(m))}</td><td>${fmt(monthly[m].biz)}${TX.km}</td><td>${fmt(monthly[m].priv)}${TX.km}</td><td>${fmt(monthly[m].biz+monthly[m].priv)}${TX.km}</td></tr>`).join(''):`<tr><td colspan="4" class="kc-empty">${TX.none}</td></tr>`;
 $('kc-rows').innerHTML=shown.length?shown.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(t=>`<tr><td>${esc(t.date)}</td><td>${esc(t.from)}</td><td>${esc(t.to)}</td><td>${esc(t.purpose)}</td><td>${esc(kindLabel(t.kind))}</td><td>${fmt(t.start)}</td><td>${fmt(t.end)}</td><td>${fmt(t.distance)}${TX.km}</td><td>${esc(t.plate)}</td><td><button type="button" class="kc-danger" data-del="${esc(t.id)}" aria-label="${TX.del}">×</button></td></tr>`).join(''):`<tr><td colspan="10" class="kc-empty">${trips.length?TX.noSel:TX.noTrips}</td></tr>`;
}
const fields=['from','to','purpose','start','end','plate'].map(f=>'kc-'+f);
if(lang==='en'){const u=window.intl.units(),c=window.intl.currency();$('kc-rate').parentElement.before(u,c);
 const lab=()=>{const n=window.intl.unit(),w=n==='mi'?'mile':'kilometre';TX.km=' '+n;TX.cols[7]='Distance ('+n+')';
  [['kc-start','Start odometer ('+n+')'],['kc-end','End odometer ('+n+')'],['kc-rate','Amount per business '+w]].forEach(([i,t])=>document.querySelector('label[for='+i+']').textContent=t);
  [['kc-biz','Business'],['kc-private','Private']].forEach(([i,t])=>$(i).previousElementSibling.textContent=t+' distance');};
 u.addEventListener('change',()=>{lab();render();});c.addEventListener('change',render);lab();}
$('kc-add').addEventListener('click',()=>{
 const date=$('kc-date').value,s=$('kc-start').value,e=$('kc-end').value,start=Number(s),end=Number(e);
 if(!date||s===''||e===''||!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<start){alert(TX.invalid);return;}
 trips.push({id:String(Date.now())+Math.floor(Math.random()*1000),date,from:$('kc-from').value,to:$('kc-to').value,purpose:$('kc-purpose').value,kind:kindOf($('kc-kind').value),start,end,distance:Math.round((end-start)*10)/10,plate:$('kc-plate').value});
 persist();fields.forEach(id=>$(id).value='');render();
});
$('kc-rows').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){trips=trips.filter(t=>String(t.id)!==b.dataset.del);persist();render();}});
$('kc-year').addEventListener('change',render);$('kc-rate').addEventListener('input',render);
$('kc-clear').addEventListener('click',()=>fields.forEach(id=>$(id).value=''));
$('kc-csv').addEventListener('click',()=>{
 const cell=v=>{let s=String(v??'');if(/^\s*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const lines=[TX.cols,...trips.map(t=>[t.date,t.from,t.to,t.purpose,kindLabel(t.kind),t.start,t.end,t.distance,t.plate])].map(r=>r.map(cell).join(lang==='en'?',':';'));
 const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8;'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=TX.file;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(a.href);
});
$('kc-print').addEventListener('click',()=>window.print());
render();
})();
