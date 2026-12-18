// Tiny synthesized sounds — no audio files. Plant thock, water splash, harvest chime, rot buzz.
let ctx=null;
function tone(freq,dur,type='sine',gain=0.08,slide=0){
  try{
    ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type=type; o.frequency.value=freq;
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),ctx.currentTime+dur);
    g.gain.setValueAtTime(gain,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+dur);
  }catch(e){/* sound is optional */}
}
export const sfx = {
  plant:()=>tone(180,0.12,'triangle',0.1,-80),
  water:()=>tone(700,0.25,'sine',0.06,-420),
  harvest:()=>{tone(660,0.15); setTimeout(()=>tone(990,0.25),90);},
  burn:()=>tone(120,0.35,'sawtooth',0.05,240),
  rot:()=>tone(90,0.4,'square',0.06,-30),
  win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,0.3),i*130)),
  lose:()=>[392,330,262,196].forEach((f,i)=>setTimeout(()=>tone(f,0.35),i*160)),
};
