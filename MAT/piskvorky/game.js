'use strict';
const byId = id => document.getElementById(id);
const size = 15;
const directions = [[0,1],[1,0],[1,1],[1,-1]];
const cells = [];
const markName = ['', 'křížek', 'kolečko'];
let board, phase, actor, opener, color, owners, moves, last, winning, timer;
function player(id) {
  return byId('mode').value === 'human' ? 'Hráč ' + (id + 1) : ['Ty','Počítač'][id];
}
function computerTurn() {
  return byId('mode').value === 'pc' && actor === 1 && phase !== 'end';
}
function reset() {
  clearTimeout(timer);
  byId('firstLabel').hidden = byId('mode').value === 'human';
  opener = byId('firstLabel').hidden ? 0 : Number(byId('first').value);
  actor = opener;
  board = Array(size * size).fill(0);
  phase = 'opening';
  color = 1;
  moves = 0;
  last = -1;
  winning = [];
  owners = [];
  update();
}
function indexAt(row,col) {
  return row >= 0 && row < size && col >= 0 && col < size ? row * size + col : -1;
}
// Measure the unbroken row through this intersection, including a proposed stone.
function lineAt(index, stone, dy, dx) {
  const stones = [index];
  let open = 0;
  for (const sign of [-1,1]) {
    let y = Math.floor(index / size), x = index % size;
    while (true) {
      y += sign * dy;
      x += sign * dx;
      const next = indexAt(y,x);
      if (board[next] !== stone) {
        if (board[next] === 0) open++;
        break;
      }
      stones.push(next);
    }
  }
  return {stones, open};
}
function place(index) {
  if (board[index] !== 0 || !['opening','extra','play'].includes(phase)) return;
  board[index] = color;
  last = index;
  moves++;
  if (phase === 'play') {
    winning = directions.flatMap(([y,x]) => {
      const row = lineAt(index,color,y,x).stones;
      return row.length === 5 ? row : [];
    });
    if (winning.length || moves === board.length) phase = 'end';
    else {
      color = 3 - color;
      actor = owners[color];
    }
  } else {
    color = 3 - color;
    if (moves === 3 || moves === 5) {
      phase = 'choose';
      actor = moves === 3 ? 1 - opener : opener;
    }
  }
  update();
}
function canExtend() {
  return moves === 3 && byId('rule').value === 'SWAP-2';
}
function choose(choice) {
  if (phase !== 'choose') return;
  if (choice === 'extra' && canExtend()) phase = 'extra';
  else if (choice === 1 || choice === 2) {
    owners[choice] = actor;
    owners[3 - choice] = 1 - actor;
    phase = 'play';
    color = 2;
    actor = owners[color];
  } else return;
  update();
}
function moveValue(index,stone) {
  let score = 0;
  for (const [dy,dx] of directions) {
    const {stones,open} = lineAt(index,stone,dy,dx);
    if (stones.length === 5) return 1000000;
    if (stones.length < 5 && open) score += [0,1,7,60,650][stones.length] * open * open;
  }
  return score;
}
function computerMove() {
  if (!computerTurn()) return;
  if (phase === 'choose') {
    let threats = [0,0,0];
    board.forEach((v,i) => {
      if (!v) for (const s of [1,2]) threats[s] = Math.max(threats[s],moveValue(i,s));
    });
    if (canExtend() && Math.abs(threats[1]-threats[2]) < 200) choose('extra');
    else choose(threats[1] > threats[2] ? 1 : 2);
    return;
  }
  let best = -Infinity, target;
  board.forEach((v,i) => {
    if (v) return;
    const distance = Math.hypot(i % size - 7, Math.floor(i / size) - 7);
    let value = -distance + Math.random() * 0.8;
    if (phase === 'play') value += moveValue(i,color) + 0.95 * moveValue(i,3-color);
    else value += Math.random() * 3;
    if (value > best) { best = value; target = i; }
  });
  place(target);
}
function update() {
  clearTimeout(timer);
  let instruction;
  if (phase === 'end') instruction = winning.length ? 'Vítěz: ' + player(actor) + '!' : 'Remíza. Deska je plná.';
  else if (phase === 'choose') instruction = player(actor) + ' · výběr symbolu' + (canExtend() ? ' nebo přidání kolečka a křížku' : '');
  else instruction = player(actor) + ' · ' + (phase === 'play' ? 'na tahu' : 'zahájení') + ' · ' + markName[color];
  byId('status').textContent = instruction;
  byId('colors').textContent = owners.length ? 'Křížky: ' + player(owners[1]) + ' · Kolečka: ' + player(owners[2]) : '';
  const choices = byId('choices');
  choices.replaceChildren();
  if (phase === 'choose' && !computerTurn()) {
    for (const [key,label] of [[1,'Hraji za křížky'],[2,'Hraji za kolečka'],...(canExtend() ? [['extra','Připsat kolečko a křížek']] : [])]) {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = () => choose(key);
      choices.append(button);
    }
  }
  cells.forEach((cell,i) => {
    cell.dataset.mark = board[i];
    cell.classList.toggle('last', i === last);
    cell.classList.toggle('win', winning.includes(i));
    cell.disabled = !!board[i] || computerTurn() || phase === 'choose' || phase === 'end';
    cell.setAttribute('aria-label', String.fromCharCode(65+i%size) + (1+Math.floor(i/size)) + ' · ' + (markName[board[i]] || 'volné'));
  });
  if (computerTurn()) timer = setTimeout(computerMove,350);
}
for (let i = 0; i < size * size; i++) {
  const cell = document.createElement('button');
  cell.className = 'cell';
  cell.onclick = () => { if (!computerTurn()) place(i); };
  cells.push(cell);
  byId('board').append(cell);
}
for (const id of ['mode','rule','first']) byId(id).onchange = reset;
byId('reset').onclick = reset;
reset();
