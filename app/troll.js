// The owner can move pieces in somebody's live game, legal or not. In a saved game that shows up as r + from + to, like "re2e5".
const MEDDLE=/^r([a-h][1-8])([a-h][1-8])$/;
// The position after picking up the piece on one square and dropping it on another, or nothing when the game couldn't go on from there.
function teleport(fen,from,to,piece){const c=new Chess(fen),a=c.get(from),b=c.get(to);if(!a||from==to||(piece&&a.color+a.type.toUpperCase()!=piece)||b?.type=="k"||(a.type=="p"&&/[18]/.test(to[1])))return null;
  if(b)c.remove(to);c.remove(from);if(!c.put(a,to))return null;const is=(s,k,t)=>{const p=c.get(s);return p&&p.color==k&&p.type==t},f=c.fen().split(" "),o=fen.split(" ");
  f[2]=[..."KQkq"].filter(k=>{const w=k<"a",r=w?"1":"8",s=w?"w":"b";return o[2].includes(k)&&is("e"+r,s,"k")&&is((k.toLowerCase()=="k"?"h":"a")+r,s,"r")}).join("")||"-";f[3]="-";f[4]="0";
  const out=f.join(" ");f[1]=f[1]=="w"?"b":"w";return new Chess(f.join(" ")).in_check()?null/* the side that just moved would lose its king */:out}
// Plays a saved game through. Gives the board at the end and every step, or nothing when a move is impossible.
function replay(m){let c=new Chess;const steps=[];for(const u of String(m||"").split("_").slice(0,1200)){const r=MEDDLE.exec(u);if(r){const f=teleport(c.fen(),r[1],r[2]);if(!f)return null;c=new Chess(f);steps.push({u,troll:true,san:`${r[1]} to ${r[2]}?!`,from:r[1],to:r[2],fen:f});continue}
    const v=/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u)&&c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});if(!v)return null;steps.push({u:v.from+v.to+(v.promotion||""),san:v.san,from:v.from,to:v.to,fen:c.fen()})}
  return{c,steps}}
// Move numbers, skipping the owner's extra moves.
function numbered(steps){let n=0;return steps.map(s=>s.troll?`(${s.san})`:n++%2?s.san:`${(n+1)/2}. ${s.san}`)}
