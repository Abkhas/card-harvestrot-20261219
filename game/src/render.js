// HARVEST OR ROT — scene-first rendering. One large gardener, three soil
// beds with huge planted cards, Mother Mildew with her face-up intent.
// Max five text blocks on the cover: headline, basket, intent, options, footer.
import { FAMILIES } from './cards.js';
import { intent, intentText } from './engine.js';

export const gardenerSVG = `
<svg viewBox="0 0 200 260" class="actor" aria-label="The gardener">
  <ellipse cx="100" cy="248" rx="72" ry="10" fill="#0003"/>
  <path d="M62 248 L78 150 L122 150 L140 248 Z" fill="#2e9e4f"/>
  <path d="M62 248 L78 150 L100 150 L96 248 Z" fill="#257a3e"/>
  <rect x="72" y="104" width="56" height="52" rx="14" fill="#f4a259"/>
  <circle cx="100" cy="76" r="34" fill="#f2c49b"/>
  <path d="M64 70 a36 36 0 0 1 72 0 Z" fill="#5b3a29"/>
  <ellipse cx="100" cy="52" rx="58" ry="13" fill="#ffd23f"/>
  <path d="M72 52 a28 22 0 0 1 56 0 Z" fill="#f5b301"/>
  <circle cx="88" cy="78" r="4" fill="#17323f"/><circle cx="112" cy="78" r="4" fill="#17323f"/>
  <path d="M88 92 q12 10 24 0" stroke="#17323f" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="76" cy="90" r="7" fill="#f4978e"/><circle cx="124" cy="90" r="7" fill="#f4978e"/>
  <path d="M126 116 q44 6 52 34" stroke="#f2c49b" stroke-width="15" fill="none" stroke-linecap="round"/>
  <g transform="translate(158,138) rotate(24)">
    <rect x="-8" y="0" width="42" height="34" rx="7" fill="#2563eb"/>
    <path d="M34 8 l26 -12 l4 10 l-26 12 Z" fill="#1d4ed8"/>
    <path d="M-8 8 q-16 8 0 20" stroke="#1d4ed8" stroke-width="7" fill="none"/>
  </g>
  <g fill="#38bdf8"><circle cx="196" cy="128" r="4"/><circle cx="188" cy="146" r="4"/>
  <circle cx="198" cy="158" r="4"/><circle cx="182" cy="166" r="3"/></g>
  <path d="M74 116 q-34 22 -30 52" stroke="#f2c49b" stroke-width="15" fill="none" stroke-linecap="round"/>
  <circle cx="46" cy="172" r="13" fill="#e63b2e"/><path d="M46 160 q4 -10 14 -10" stroke="#2e9e4f" stroke-width="5" fill="none"/>
</svg>`;

export const mildewSVG = `
<svg viewBox="0 0 200 260" class="actor" aria-label="Mother Mildew">
  <ellipse cx="100" cy="248" rx="66" ry="10" fill="#0003"/>
  <path d="M66 248 q-4 -70 10 -104 l48 0 q14 34 10 104 Z" fill="#e8e3d9"/>
  <path d="M66 248 q-4 -70 10 -104 l24 0 l-4 104 Z" fill="#cfc7b4"/>
  <path d="M14 118 a86 62 0 0 1 172 0 q-86 22 -172 0 Z" fill="#7c3aed"/>
  <circle cx="58" cy="84" r="13" fill="#c4b5fd"/><circle cx="118" cy="62" r="16" fill="#c4b5fd"/>
  <circle cx="152" cy="96" r="10" fill="#c4b5fd"/><circle cx="92" cy="98" r="8" fill="#ede9fe"/>
  <circle cx="82" cy="152" r="6" fill="#17323f"/><circle cx="118" cy="152" r="6" fill="#17323f"/>
  <path d="M78 182 q22 -14 44 0" stroke="#17323f" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M70 196 q-40 10 -48 40 M130 196 q40 10 48 40" stroke="#e8e3d9" stroke-width="14" fill="none" stroke-linecap="round"/>
  <g fill="#a78bfa"><circle cx="24" cy="240" r="5"/><circle cx="176" cy="240" r="5"/><circle cx="40" cy="222" r="4"/><circle cx="162" cy="222" r="4"/></g>
</svg>`;

function plantSVG(bed){
  const f=FAMILIES[bed.family], n=Math.min(5,2+Math.floor(bed.live/6));
  let fruit='';
  for(let i=0;i<n;i++) fruit+=`<circle cx="${38+i*24}" cy="${34-(i%2)*14}" r="13" fill="${f.color}"/>`;
  return `<svg viewBox="0 0 140 64" class="sprout"><path d="M70 64 q0 -34 -4 -44 M70 64 q-26 -22 -34 -38 M70 64 q26 -22 34 -38" stroke="#2e9e4f" stroke-width="6" fill="none" stroke-linecap="round"/>${fruit}</svg>`;
}
export function cardHTML(card,{big=false,planted=false}={}){
  const f=FAMILIES[card.family];
  const live=planted?card.live:card.value;
  const foot=planted
    ? `<span class="rot ${card.timer<=1?'danger':''}">ROT ${card.timer}</span><span>+${card.growth}/turn</span>`
    : `<span>ROT ${card.rot}</span><span>+${card.growth}/turn</span>`;
  return `<div class="card ${big?'big':''}" style="--suit:${f.color};--soft:${f.soft}">
    <div class="card-top"><span class="cost">☀${card.cost}</span><span class="suit">${f.shape}</span></div>
    ${planted?plantSVG(card):`<div class="fruit" style="color:${f.color}">${f.shape}</div>`}
    <div class="card-value">${live}</div>
    <div class="card-name">${card.name}</div>
    <div class="card-foot">${foot}</div></div>`;
}
export function renderGame(s, selBed=0){
  const beds=s.beds.map((b,i)=>`
    <div class="bed ${i===selBed?'sel':''}" data-bed="${i}">
      <div class="bed-label">BED ${i+1}${b&&b.timer<=1?' · <b class="danger">ROTS NEXT!</b>':''}</div>
      ${b?cardHTML(b,{big:true,planted:true}):'<div class="empty-bed">EMPTY<br>SOIL</div>'}
      <div class="soil"></div>
    </div>`).join('');
  const hand=s.hand.map((c,i)=>`<div class="handwrap" data-hand="${i}"><span class="key">${i+1}</span>${cardHTML(c)}</div>`).join('');
  return `
  <div class="headline">HARVEST 18 ×2 = 36 → BASKET 60 — OR ROT TAKES IT ALL</div>
  <div class="scene">
    <div class="side left">${gardenerSVG}
      <div class="basket">🧺 BASKET <b>${s.basket}<small>/${s.target}</small></b></div>
      <div class="resrow"><span>☀ ${s.sun}</span><span>💧 ${s.water}</span><span>● ${s.coins}</span></div>
      <div class="streak">🔥 STREAK ×2 ${s.lastFamily?s.lastFamily.toUpperCase():''}</div>
    </div>
    <div class="beds">${beds}</div>
    <div class="side right">${mildewSVG}
      <div class="rival-name">${s.rival.name}</div>
      <div class="intent"><b>NEXT: ${intentText(intent(s,0))}</b><span>THEN ${intentText(intent(s,1))} · THEN ${intentText(intent(s,2))}</span></div>
      <div class="orchard">ORCHARD ♥ ${s.orchard} · ROUND ${s.round}/${s.maxRounds}</div>
      <div class="rivalhand">HER HAND ▦▦▦ · DECK ${s.deck.length}</div>
    </div>
  </div>
  <div class="bottom">
    <div class="hand">${hand}</div>
    <div class="options">
      <button class="opt" data-opt="water"><span class="opt-n">1</span><span class="opt-main"><b>WATER BED ${selBed+1}</b><small>+4 value, rot ticks sooner</small></span><span class="opt-cost">1 💧</span></button>
      <button class="opt hot" data-opt="harvest"><span class="opt-n">2</span><span class="opt-main"><b>HARVEST BED ${selBed+1}</b><small>bank it · same-family streak ×2</small></span><span class="opt-cost">FREE</span></button>
      <button class="opt" data-opt="burn"><span class="opt-n">3</span><span class="opt-main"><b>BURN BED ${selBed+1}</b><small>stop rot spreading −6 to neighbours</small></span><span class="opt-cost">3 ●</span></button>
      <button class="endturn" data-opt="end">END TURN ▸ Mildew acts</button>
    </div>
  </div>
  <div class="footer">36 SEED CARDS · 12 RIVALS · 18 TOOLS · 12 RELICS — ☀ plants · 💧 grows · ROT ticks · streak ×2</div>`;
}
export function renderTitle(){
  return `<div class="screen title-screen">
    <div class="title-actors">${gardenerSVG}${mildewSVG}</div>
    <h1>HARVEST<br><span>OR ROT</span></h1>
    <p class="tagline">Plant. Water. <b>Harvest before Mother Mildew rots it all.</b></p>
    <button class="play" data-opt="play">▶ PLAY</button>
    <p class="counts">36 SEED CARDS · 12 RIVALS · 18 TOOLS · 12 RELICS</p>
  </div>`;
}
export function renderEnd(s){
  const win=s.over==='victory';
  return `<div class="screen end-screen ${win?'win':'lose'}">
    <div class="end-actor">${win?gardenerSVG:mildewSVG}</div>
    <h1>${win?'VICTORY!':'DEFEAT'}</h1>
    <div class="end-basket">🧺 BASKET <b>${s.basket}<small>/${s.target}</small></b></div>
    <p class="tagline">${win?`Basket full. ${s.rival.name} retreats — draft 1 of 3 relics.`:`${s.rival.name} rots the orchard. Basket ${s.basket} of ${s.target}.`}</p>
    ${win?'<div class="draft"><div class="draft-card">☀<b>Sun-Dial</b><small>+1 SUN each round</small></div><div class="draft-card">💧<b>Rain Chain</b><small>+1 WATER each round</small></div><div class="draft-card">●<b>Market Scale</b><small>Harvest +3 COINS</small></div></div>':''}
    <button class="play" data-opt="play">${win?'NEXT RIVAL ▸':'PLANT AGAIN ▸'}</button>
  </div>`;
}
