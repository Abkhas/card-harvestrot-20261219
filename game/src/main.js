// HARVEST OR ROT — input wiring. Click a bed to select it, keys 1-4 plant
// the hand card into the selected bed, 1/2/3 buttons water/harvest/burn,
// SPACE ends the turn and Mother Mildew acts on her face-up intent.
import { newGame, plant, waterBed, harvest, burn, endTurn } from './engine.js';
import { SEEDS } from './cards.js';
import { renderGame, renderTitle, renderEnd } from './render.js';
import { sfx } from './audio.js';

const stage=document.getElementById('stage');
let s=newGame(0), selBed=0, mode='title';

// Deterministic mid-game tableau for the cover screenshot (round 5 of 9):
// basket 24/60, Ember Apple 18 rots next turn, same-family streak live.
function coverState(){
  const g=newGame(0,()=>0.42);
  const byId=id=>({...SEEDS.find(x=>x.id===id)});
  g.round=5; g.basket=24; g.orchard=18; g.sun=2; g.water=1; g.coins=5;
  g.lastFamily='apple'; g.streak=1;
  g.beds=[{...byId('apple-4'),live:18,timer:1},
          {...byId('pear-3'),live:12,timer:2},
          {...byId('plum-6'),live:14,timer:3}];
  g.hand=[byId('melon-2'),byId('apple-7'),byId('pear-5'),byId('plum-1')];
  g.log='Ember Apple rots next turn. Harvest it now for 18 ×2 streak = 36.';
  return g;
}
function draw(){
  stage.innerHTML = mode==='title' ? renderTitle()
    : (s.over ? renderEnd(s) : renderGame(s,selBed));
  stage.querySelectorAll('[data-bed]').forEach(el=>el.onclick=()=>{selBed=+el.dataset.bed;draw();});
  stage.querySelectorAll('[data-hand]').forEach(el=>el.onclick=()=>{
    if(plant(s,+el.dataset.hand,selBed)){sfx.plant();} draw();});
  stage.querySelectorAll('[data-opt]').forEach(el=>el.onclick=()=>act(el.dataset.opt));
}
function act(opt){
  if(opt==='play'){ s=newGame(0); selBed=0; mode='game'; }
  if(opt==='water' && waterBed(s,selBed)) sfx.water();
  if(opt==='harvest' && harvest(s,selBed)) sfx.harvest();
  if(opt==='burn' && burn(s,selBed)) sfx.burn();
  if(opt==='end'){ endTurn(s); sfx.rot(); }
  if(s.over==='victory') sfx.win();
  if(s.over==='defeat') sfx.lose();
  draw();
}
document.addEventListener('keydown',e=>{
  if(mode!=='game'){ if(e.code==='Space'||e.code==='Enter') act('play'); return; }
  if(e.code==='Space'){ e.preventDefault(); act('end'); }
  const n=parseInt(e.key,10);
  if(n>=1&&n<=4 && s.hand[n-1] && plant(s,n-1,selBed)){ sfx.plant(); draw(); }
});
// Screenshot routes: #cover #title #victory #defeat (same render path as play)
const route=location.hash.replace('#','');
if(route==='cover'){ s=coverState(); mode='game'; }
else if(route==='victory'){ s=coverState(); s.basket=63; s.over='victory'; mode='game'; }
else if(route==='defeat'){ s=coverState(); s.basket=38; s.orchard=0; s.over='defeat'; mode='game'; }
else if(route==='game'){ mode='game'; }
draw();
