// HARVEST OR ROT — seed cards, tools and relics (all counts verified by tools/verify.mjs)
export const FAMILIES = {
  apple:{shape:'●', color:'#e63b2e', soft:'#ffe3df', label:'APPLE'},
  pear:{shape:'▲', color:'#2e9e4f', soft:'#dcf5e3', label:'PEAR'},
  plum:{shape:'◆', color:'#7c3aed', soft:'#ece2ff', label:'PLUM'},
  melon:{shape:'■', color:'#f59e0b', soft:'#fff0d6', label:'MELON'},
};
const NAMES = {
  apple:['Pippin','Cider','Orchard','Ember','Honey','Winter','Scarlet','Giant','Last'],
  pear:['Williams','Comice','Green','Conference','Doyenne','Golden','Night','Stone','First'],
  plum:['Damson','Mirabelle','Greengage','Victoria','Sloe','Amber','Velvet','Czar','Blue'],
  melon:['Charentais','Galia','Honeydew','Cantaloupe','Sugar','Moon','Tiger','Snow','King'],
};
// 36 seed cards: 4 families x 9. Value = harvest now; growth = per turn in soil;
// rot = turns before it rots and infects its neighbours. Cheap seeds rot fast.
export const SEEDS = Object.keys(FAMILIES).flatMap(fam =>
  NAMES[fam].map((name,i)=>({
    id:`${fam}-${i+1}`, family:fam, name:`${name} ${FAMILIES[fam].label}`,
    cost:1+Math.floor(i/3),            // 1..3 SUN
    value:4+i*2,                       // 4..20
    growth:2+(i%3),                    // 2..4 per turn
    rot:4-Math.floor(i/3),             // 4..2 turns
  })));
// 18 tools: one-shot priced decisions bought with COINS between harvests.
export const TOOLS = [
  ['Rain Barrel','+3 WATER',2],['Sharp Shears','Harvest +6',3],['Copper Spray','Clear all ROT',4],
  ['Bee Hive','Same-family streak x3',4],['Cold Frame','Beds +2 growth',3],['Market Cart','Harvest +4 COINS',3],
  ['Scarecrow','Block next WEED',3],['Compost Tea','+8 to one bed',2],['Glass Bell','One bed cannot rot',4],
  ['Seed Tin','Draw 3 seeds',2],['Sun Mirror','+2 SUN',2],['Iron Gate','Orchard +6 HP',3],
  ['Wasp Jar','Mildew skips a turn',5],['Old Almanac','See 3 intents',2],['Stone Wall','WEED halved',4],
  ['Golden Ladle','Water +6 instead of +4',4],['Night Frost','ROT timers +1',3],['Harvest Moon','All beds +5',5],
].map(([name,text,cost],i)=>({id:`tool-${i+1}`,name,text,cost}));
// 12 relics: permanent, drafted 1-of-3 after each rival beaten.
export const RELICS = [
  'Brass Watering Can','Wormwood Charm','First-Fruit Ribbon','Mildew-Proof Gloves',
  'Sun-Dial','Rain Chain','Seed Keeper’s Apron','Copper Bell','Old Root Crown',
  'Market Scale','Frost Lantern','The Ninth Row',
].map((name,i)=>({id:`relic-${i+1}`,name}));
export function buildDeck(rng=Math.random){
  const deck=[];
  for(const s of SEEDS){ deck.push({...s}); if(s.cost<3) deck.push({...s}); }
  for(let i=deck.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [deck[i],deck[j]]=[deck[j],deck[i]]; }
  return deck; // 36 + 24 extra cheap copies = 60-card deck
}
