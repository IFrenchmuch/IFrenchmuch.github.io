// Where visitors' games are saved so the site's owner can look at them. With no address here, nothing is sent.
// These values are meant to be public. What anyone may read or write is decided by the storage's own rules.
const STORE={url:"https://tannen-games-default-rtdb.firebaseio.com",key:"AIzaSyD4jAaR-Xutd9vdyH37MaJli89mQi8hnl8",domain:"tannen-games.firebaseapp.com"};
// Sends one game at a time and always the newest version of it. Never gets in the way of playing.
const Sender={
  off(){try{return localStorage.getItem("tannen-private")=="1"}catch(e){return false}},
  key(){return[...crypto.getRandomValues(new Uint8Array(24))].map(b=>"abcdefghijklmnopqrstuvwxyz012345"[b&31]).join("")},
  wait:new Map,busy:false,known:new Set,
  send(k,x){if(!STORE.url||this.off())return;this.wait.set(k,{c:x.c,m:x.m,r:x.r,u:x.u,n:x.n,l:Object.entries(x.lv).map(e=>e.join("-")).join("_")+(x.t?"_troll-1":"")+(x.b?"_bot-1":"")+(x.w?"_away-"+Math.min(999,x.w):"")||"none"});this.run()},
  async run(){if(this.busy)return;this.busy=true;try{while(this.wait.size){const[k,x]=this.wait.entries().next().value;this.wait.delete(k);if(!await this.put(k,x)){/* offline: keep it for the next move, unless there's a newer one */if(!this.wait.has(k))this.wait.set(k,x);break}}}finally{this.busy=false}},
  async put(k,x){const go=first=>fetch(`${STORE.url}/games/${k}.json?print=silent`,{method:"PATCH",keepalive:true,body:JSON.stringify({...x,e:{".sv":"timestamp"},...(first?{s:{".sv":"timestamp"}}:{})})});
    try{let r=await go(!this.known.has(k));if(!r.ok&&!this.known.has(k))r=await go(false);if(r.ok)this.known.add(k);return r.ok||r.status<500/* refused: trying again won't help */}catch(e){return false}}
};
