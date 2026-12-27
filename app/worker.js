// Runs Tannen inside the browser: gives it a clock and a place to print.
let X, buf = "", dec = new TextDecoder, enc = new TextEncoder;
const say = t => postMessage(t), mem = () => new DataView(X.memory.buffer);
const wasi = {
  fd_write(fd, v, n, out) { const m = mem(); let k = 0; for (let i = 0; i < n; i++) { const p = m.getUint32(v + i * 8, true), l = m.getUint32(v + i * 8 + 4, true); buf += dec.decode(new Uint8Array(X.memory.buffer, p, l).slice()); k += l; } m.setUint32(out, k, true); const a = buf.split("\n"); buf = a.pop(); a.forEach(say); return 0; },
  clock_time_get(id, p, out) { mem().setBigUint64(out, BigInt(Math.floor((performance.timeOrigin + performance.now()) * 1000)) * 1000n, true); return 0; },
  random_get(p, n) { crypto.getRandomValues(new Uint8Array(X.memory.buffer, p, n)); return 0; },
  environ_sizes_get(a, b) { mem().setUint32(a, 0, true); mem().setUint32(b, 0, true); return 0; },
  proc_exit(c) { throw Error("engine stopped " + c); }
};
const run = s => { const b = enc.encode(s), p = X.room(b.length); new Uint8Array(X.memory.buffer, p, b.length).set(b); X.line(p, b.length, b.length); };
onmessage = async e => {
  try {
    if (typeof e.data != "string") { X = (await WebAssembly.instantiate(e.data, { wasi_snapshot_preview1: new Proxy(wasi, { get: (o, k) => o[k] || (() => 0) }) })).exports; X._initialize && X._initialize(); run("ucinewgame"); say("ready"); }
    else run(e.data);
  } catch (x) { say("crash " + x.message); }
};
