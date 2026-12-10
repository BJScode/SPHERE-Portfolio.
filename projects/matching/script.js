// 1. Game state
const $ = id => document.getElementById(id);
const symbols = ['⚡','★','☀','◆','☾','✦'];
let deck, first, locked, pairs, flips, remaining, timer, started, ended, generation = 0;
// 2. Shuffle and initialize
function reset() {
  clearInterval(timer); generation++; first = null; locked = false; pairs = flips = 0; remaining = 20; started = ended = false;
  deck = [...symbols,...symbols];
  for (let i=deck.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [deck[i],deck[j]]=[deck[j],deck[i]]; }
  $('board').replaceChildren();
  deck.forEach((symbol,i)=>{ const b=document.createElement('button'); b.className='tile'; b.textContent='?'; b.setAttribute('aria-label',`Card ${i+1}`); b.addEventListener('click',()=>flip(b,i)); $('board').append(b); });
  update(); $('status').textContent='Flip a card to start. Find all six pairs in 20 seconds.';
}
function update(){ $('time').textContent=`Time: ${remaining}s`; $('flips').textContent=`Flips: ${flips}`; $('pairs').textContent=`Pairs: ${pairs} / 6`; }
function finish(message){ ended=true; clearInterval(timer); $('status').textContent=message; $('board').querySelectorAll('button').forEach(b=>b.disabled=true); }
// 3. Card matching and timer
function flip(b,i){
  if(ended||locked||b.classList.contains('open')||b.classList.contains('matched'))return;
  if(!started){ started=true; timer=setInterval(()=>{remaining--;update();if(remaining<=0)finish('Time is up! Try a new game.');},1000); }
  b.textContent=deck[i];b.classList.add('open');b.setAttribute('aria-label',`Card ${i+1}: ${deck[i]}`);flips++;update();
  if(!first){first={b,i};return;}
  const previous=first;first=null;
  if(deck[previous.i]===deck[i]){ [b,previous.b].forEach(x=>{x.classList.add('matched');x.disabled=true;});pairs++;update();if(pairs===6)finish('Mission complete! You matched all six pairs.'); }
  else {locked=true;const g=generation;setTimeout(()=>{if(g!==generation||ended)return;[previous,{b,i}].forEach(x=>{x.b.textContent='?';x.b.classList.remove('open');x.b.setAttribute('aria-label',`Card ${x.i+1}`);});locked=false;},550);}
}
// 4. Event listeners
$('reset').addEventListener('click',reset);reset();
