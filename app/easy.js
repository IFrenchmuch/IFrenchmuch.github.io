// Noob level: the easiest one, made to play like a 150. Tannen scores every legal move, then this picks a bad one on purpose.
// g is the game, out is the engine's answer to "top 300 60", and last is the square the player just captured on, if any.
const GOOD=40/* a move that gives away less than this counts as good */,TARGETS=[[.73,60,200],[.21,250,600],[.06,600,950]]/* chance, then how much to give away: a slip, a hung piece, a hung rook or queen */;
function badMove(g,out,last,rnd=Math.random){
  const L=out.filter(x=>x.startsWith("line")).map(x=>{const w=x.split(" ");return{m:w[7],s:w[4]=="mate"?(+w[5]>0?2000:-2000):Math.max(-1500,Math.min(1500,+w[5])),mate:w[4]=="mate"?+w[5]:0}}).filter(x=>x.m),pick=l=>l[rnd()*l.length|0].m;
  if(!L.length)return null;const top=Math.max(...L.map(x=>x.s));
  // Now and then it stumbles into checkmate, so a game against it can still be lost.
  const mates=L.filter(x=>x.mate==1);if(mates.length&&rnd()<.15)return pick(mates);
  // It takes back about half the time. Never doing it would look broken.
  if(last&&rnd()<.5){const back=L.filter(x=>x.m.slice(2,4)==last&&top-x.s<GOOD);if(back.length)return pick(back)}
  const ends=x=>{const m=g.move({from:x.m.slice(0,2),to:x.m.slice(2,4),promotion:x.m[4]}),d=!!m&&g.game_over();if(m)g.undo();return d};
  let ok=L.filter(x=>x.mate!=1&&x.mate!=-1&&!ends(x));if(!ok.length)ok=L.filter(x=>x.mate!=1);if(!ok.length)ok=L;
  const bad=ok.filter(x=>top-x.s>=GOOD);if(!bad.length)return pick(ok);
  let r=rnd(),t=TARGETS.find(t=>(r-=t[0])<0)||TARGETS[0],want=t[1]+rnd()*(t[2]-t[1]);
  return pick(bad.sort((a,b)=>Math.abs(top-a.s-want)-Math.abs(top-b.s-want)).slice(0,3))}
if(typeof module!="undefined")module.exports={badMove};
