// 12 rivals. Intent is always face-up with exact numbers: NEXT, THEN, THEN.
// kinds: spores (bed value -n), weed (orchard HP -n), steal (coins -n), blight (rot timer -1 all)
export const RIVALS = [
  ['MOTHER MILDEW',60,[['spores',6],['weed',4],['steal',3]]],
  ['THE APHID COURT',66,[['weed',5],['spores',7],['steal',3]]],
  ['CAPTAIN CATERPILLAR',70,[['spores',8],['spores',6],['weed',5]]],
  ['THE GREY MOULD',74,[['blight',1],['spores',8],['weed',6]]],
  ['BARON BLACKFLY',78,[['steal',5],['weed',6],['spores',9]]],
  ['THE WILT WIDOW',82,[['spores',10],['blight',1],['weed',6]]],
  ['KING THRIPS',86,[['weed',7],['steal',5],['spores',10]]],
  ['THE ROT PRIEST',90,[['blight',1],['spores',11],['blight',1]]],
  ['AUNTY APHID',94,[['spores',12],['weed',8],['steal',6]]],
  ['THE FROST COLLECTOR',98,[['weed',9],['blight',1],['spores',12]]],
  ['LORD LEAF-CURL',104,[['spores',13],['steal',7],['weed',9]]],
  ['THE LAST BLIGHT',112,[['blight',1],['spores',14],['weed',10]]],
].map(([name,target,cycle],i)=>({id:`rival-${i+1}`,name,target,cycle,boss:i%3===2}));
