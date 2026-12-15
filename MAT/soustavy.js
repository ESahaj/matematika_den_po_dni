const tasks = [
["Králíci a slepice", "Na dvorku pobíhají slepice a králíci. Dohromady mají 32 hlav a 88 nohou. Kolik je na dvorku slepic a kolik králíků?", "x", "počet slepic", "y", "počet králíků", "x + y = 32", "2x + 4y = 88", 20, 12, "Na dvorku je 20 slepic a 12 králíků."],
["Návštěva kina", "Do kina se prodalo 85 vstupenek. Dětská stála 100 Kč, vstupenka pro dospělého 160 Kč. Tržba byla 11 200 Kč. Kolik vstupenek každého druhu se prodalo?", "x", "počet dětských vstupenek", "y", "počet vstupenek pro dospělé", "x + y = 85", "100x + 160y = 11 200", 40, 45, "Prodalo se 40 dětských vstupenek a 45 vstupenek pro dospělé."],
["V papírnictví", "Ema zaplatila za tři sešity a dvě propisky 102 Kč. Adam za dva stejné sešity a pět stejných propisek 134 Kč. Kolik stojí jeden sešit a jedna propiska?", "x", "cena sešitu v Kč", "y", "cena propisky v Kč", "3x + 2y = 102", "2x + 5y = 134", 22, 18, "Jeden sešit stojí 22 Kč a jedna propiska 18 Kč."],
["Bedýnky s jablky", "Ve dvou bedýnkách je 76 jablek. Přendáme-li 8 jablek z první do druhé, bude v obou stejně jablek. Kolik jablek bylo původně v každé bedýnce?", "x", "počet jablek v 1. bedýnce", "y", "počet jablek ve 2. bedýnce", "x + y = 76", "x − 8 = y + 8", 46, 30, "V první bedýnce bylo původně 46 jablek a ve druhé 30."],
["Obdélníková zahrada", "Na oplocení zahrady bylo potřeba 108 m plotu. Kdybychom délku zmenšili o 8 m a šířku zvětšili o 4 m, vznikl by čtverec. Urči původní rozměry zahrady.", "x", "délka zahrady v metrech", "y", "šířka zahrady v metrech", "2x + 2y = 108", "x − 8 = y + 4", 33, 21, "Zahrada byla původně 33 m dlouhá a 21 m široká."],
["V knihovně", "Na dvou policích je 96 knih. Přemístíme-li 6 knih z první na druhou, bude na druhé dvakrát tolik knih jako na první. Kolik knih bylo původně na každé polici?", "x", "počet knih na 1. polici", "y", "počet knih na 2. polici", "x + y = 96", "y + 6 = 2(x − 6)", 38, 58, "Na první polici bylo původně 38 knih a na druhé 58."],
["Na oslavě", "Na oslavu děti nafoukly celkem 34 červených a modrých balónků. Modrých balónků bylo o 6 více než červených. Kolik balónků od každé barvy děti nafoukly?", "č", "počet červených balónků", "m", "počet modrých balónků", "č + m = 34", "m = č + 6", 14, 20, "Děti nafoukly 14 červených a 20 modrých balónků."],
["Otec a syn", "Před šesti lety byl otec čtyřikrát tak starý jako syn. Za šest let bude dvakrát tak starý jako syn. Kolik let je nyní otci a kolik synovi?", "x", "dnešní věk otce v letech", "y", "dnešní věk syna v letech", "x − 6 = 4(y − 6)", "x + 6 = 2(y + 6)", 30, 12, "Otci je nyní 30 let a synovi 12 let."],
["Basketbal", "Tereza dala v zápase 12 košů a získala 29 bodů. Každý koš byl za dva nebo za tři body. Kolik košů dala za dva body a kolik za tři body?", "x", "počet košů za dva body", "y", "počet košů za tři body", "x + y = 12", "2x + 3y = 29", 7, 5, "Tereza dala 7 košů za dva body a 5 košů za tři body."],
["Vážení balíčků", "Tři velké a dva malé balíčky váží 19 kg. Odebereme-li dva velké a přidáme čtyři stejné malé, bude hmotnost o 2 kg menší. Kolik váží jeden velký a jeden malý balíček?", "x", "hmotnost velkého balíčku v kg", "y", "hmotnost malého balíčku v kg", "3x + 2y = 19", "x + 6y = 17", 5, 2, "Velký balíček váží 5 kg a malý 2 kg."]
];

// Každý řádek obsahuje dvě chybné možnosti ke každé rovnici a nápovědu.
const options = [
 ['x + y = 88','2x + 2y = 32','4x + 2y = 88','2x + 4y = 32','Každé zvíře má jednu hlavu. Slepice má dvě nohy, králík čtyři.'],
 ['x + y = 100','x − y = 85','160x + 100y = 11 200','100x + 160y = 85','Nejdřív sečti počty vstupenek. Pro výpočet tržby vynásob každý počet příslušnou cenou.'],
 ['2x + 3y = 102','3x + 2y = 134','5x + 2y = 134','2x + 5y = 102','První rovnice popisuje Emin nákup, druhá Adamův. U ceny sešitu stojí počet sešitů.'],
 ['x − y = 76','x + y = 68','x − 8 = y','x + 8 = y − 8','Celkový počet se nezmění. V první bedýnce osm jablek ubude, ve druhé osm přibude.'],
 ['x + y = 108','2x + y = 108','x + 8 = y − 4','x − 8 = y − 4','Plot obepíná dvě délky a dvě šířky. Po změně rozměrů mají být strany stejně dlouhé.'],
 ['x − y = 96','x + y = 90','y − 6 = 2(x + 6)','y + 6 = 2x − 6','Na první polici zbude x − 6 knih. Zdvojnásob celý tento výraz a porovnej ho s novým počtem na druhé polici.'],
 ['m − č = 34','č + m = 28','č = m + 6','m = 6č','Obě barvy dohromady dávají 34. Kterých balónků je víc? K menšímu počtu přičti šest.'],
 ['x − 6 = 4y','x + 6 = 4(y + 6)','x + 6 = 2y','x − 6 = 2(y − 6)','V první rovnici oběma šest let odečti, ve druhé oběma šest přičti. Násob vždy celý věk syna.'],
 ['x + y = 29','x − y = 12','3x + 2y = 29','2x + 3y = 12','Jednou počítáš koše, podruhé body. Za každý koš typu x získala Tereza dva body.'],
 ['2x + 3y = 19','3x + 2y = 17','x + 6y = 21','2x + 4y = 17','Po změně zůstane jeden velký balíček a šest malých. Od původní hmotnosti odečti dva kilogramy.']
];
let current = 0;
let state = [];
export function start(main,shuffle){
 if(!state.length) state=tasks.map((q,i)=>({
  sets:[0,1].map(k=>shuffle([q[6+k],...options[i].slice(k*2,k*2+2)])),
  values:['','','',''],done:false
 }));
 const i=current, s=state[i], [title,body,x,lx,y,ly,e1,e2,a,b,answer]=tasks[i];
 const count=()=>state.filter(t=>t.done).length;
 function go(n){current=n;start(main,shuffle);main.querySelector('h2').focus();window.scrollTo(0,0)}
 main.innerHTML=`
 <style>
 .sys{max-width:880px;margin:auto}.sys h1{font-size:clamp(28px,4vw,43px);margin:18px 0}
 .sys .numbers{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin:12px 0 18px}
 .sys .numbers button{padding:9px 0;min-width:0}.sys .done{background:#d8eacb}
 .sys .numbers [aria-current]{background:#184738;color:white}
 .sys .story{display:flex;align-items:center;gap:20px;background:white;padding:20px;border-radius:16px;border:1px solid #d6dacd}
 .sys .story h2{margin:0 0 8px}.sys .story p{margin:0;font-size:18px}
 .sys .pic{width:180px;flex:none;aspect-ratio:3/2;background:url("soustavy.webp") no-repeat;background-size:500% 200%}
 .sys form{margin-top:14px}.sys .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 .sys label{margin:4px 0}.sys h3{margin:12px 0 6px}.sys h3:first-child{margin-top:0}
 .sys .primary{background:#184738;color:white}.sys details{margin:14px 0}.sys summary{cursor:pointer;font-weight:bold}
 .sys output{display:block;margin:10px 0;font-weight:600}.sys [aria-invalid=true]{border:2px solid #ac4023;background:#fff2ec}
 @media(max-width:640px){.sys .numbers{grid-template-columns:repeat(5,1fr)}.sys .story{display:block;padding:14px}.sys .pic{width:126px;margin:auto}.sys .pair{grid-template-columns:1fr;gap:2px}.sys .story p{font-size:16px}}
 </style>
 <div class="sys">
 <div class="row"><a href="#kvizy">← Procvičování</a><strong id="progress">Vyřešeno ${count()} z 10</strong></div>
 <h1>Soustavy rovnic – slovní úlohy</h1>
 <div class="numbers">${tasks.map(([name],j)=>`<button type="button" class="${state[j].done?'done':''}" aria-label="${j+1}. ${name}" title="${name}" ${j===i?'aria-current="step"':''}>${j+1}${state[j].done?' ✓':''}</button>`).join('')}</div>
 <div class="story"><div class="pic" aria-hidden="true" style="background-position:${i%5*25}% ${i<5?0:100}%"></div>
 <div><h2 tabindex="-1">${title}</h2><p>${body}</p></div></div>
 <form class="panel">
 <h3>1. Sestav soustavu</h3>
 <div class="pair"><span><b>${x}</b> – ${lx}</span><span><b>${y}</b> – ${ly}</span></div>
 <div class="pair">${s.sets.map((set,k)=>`<label>${k+1}. rovnice<select><option value="">Vyber rovnici</option>${set.map(eq=>`<option>${eq}</option>`).join('')}</select></label>`).join('')}</div>
 <details><summary>Nápověda</summary>${options[i][4]}</details>
 <h3>2. Vyřeš soustavu sčítací metodou</h3>
 <div class="pair">${[x,y].map(v=>`<label>${v} =<input inputmode="numeric" autocomplete="off" placeholder="Doplň číslo"></label>`).join('')}</div>
 <output aria-live="polite"></output>
 <div class="actions"><button class="primary" type="submit">Zkontrolovat</button><button type="button" id="nextSys"></button></div>
 <details><summary>Ukázat řešení</summary>${e1}<br>${e2}<p>${x} = ${a}, ${y} = ${b}</p>${answer}</details>
 </form></div>`;
 const nums=main.querySelectorAll('.numbers button'), form=main.querySelector('form');
 nums.forEach((el,j)=>el.onclick=()=>go(j));
 const fields=[...form.querySelectorAll('select,input')], out=form.querySelector('output'), next=form.querySelector('#nextSys');
 function update(){
  main.querySelector('#progress').textContent='Vyřešeno '+count()+' z 10';
  nums[i].classList.toggle('done',s.done);
  nums[i].textContent=(i+1)+(s.done?' ✓':'');
  next.textContent=count()===10?'Procvičit znovu':i===9?'První nevyřešená úloha':'Další úloha →';
 }
 next.onclick=()=>{if(count()===10){state=[];go(0)}else go(i===9?state.findIndex(t=>!t.done):i+1)};
 fields.forEach((field,k)=>{
  field.value=s.values[k];
  field.oninput=()=>{s.values[k]=field.value;s.done=false;field.removeAttribute('aria-invalid');out.textContent='';update()};
 });
 form.onsubmit=event=>{
  event.preventDefault();
  const errors=[];
  fields.forEach((field,k)=>{
   const v=field.value.trim();
   const ok=k<2?v===[e1,e2][k]:/^\d+$/.test(v)&&Number(v)===[a,b][k-2];
   field.setAttribute('aria-invalid',String(!ok));
   if(!ok)errors.push(['1. rovnici','2. rovnici','hodnotu '+x,'hodnotu '+y][k]);
  });
  s.done=!errors.length;update();
  out.textContent=s.done?(count()===10?'Výborně, všech 10 úloh je správně! ':'Správně! ')+answer:'Zkontroluj '+errors.join(', ')+'.';
 };
 update();
 if(s.done)out.textContent='Správně! '+answer;
}

