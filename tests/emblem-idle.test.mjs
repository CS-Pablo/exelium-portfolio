import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Une pause doit arrêter le travail du canvas, pas seulement figer son apparence.
test('emblem-pause-stops-drawing-and-resumes', async () => {
  const frames = new Map(), observers = [], classes = new Set(['motion-paused']);
  let next = 0, draws = 0;
  const root = { classList: {
    contains: name => classes.has(name),
    add(name) { classes.add(name); changed(); },
    remove(name) { classes.delete(name); changed(); }
  } };
  function changed() { for (const o of observers) if (o.target === root) queueMicrotask(o.callback); }
  const context = { fillRect() { draws++; }, drawImage() {}, createLinearGradient() { return { addColorStop() {} }; } };
  const canvas = { clientWidth:1440, clientHeight:900, getContext:()=>context };
  const sections = Array.from({length:6}, (_, i) => ({
    dataset:{}, getBoundingClientRect:()=>({top:i*900,height:900}),
    nextElementSibling:null, parentElement:{getBoundingClientRect:()=>({bottom:5400})}
  }));
  const document = {
    documentElement:root, hidden:false,
    getElementById:id=>id==='scene'?canvas:sections[5],
    querySelectorAll:()=>sections, addEventListener() {}
  };
  root.addEventListener = () => {};
  class Image {
    complete=true; naturalWidth=1440; naturalHeight=810;
    set src(value) { queueMicrotask(()=>this.onload?.()); }
    decode() { return Promise.resolve(); }
  }
  vm.runInNewContext(fs.readFileSync(new URL('../embleme.js',import.meta.url),'utf8'), {
    document, navigator:{}, Image, devicePixelRatio:1, innerWidth:1440, innerHeight:900,
    matchMedia:()=>({matches:false,addEventListener(){}}), addEventListener(){},
    requestAnimationFrame:callback=>{frames.set(++next,callback);return next;},
    MutationObserver:class {constructor(callback){this.callback=callback;observers.push(this)}observe(target){this.target=target}},
  });
  async function advance(count) {
    for(let i=0;i<count;i++) {
      await new Promise(resolve=>setImmediate(resolve));
      const batch=[...frames.values()];frames.clear();batch.forEach(callback=>callback(i*16+16));
    }
  }
  await advance(12);
  assert(classes.has('anime'),'le canvas doit montrer une image reçue');
  const stopped=draws;
  await advance(12);
  assert.equal(draws,stopped,'la pause ne doit pas entretenir une boucle de dessin');
  assert.equal(frames.size,0);
  root.classList.remove('motion-paused');
  await advance(20);
  assert(draws>stopped,'les animations doivent reprendre');
  root.classList.add('motion-paused');
  await advance(12);
  const pausedAgain=draws;
  await advance(12);
  assert.equal(draws,pausedAgain);
  assert.equal(frames.size,0);
});
