const colors = [
 ['Červená','#ed796c'], ['Žlutá','#f3d16b'], ['Modrá','#8dbdf1'],
 ['Zelená','#73c798'], ['Fialová','#bc99e0'], ['Oranžová','#f1a25b'],
 ['Bílá','#fff8e6']
];
const size = 5, limit = 10;
const el = id => document.getElementById(id);
let secret, guess, history, cursor, finished, edits;

function feedback(code, tip) {
 let exact = 0;
 const remaining = [], misplaced = [];
 for (let i = 0; i < code.length; i++) {
  if (code[i] === tip[i]) exact++;
  else { remaining.push(code[i]); misplaced.push(tip[i]); }
 }
 let other = 0;
 for (const color of misplaced) {
  const pos = remaining.indexOf(color);
  if (pos >= 0) { other++; remaining.splice(pos, 1); }
 }
 return {exact, other};
}

function reset() {
 const pool = colors.map((_, i) => i);
 secret = Array.from({length:size}, () => {
  const i = Math.floor(Math.random() * pool.length);
  return el('repeat').checked ? pool[i] : pool.splice(i,1)[0];
 });
 history = []; guess = Array(size).fill(null); edits = []; cursor = 0; finished = false;
 el('status').textContent = ''; el('history').replaceChildren(); render();
}
function piece(color, tag='span') {
 const p = document.createElement(tag);
 p.className = 'peg'; p.title = colors[color][0];
 p.setAttribute('aria-label',colors[color][0]); p.style.setProperty('--color',colors[color][1]);
 return p;
}
function render() {
 el('turn').textContent = finished ? 'Konec hry' : 'Pokus ' + (history.length + 1) + ' z ' + limit;
 el('secret').replaceChildren(...secret.map(c => {
  if (finished) return piece(c);
  const slot = document.createElement('span'); slot.className = 'lock'; slot.textContent = '?'; return slot;
 }));
 el('guess').replaceChildren(...guess.map((c,i) => {
  const slot = c === null ? document.createElement('button') : piece(c,'button');
  slot.className = 'slot' + (c === null ? '' : ' filled') + (i === cursor && !finished ? ' current' : '');
  slot.setAttribute('aria-label','Políčko '+(i+1)+', '+(c === null ? 'prázdné' : colors[c][0]));
  slot.dataset.index = i;
  if (c !== null) slot.dataset.color = c;
  slot.setAttribute('aria-pressed',String(i===cursor)); slot.disabled = finished;
  slot.onclick = () => {cursor=i;render();}; return slot;
 }));
 el('palette').replaceChildren(...colors.map((_,c) => {
  const b = piece(c,'button');
  b.dataset.color = c;
  b.disabled = finished;
  b.onclick = () => placeColor(c, cursor);
  return b;
 }));
 el('submit').disabled = finished || guess.includes(null);
 el('undo').disabled = finished || edits.length===0;
}
function placeColor(color, target, source = null) {
 if (finished || guess[target] === color) return;
 edits.push({guess:guess.slice(), cursor});
 // In a game without duplicates, picking an existing color moves that peg.
 if (source === null && !el('repeat').checked) {
  const existing = guess.indexOf(color);
  if (existing >= 0) source = existing;
 }
 if (source !== null) guess[source] = guess[target];
 guess[target] = color;
 const next = guess.indexOf(null);
 cursor = next < 0 ? target : next;
 render();
}

const board = document.querySelector('.board');
let drag = null;
let suppressClick = false;
board.addEventListener('pointerdown', event => {
 if (drag || !event.isPrimary || event.button !== 0 || finished) return;
 suppressClick = false;
 const peg = event.target.closest('button[data-color]');
 if (!peg || peg.disabled) return;
 drag = {id:event.pointerId, peg, x:event.clientX, y:event.clientY,
         color:Number(peg.dataset.color), source:peg.dataset.index === undefined ? null : Number(peg.dataset.index)};
 peg.setPointerCapture(event.pointerId);
});
function slotAt(event) {
 const slots = el('guess').children;
 let nearest = null;
 let distance = Infinity;
 for (const slot of slots) {
  const box = slot.getBoundingClientRect();
  const dx = Math.abs(event.clientX - (box.left + box.width / 2));
  if (event.clientY < box.top - 18 || event.clientY > box.bottom + 18) continue;
  if (dx <= box.width / 2 + 12 && dx < distance) {
   nearest = slot;
   distance = dx;
  }
 }
 return nearest;
}
board.addEventListener('pointermove', event => {
 if (drag?.id !== event.pointerId) return;
 if (!drag.ghost) {
  if (Math.hypot(event.clientX-drag.x,event.clientY-drag.y) < 3) return;
  drag.ghost = piece(drag.color);
  drag.ghost.classList.add('drag-ghost');
  drag.ghost.setAttribute('aria-hidden','true');
  drag.peg.classList.add('lifted');
  document.body.append(drag.ghost);
 }
 drag.ghost.style.left = event.clientX + 'px';
 drag.ghost.style.top = event.clientY + 'px';
 drag.target?.classList.remove('drop-target');
 drag.target = slotAt(event);
 drag.target?.classList.add('drop-target');
});
function endDrag(event) {
 if (drag?.id !== event.pointerId) return;
 const current = drag;
 drag = null;
 if (!current.ghost) return;
 suppressClick = true;
 current.peg.classList.remove('lifted');
 current.ghost.remove();
 current.target?.classList.remove('drop-target');
 const target = event.type === 'pointerup' && slotAt(event);
 if (target) placeColor(current.color, Number(target.dataset.index), current.source);
}
board.addEventListener('pointerup', endDrag);
board.addEventListener('pointercancel', endDrag);
board.addEventListener('lostpointercapture', endDrag);
board.addEventListener('click', event => {
 if (suppressClick && event.detail) {
  event.stopPropagation();
  suppressClick = false;
 }
}, true);
el('undo').onclick = () => { const last=edits.pop(); guess=last.guess; cursor=last.cursor; render(); };
el('submit').onclick = () => {
 if (finished || guess.includes(null)) return;
 const {exact,other}=feedback(secret,guess);
 history.push(guess.slice());
 const row=document.createElement('li'), num=document.createElement('span'), tip=document.createElement('span'), score=document.createElement('span');
 num.className='ordinal'; num.textContent=history.length+'.'; tip.className='row'; tip.append(...guess.map(c=>piece(c)));
 score.className='score'; score.textContent='●'.repeat(exact)+'○'.repeat(other) || '0';
 const summary=exact+' na místě, '+other+' jinde'; score.setAttribute('aria-label',summary); score.title=summary;
 row.append(num,tip,score); el('history').prepend(row);
 finished=exact===size || history.length===limit;
 el('status').textContent=exact===size ? 'Trezor je otevřený!' : finished ? 'Pokusy došly. Kód najdeš nahoře.' : 'Poslední tip: '+summary+'.';
 if (!finished) {guess=Array(size).fill(null);cursor=0;edits=[];}
 render();
};
function confirmRestart() {
 return finished || (!history.length && !edits.length) || confirm('Začít novou hru a zahodit rozehranou partii?');
}
el('restart').onclick=()=>{if(confirmRestart()) reset();};
el('repeat').onchange=()=>{if(confirmRestart()) reset(); else el('repeat').checked=!el('repeat').checked;};
reset();
