// HARVEST OR ROT — engine. Pure state transitions; render.js only draws.
// The decision every turn: harvest now, water for more (rot ticks faster),
// or burn a rotting bed before it infects its neighbours. Blind waiting is
// negative-EV: rot timers and Mother Mildew's face-up intent punish it.
import { buildDeck } from './cards.js';
import { RIVALS } from './rivals.js';

export function newGame(rivalIdx=0, rng=Math.random){
  const rival = RIVALS[rivalIdx];
  const deck = buildDeck(rng);
  return {
    rival, rivalIdx, round:1, maxRounds:9,
    basket:0, target:rival.target, orchard:24,
    sun:3, water:2, coins:5,
    beds:[null,null,null],          // planted seed + live value + rot timer
    hand:deck.splice(0,4), deck, discard:[],
    lastFamily:null, streak:0, tools:[], relics:[],
    intentAt:0, over:null, log:'Plant a seed. Harvest before it rots.',
  };
}
export const intent = (s,k=0)=> s.rival.cycle[(s.intentAt+k)%s.rival.cycle.length];
export function intentText([kind,n]){
  return {spores:`SPORES −${n}`, weed:`WEED −${n} HP`, steal:`STEAL ${n} COINS`, blight:'BLIGHT: ROT −1'}[kind];
}
export function plant(s, handIdx, bedIdx){
  const card=s.hand[handIdx];
  if(!card || s.beds[bedIdx] || s.sun<card.cost || s.over) return false;
  s.sun-=card.cost; s.hand.splice(handIdx,1);
  s.beds[bedIdx]={...card, live:card.value, timer:card.rot};
  s.log=`Planted ${card.name} in bed ${bedIdx+1}: ${card.value}, +${card.growth}/turn, rots in ${card.rot}.`;
  return true;
}
// Option 1 — WATER: 1 WATER, bed +4 value, but its rot timer ticks 1 sooner.
export function waterBed(s, bedIdx){
  const b=s.beds[bedIdx];
  if(!b || s.water<1 || s.over) return false;
  s.water-=1; b.live+=4; b.timer-=1;
  s.log=`Watered bed ${bedIdx+1}: now ${b.live}, rots in ${b.timer}.`;
  if(b.timer<=0) rotBed(s,bedIdx);
  return true;
}
// Option 2 — HARVEST: bank the bed. Same family as last harvest = streak x2.
export function harvest(s, bedIdx){
  const b=s.beds[bedIdx];
  if(!b || s.over) return false;
  s.streak = (b.family===s.lastFamily) ? s.streak+1 : 1;
  const mult = s.streak>=2 ? 2 : 1;
  const gained = b.live*mult;
  s.basket+=gained; s.coins+=Math.floor(b.live/6);
  s.lastFamily=b.family; s.discard.push(b); s.beds[bedIdx]=null;
  s.log=`Harvested ${b.name}: ${b.live}${mult>1?' ×2 streak':''} = +${gained}. Basket ${s.basket}/${s.target}.`;
  if(s.basket>=s.target) s.over='victory';
  return true;
}
// Option 3 — BURN: 3 COINS, destroy a bed before rot spreads to neighbours.
export function burn(s, bedIdx){
  const b=s.beds[bedIdx];
  if(!b || s.coins<3 || s.over) return false;
  s.coins-=3; s.discard.push(b); s.beds[bedIdx]=null;
  s.log=`Burned bed ${bedIdx+1} for 3 coins. Neighbours are safe.`;
  return true;
}
function rotBed(s, bedIdx){
  const b=s.beds[bedIdx]; if(!b) return;
  s.beds[bedIdx]=null; s.discard.push(b);
  let spread=0;
  for(const j of [bedIdx-1,bedIdx+1]) if(s.beds[j]){ s.beds[j].live=Math.max(0,s.beds[j].live-6); spread+=6; }
  s.orchard-=3;
  s.log=`${b.name} ROTTED: lost ${b.live}, neighbours −${spread}, orchard −3 HP.`;
}
export function endTurn(s){
  if(s.over) return s;
  // Mildew acts on her face-up intent — you read it, you counter it.
  const [kind,n]=intent(s); s.intentAt+=1;
  if(kind==='spores'){ const b=s.beds.filter(Boolean).sort((a,b)=>b.live-a.live)[0];
    if(b){ b.live=Math.max(0,b.live-n); s.log=`${s.rival.name}: SPORES −${n} on ${b.name} (now ${b.live}).`; } }
  if(kind==='weed'){ s.orchard-=n; s.log=`${s.rival.name}: WEED −${n} HP. Orchard ${s.orchard}.`; }
  if(kind==='steal'){ const t=Math.min(n,s.coins); s.coins-=t; s.log=`${s.rival.name} steals ${t} coins.`; }
  if(kind==='blight'){ for(const b of s.beds) if(b) b.timer-=1; s.log=`${s.rival.name}: BLIGHT — every rot timer −1.`; }
  // Soil grows, rot ticks.
  s.beds.forEach((b,i)=>{ if(b){ b.live+=b.growth; b.timer-=1; } });
  s.beds.forEach((b,i)=>{ if(b && b.timer<=0) rotBed(s,i); });
  s.round+=1; s.sun=3; s.water=Math.min(4,s.water+2);
  while(s.hand.length<4 && s.deck.length) s.hand.push(s.deck.pop());
  if(s.orchard<=0) s.over='defeat';
  if(s.round>s.maxRounds && s.basket<s.target) s.over='defeat';
  if(s.basket>=s.target) s.over='victory';
  return s;
}
// Greedy bot for tools/verify.mjs: harvest ripe/rotting, water safe beds, plant cheap.
export function botPlay(s){
  let guard=0;
  while(!s.over && guard++<200){
    let acted=true;
    while(acted && !s.over){
      acted=false;
      const ripe=s.beds.findIndex(b=>b && (b.timer<=1 || b.live>=16));
      if(ripe>=0){ harvest(s,ripe); acted=true; continue; }
      const empty=s.beds.findIndex(b=>!b);
      const cheap=s.hand.findIndex(c=>c.cost<=s.sun);
      if(empty>=0 && cheap>=0){ plant(s,cheap,empty); acted=true; continue; }
      const safe=s.beds.findIndex(b=>b && b.timer>=3);
      if(safe>=0 && s.water>0){ waterBed(s,safe); acted=true; continue; }
    }
    if(!s.over) endTurn(s);
  }
  return s;
}
