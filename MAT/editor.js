const day=document.querySelector('#day'),form=document.querySelector('#form'),statusLine=document.querySelector('#status'),storageKey='matematika-koncepty-v1';
let drafts={},dirty=false,current='';
try{drafts=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{statusLine.textContent='Koncepty v tomto prohlížeči nelze načíst.'}
const labels={text:'Společné zadání',method:'Metoda řešení',steps:'Kroky nápovědy (každý na vlastní řádek)',result:'Výsledek'};
const sourceLabels={source:'Zdroj úlohy (nepovinný)',testCode:'Citace (číslo testu)',sourceUrl:'Odkaz na původní zadání (nepovinný)'};
const allLabels={...labels,...sourceLabels};
const pictures=[];
let loadingPictures=0;
function addPicture(section){
 const panel=document.createElement('div');
 panel.className='picture-editor';
 panel.innerHTML='<label>Obrázek pod zadání (nepovinný)<input type="file" accept="image/png,image/jpeg,image/webp"></label><img class="task-picture" alt="Náhled obrázku" hidden><label hidden>Slovní popis obrázku<input type="text"></label><button type="button" hidden>Odebrat obrázek</button><span role="status"></span>';
 section.append(panel);
 const [picker,description]=panel.querySelectorAll('input');
 const preview=panel.querySelector('img'),remove=panel.querySelector('button'),notice=panel.querySelector('[role=status]');
 let source='';
 function display(src,alt){
  source=src||'';
  description.value=alt||'';
  preview.hidden=remove.hidden=description.parentElement.hidden=!source;
  if(source)preview.src=source;else preview.removeAttribute('src');
  picker.value='';notice.textContent='';
 }
 remove.onclick=()=>{display('','');dirty=true};
 picker.onchange=async()=>{
  const file=picker.files[0];if(!file)return;
  loadingPictures++;
  picker.disabled=remove.disabled=day.disabled=true;
  notice.textContent='Načítám obrázek…';
  const url=URL.createObjectURL(file);
  try{
   if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error();
   const img=new Image();img.src=url;await img.decode();
   const scale=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));
   const canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
   canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
   let imageData=canvas.toDataURL('image/webp',0.83);
   // Některé prohlížeče při nepodporovaném WebP vrátí PNG.
   if(imageData.startsWith('data:image/png') && imageData.length>200000){
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    let opaque=true;
    for(let i=3;i<pixels.length;i+=4)if(pixels[i]!==255){opaque=false;break}
    if(opaque){
     const jpeg=canvas.toDataURL('image/jpeg',0.86);
     if(jpeg.length<imageData.length)imageData=jpeg;
    }
   }
   if(!imageData.startsWith('data:image/'))throw Error();
   display(imageData,'');dirty=true;
  }catch{picker.value='';notice.textContent='Obrázek se nepodařilo načíst. Vyber soubor PNG, JPG nebo WebP.'}
  finally{URL.revokeObjectURL(url);loadingPictures--;picker.disabled=remove.disabled=false;day.disabled=loadingPictures>0}
 };
 return {load:q=>display(q?.image,q?.imageAlt),save(row){if(source){row.image=source;row.imageAlt=description.value.trim()}}};
}
for(let i=0;i<3;i++){
 const section=document.createElement('section');section.className='problem';section.innerHTML='<h2>Úloha '+(i+1)+'</h2>';
 for(const [key,name] of Object.entries(allLabels)){
  const label=document.createElement('label'),input=document.createElement(['text','steps'].includes(key)?'textarea':'input');
  label.textContent=name;input.required=key in labels;if(key==="sourceUrl"){input.type="url";input.pattern="https?://.+"}input.name=key+i;label.append(input);section.append(label);
  if(key==='text'){
   for(let j=0;j<3;j++){
    const qLabel=document.createElement('label'),qInput=document.createElement('textarea');
    qLabel.textContent='Otázka '+(j+1)+' (nepovinná)';
    qInput.name='question'+i+'_'+j;qInput.rows=2;qInput.style.fontWeight='700';
    qLabel.append(qInput);section.append(qLabel);
   }
   pictures.push(addPicture(section));
  }
 }
 document.querySelector('#fields').append(section);
}
const nice=k=>new Date(k+'T12:00:00').toLocaleDateString('cs-CZ');
function load(){current=day.value;const list=drafts[current]||window.ULOHY[current]||[];
 for(let i=0;i<3;i++)for(const key of Object.keys(allLabels)){const v=list[i]?.[key];form.elements[key+i].value=Array.isArray(v)?v.join('\n'):v||''}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)form.elements['question'+i+'_'+j].value=list[i]?.questions?.[j]||'';
 pictures.forEach((picture,i)=>picture.load(list[i]));
 dirty=false;document.querySelector('#state').textContent=drafts[current]?'Místní koncept':list.length?'Den ze souboru ulohy.js':'Nový den';
 document.querySelector('#summary').textContent='Export zahrne všechny dny ze souboru i uložené místní koncepty. '+(Object.keys(drafts).length?'Koncepty: '+Object.keys(drafts).sort().map(nice).join(', ')+'.':'Zatím nemáš uložený žádný koncept.')}
day.value=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());load();
day.onchange=()=>{if(!day.value||(dirty&&!confirm('Přejít na jiný den a zahodit neuložené změny?'))){day.value=current;return}statusLine.textContent='';load()};
form.oninput=e=>{dirty=true;e.target.setCustomValidity('')};
form.onsubmit=e=>{e.preventDefault();if(loadingPictures){statusLine.textContent='Počkej na načtení obrázku.';return}const rows=[];
 for(let i=0;i<3;i++){const row={};for(const key of Object.keys(allLabels)){const field=form.elements[key+i],value=field.value.trim();if(!value && key in sourceLabels){if(key==='testCode')row.testCode='';continue;}if(!value){field.setCustomValidity('Doplň prosím text.');field.reportValidity();return}row[key]=key==='steps'?value.split('\n').map(s=>s.trim()).filter(Boolean):value}const questions=Array.from({length:3},(_,j)=>form.elements['question'+i+'_'+j].value.trim()).filter(Boolean);if(questions.length)row.questions=questions;pictures[i].save(row);rows.push(row)}
 drafts[current]=rows;let message='Den je uložený v tomto prohlížeči.';try{localStorage.setItem(storageKey,JSON.stringify(drafts))}catch{message='Prohlížeč koncept trvale neuložil. Před zavřením stránky stáhni soubor.'}load();statusLine.textContent=message};
const transfer=document.createElement('section');
transfer.className='panel';
transfer.innerHTML='<h2>Přesun nebo kopírování úloh</h2><p>Nejdřív ulož aktuální den do konceptů. Vyber cílové datum. Kopírování ponechá původní den beze změny.</p><label>Cílové datum<input type="date" id="transfer-day"></label><label>Rozsah<select id="transfer-scope"><option value="all">Všechny tři úlohy</option><option value="0">Úloha 1</option><option value="1">Úloha 2</option><option value="2">Úloha 3</option></select></label><div class="actions"><button type="button" id="copy-day">Kopírovat</button><button type="button" id="move-day">Přesunout</button></div><p role="status" id="transfer-status"></p>';
form.before(transfer);
function transferDay(move){
 const note=transfer.querySelector('#transfer-status'),target=transfer.querySelector('#transfer-day').value,scope=transfer.querySelector('#transfer-scope').value;
 if(dirty||loadingPictures){note.textContent='Nejdřív ulož aktuální den do konceptů.';return}
 if(!target||target===current){note.textContent='Vyber jiné cílové datum.';return}
 let source=drafts[current]||window.ULOHY[current]||[],dest=drafts[target]||window.ULOHY[target]||[];
 const indices=scope==='all'?[0,1,2]:[Number(scope)];
 if(!indices.every(i=>source[i]?.text)){note.textContent='Vybrané úlohy nejsou uložené.';return}
 if(indices.some(i=>dest[i]?.text)&&!confirm('Cílové datum již obsahuje úlohy na vybraných pozicích. Opravdu je nahradit?'))return;
 const next={...drafts};const copied=JSON.parse(JSON.stringify(dest));
 for(const i of indices)copied[i]=JSON.parse(JSON.stringify(source[i]));
 if(copied.some(x=>!x)||Array.from({length:copied.length},(_,i)=>copied[i]).some(x=>!x)){note.textContent='Nejdříve vyplň předcházející úlohy v cílovém dni nebo zkopíruj všechny tři.';return}
 next[target]=copied;
 if(move){
  if(scope==='all')next[current]=[];
  else {const remaining=source.filter((_,i)=>!indices.includes(i));next[current]=remaining;}
 }
 try{localStorage.setItem(storageKey,JSON.stringify(next))}catch{note.textContent='Přenos se nepodařilo uložit. Původní úlohy zůstaly zachované.';return}
 drafts=next;day.value=target;load();note.textContent=(move?'Přesunuto':'Zkopírováno')+' na '+nice(target)+'.';
}
transfer.querySelector('#copy-day').onclick=()=>transferDay(false);
transfer.querySelector('#move-day').onclick=()=>transferDay(true);
const download = document.querySelector('#download');
download.onclick = async () => {
 if (dirty || loadingPictures) {
  statusLine.textContent = 'Nejdřív ulož rozepsaný den do konceptů.';
  return;
 }
 download.disabled = true;
 try {
  const blob = await exportTasks(window.ULOHY, drafts);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'aktualizace-uloh.zip';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  statusLine.textContent = 'Rozbal ZIP a jeho obsah nahraj do složky MAT na GitHubu.';
 } catch {
  statusLine.textContent = 'Export se nezdařil. Koncepty zůstávají v editoru.';
 } finally {
  download.disabled = false;
 }
};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
