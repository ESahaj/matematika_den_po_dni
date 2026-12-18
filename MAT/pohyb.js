const tasks = [
 {title:"Cyklisté",icon:"🚲",body:"Ze dvou měst vzdálených 90 km vyjeli současně proti sobě dva cyklisté. První jel rychlostí 20 km/h, druhý rychlostí 25 km/h.",question:"Za jak dlouho se setkali?",fields:[["Čas setkání","h",2]],hint:"Oba jedou stejně dlouho. Sečti jejich rychlosti.",solution:"20t + 25t = 90 → 45t = 90 → t = 2 h."},
 {title:"Vlaky",icon:"🚆",body:"Ze dvou železničních stanic vzdálených 270 km vyjely proti sobě dva vlaky. První jel rychlostí 60 km/h, druhý vyjel o půl hodiny později rychlostí 100 km/h.",question:"Za kolik minut od vyjetí druhého vlaku se setkaly?",fields:[["Čas od druhého startu","min",90]],hint:"Označ t v hodinách jako dobu jízdy druhého vlaku. První jede t + 0,5 hodiny.",solution:"60(t + 0,5) + 100t = 270 → 160t = 240 → t = 1,5 h = 90 min."},
 {title:"Automobily",icon:"🚗",body:"Ze dvou měst vyjela současně proti sobě dvě auta rychlostmi 60 km/h a 80 km/h. Setkala se po třech hodinách jízdy.",question:"Jak daleko od sebe byla obě města?",fields:[["Vzdálenost","km",420]],hint:"Vypočítej dráhu každého auta za tři hodiny a obě dráhy sečti.",solution:"s = 60 · 3 + 80 · 3 = 180 + 240 = 420 km."},
 {title:"Turisté",icon:"🥾",body:"Z horské chaty vyšel turista rychlostí 4 km/h. O hodinu později mu z vesnice vyšel naproti druhý turista rychlostí 5 km/h. Setkali se dvě hodiny po vyjití druhého turisty.",question:"Jak daleko je horská chata od vesnice?",fields:[["Vzdálenost","km",22]],hint:"První turista šel o hodinu déle než druhý.",solution:"s = 4 · 3 + 5 · 2 = 12 + 10 = 22 km."},
 {title:"Autobus a automobil",icon:"🚌",body:"Ze dvou měst vzdálených 240 km vyjely současně proti sobě autobus a osobní automobil. Autobus jel rychlostí 50 km/h. Obě vozidla se setkala za dvě hodiny.",question:"Jakou rychlostí jel automobil?",fields:[["Rychlost automobilu","km/h",70]],hint:"Od celkové vzdálenosti odečti dráhu autobusu. Zbývající dráhu auto ujelo za dvě hodiny.",solution:"50 · 2 + v · 2 = 240 → 2v = 140 → v = 70 km/h."},
 {title:"Chodec a cyklista",icon:"🚲",body:"Ze dvou obcí vzdálených 49 km se vydali proti sobě chodec a cyklista. Chodec vyrazil rychlostí 5 km/h. Cyklista vyjel o hodinu později a po dvou hodinách jízdy se setkal s chodcem.",question:"Jakou rychlostí jel cyklista?",fields:[["Rychlost cyklisty","km/h",17]],hint:"Chodec šel tři hodiny; cyklista jel dvě hodiny.",solution:"5 · 3 + v · 2 = 49 → 2v = 34 → v = 17 km/h."},
 {title:"Motocyklisté",icon:"🏍️",body:"Ze dvou měst vzdálených 200 km vyjeli proti sobě dva motocyklisté. První jel rychlostí 60 km/h, druhý rychlostí 70 km/h. Druhý motocyklista vyjel později a do místa setkání jel jednu hodinu.",question:"O kolik minut později vyjel?",fields:[["Časový odstup","min",70]],hint:"První jel 1 + x hodin, druhý jednu hodinu. Časový odstup x nakonec převeď na minuty.",solution:"60(1 + x) + 70 · 1 = 200 → 60x = 70 → x = 70/60 h = 70 min."},
 {title:"Běžci",icon:"🏃",body:"Ze dvou obcí vzdálených 18 km vyběhli současně proti sobě dva běžci rychlostmi 8 km/h a 10 km/h.",question:"Jakou vzdálenost urazil každý z nich do okamžiku setkání?",fields:[["První běžec","km",8],["Druhý běžec","km",10]],hint:"Nejprve vypočítej dobu do setkání. Pak pro každého použij s = v · t.",solution:"8t + 10t = 18 → t = 1 h. První uběhl 8 · 1 = 8 km, druhý 10 · 1 = 10 km."},
 {title:"Dvě auta – rozdíl rychlostí",icon:"🚗",body:"Ze dvou měst vzdálených 300 km vyjela současně proti sobě dvě auta. Setkala se za dvě hodiny. První auto jelo o 20 km/h rychleji než druhé.",question:"Urči rychlosti obou automobilů.",fields:[["První auto","km/h",85],["Druhé auto","km/h",65]],hint:"Označ rychlost druhého auta x. První jede rychlostí x + 20.",solution:"2(x + 20) + 2x = 300 → 4x = 260 → x = 65. První auto jelo 85 km/h, druhé 65 km/h."},
 {title:"Vlaky – poměr rychlostí",icon:"🚆",body:"Ze dvou stanic vzdálených 360 km vyjely současně proti sobě dva vlaky. Setkaly se za dvě hodiny. Jejich rychlosti byly v poměru 4 : 5.",question:"Jakou rychlostí jel každý vlak?",fields:[["První vlak","km/h",80],["Druhý vlak","km/h",100]],hint:"Rychlosti vyjádři jako 4x a 5x.",solution:"2 · 4x + 2 · 5x = 360 → 18x = 360 → x = 20. Rychlosti jsou 80 km/h a 100 km/h."},
 {title:"Cyklisté – procenta",icon:"🚲",body:"Ze dvou obcí vzdálených 72 km vyjeli současně proti sobě dva cyklisté. První jel o 40 % rychleji než druhý. Setkali se za dvě hodiny.",question:"Urči rychlosti obou cyklistů.",fields:[["První cyklista","km/h",21],["Druhý cyklista","km/h",15]],hint:"Druhý jede rychlostí x, první rychlostí 1,4x.",solution:"2 · 1,4x + 2x = 72 → 4,8x = 72 → x = 15. První jel 21 km/h, druhý 15 km/h."},
 {title:"Chodci před setkáním",icon:"🚶",body:"Ze dvou vesnic vzdálených 30 km vyšli současně proti sobě dva chodci rychlostmi 4 km/h a 5 km/h.",question:"Jak daleko od sebe budou po dvou hodinách chůze?",fields:[["Vzdálenost mezi chodci","km",12]],hint:"Od původní vzdálenosti odečti dráhy obou chodců.",solution:"30 − (4 · 2 + 5 · 2) = 30 − 18 = 12 km."},
 {title:"Auta po setkání",icon:"🚗",body:"Ze dvou měst vzdálených 180 km vyjela současně proti sobě dvě auta rychlostmi 50 km/h a 70 km/h. Po setkání pokračovala stejnými rychlostmi v původním směru.",question:"Jak daleko od sebe budou dvě hodiny po vyjetí?",fields:[["Vzdálenost mezi auty","km",60]],hint:"Nejprve zjisti, za jak dlouho se setkala. Po setkání se od sebe vzdalují součtem rychlostí.",solution:"180 : (50 + 70) = 1,5 h. Po setkání jedou ještě 0,5 h. Vzdálenost je (50 + 70) · 0,5 = 60 km."}
];
let current=0, state=[];
const reset=()=>tasks.map(q=>({values:q.fields.map(()=>''),done:false}));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function start(main){
 if(!state.length)state=reset();
 const i=current,q=tasks[i],s=state[i];
 const count=()=>state.filter(v=>v.done).length;
 function go(j){current=j;start(main);main.querySelector('h2').focus();window.scrollTo(0,0)}
 main.innerHTML=`
 <style>
 .motion{max-width:880px;margin:auto}.motion h1{font-size:clamp(28px,4vw,43px);margin:18px 0}
 .motion .numbers{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:6px;margin:12px 0 18px}
 .motion .numbers button{padding:9px 0;min-width:0}.motion .done{background:#d8eacb}
 .motion .numbers [aria-current]{background:#184738;color:white}
 .motion .story{background:#fffdf6;padding:20px;border:1px solid #d6dacd;border-radius:16px;margin-bottom:14px}
 .motion .story h2{margin:0 0 10px}.motion .story p{font-size:18px;margin:8px 0}
 .motion .symbol{font-size:30px;display:inline-block;margin-right:8px}
 .motion .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 .motion .pair.single{grid-template-columns:minmax(0,1fr);max-width:450px}
 .motion .primary{background:#184738;color:white}.motion details{margin:14px 0}.motion summary{cursor:pointer;font-weight:bold}
 .motion output{display:block;margin:10px 0;font-weight:600}.motion [aria-invalid=true]{border:2px solid #ac4023;background:#fff2ec}
 @media(max-width:640px){.motion .numbers{grid-template-columns:repeat(7,minmax(0,1fr))}.motion .pair{grid-template-columns:1fr;gap:2px}.motion .story{padding:14px}.motion .story p{font-size:16px}}
 </style>
 <div class="motion">
 <div class="row"><a href="#pohyb">← Příklady o pohybu</a><strong id="motion-progress"></strong></div>
 <h1>Pohyb proti sobě</h1>
 <div class="numbers" aria-label="Výběr úlohy">${tasks.map((v,j)=>`<button type="button" class="${state[j].done?'done':''}" aria-label="${j+1}. ${esc(v.title)}" title="${esc(v.title)}" ${j===i?'aria-current="step"':''}>${j+1}${state[j].done?' ✓':''}</button>`).join('')}</div>
 <section class="story"><h2 tabindex="-1"><span class="symbol" aria-hidden="true">${q.icon}</span>${esc(q.title)}</h2><p>${esc(q.body)}</p><p><strong>${esc(q.question)}</strong></p></section>
 <form class="panel"><h3>Tvůj výsledek</h3><div class="pair ${q.fields.length===1?'single':''}">${q.fields.map(([label,unit])=>`<label>${esc(label)} (${esc(unit)})<input type="text" inputmode="decimal" autocomplete="off" placeholder="Doplň číslo"></label>`).join('')}</div>
 <output aria-live="polite"></output><div class="actions"><button type="submit" class="primary">Zkontrolovat</button><button type="button" id="motion-next"></button></div>
 <details><summary>Nápověda</summary><p>${esc(q.hint)}</p></details>
 <details><summary>Ukázat řešení</summary><p>${esc(q.solution)}</p></details></form></div>`;
 const nums=main.querySelectorAll('.numbers button'), form=main.querySelector('form'),fields=[...form.querySelectorAll('input')],out=form.querySelector('output'),next=form.querySelector('#motion-next');
 nums.forEach((b,j)=>b.onclick=()=>go(j));
 function update(){
  main.querySelector('#motion-progress').textContent='Vyřešeno '+count()+' z '+tasks.length;
  nums[i].classList.toggle('done',s.done);
  nums[i].textContent=(i+1)+(s.done?' ✓':'');
  next.textContent=count()===tasks.length?'Procvičit znovu':i===tasks.length-1?'První nevyřešená úloha':'Další úloha →';
 }
 next.onclick=()=>{if(count()===tasks.length){state=reset();go(0)}else go(i===tasks.length-1?state.findIndex(v=>!v.done):i+1)};
 fields.forEach((f,k)=>{f.value=s.values[k];f.oninput=()=>{s.values[k]=f.value;s.done=false;f.removeAttribute('aria-invalid');out.textContent='';update()}});
 form.onsubmit=e=>{
  e.preventDefault();
  const valid=fields.map((f,k)=>{
   const v=f.value.trim().replace(',','.');
   const ok=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)&&Math.abs(Number(v)-q.fields[k][2])<1e-8;
   f.setAttribute('aria-invalid',String(!ok));return ok;
  });
  s.done=valid.every(Boolean);update();
  out.textContent=s.done?(count()===tasks.length?'Výborně! Všech 13 úloh je správně.':'Správně!'):'Zkus výsledek ještě přepočítat.';
 };
 update();if(s.done)out.textContent='Správně!';
}
