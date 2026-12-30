// Runs one chess engine. The page passes "#name|address of the engine's .wasm file".
const [name,wasm]=decodeURIComponent(self.location.hash.slice(1)).split("|"),queue=[];let run=null;
const send=c=>{for(const l of c.split("\n"))run(l)};
self.onmessage=e=>run?send(e.data):queue.push(e.data);
importScripts("/app/engines/"+name+".js");
EngineModule({arguments:[],locateFile:()=>wasm,print:t=>self.postMessage(t),printErr:t=>console.warn(t)}).then(m=>{run=l=>m.ccall("uci_line",null,["string"],[l]);queue.splice(0).forEach(send)}).catch(e=>setTimeout(()=>{throw e}));
