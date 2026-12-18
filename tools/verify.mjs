// Verifies honest counts from the game data and plays the greedy bot
// through the real engine against all 12 rivals.
import { SEEDS, TOOLS, RELICS, buildDeck } from '../game/src/cards.js';
import { RIVALS } from '../game/src/rivals.js';
import { newGame, botPlay } from '../game/src/engine.js';

console.log(`seeds=${SEEDS.length} tools=${TOOLS.length} relics=${RELICS.length} rivals=${RIVALS.length} deck=${buildDeck(()=>0.5).length}`);
let wins=0, games=0;
for(let r=0;r<RIVALS.length;r++){
  for(let t=0;t<20;t++){
    let seed=r*1000+t*77+13;
    const rng=()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
    const s=botPlay(newGame(r,rng));
    games++; if(s.over==='victory') wins++;
  }
}
console.log(`bot: ${wins}/${games} duels won across 12 rivals`);
if(SEEDS.length!==36||TOOLS.length!==18||RELICS.length!==12||RIVALS.length!==12) process.exit(1);
