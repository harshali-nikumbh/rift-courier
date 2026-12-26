const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const events={},elements=new Map(),storage=new Map(),stats={contexts:0,started:0,stopped:0,nodes:[],resumes:0};
function param(value=0){return {value,setValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v},cancelScheduledValues(){}}}
function audioNode(kind){const n={kind,gain:param(1),frequency:param(440),Q:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param(),connect(){},start(){stats.started++},stop(){stats.stopped++}};stats.nodes.push(n);return n}
class FakeAudioContext {
 constructor(){stats.contexts++;this.state='suspended';this.currentTime=0;this.sampleRate=8000;this.destination=audioNode('destination')}
 resume(){stats.resumes++;this.state='running';return Promise.resolve()}
 createOscillator(){return audioNode('oscillator')}createGain(){return audioNode('gain')}createDynamicsCompressor(){return audioNode('compressor')}createBiquadFilter(){return audioNode('filter')}createBufferSource(){return audioNode('buffer')}createBuffer(channels,size){const data=new Float32Array(size);return {getChannelData(){return data}}}
}
const cls={add(){},remove(){},toggle(){}},gradient={addColorStop(){}};
const ctx=new Proxy({}, {get(t,k){return k==='createLinearGradient'||k==='createRadialGradient'?()=>gradient:typeof t[k]!=='undefined'?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
function node(id){if(!elements.has(id))elements.set(id,{id,style:{},classList:cls,children:[{classList:cls},{classList:cls},{classList:cls}],innerHTML:'',textContent:'',clientWidth:1024,clientHeight:600,width:320,height:150,offsetWidth:1,addEventListener(){},setAttribute(k,v){this[k]=v},querySelector(){return {focus(){}}},querySelectorAll(){return []},getContext(){return ctx}});return elements.get(id)}
const sandbox={document:{getElementById:node,addEventListener(k,f){(events[k]??=[]).push(f)},hidden:false,fullscreenElement:null},window:{AudioContext:FakeAudioContext,addEventListener(){},matchMedia:()=>({matches:false})},navigator:{maxTouchPoints:0},devicePixelRatio:1,performance:{now:()=>0},requestAnimationFrame(){},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},console};
const js=fs.readFileSync('dist/game.js','utf8').replace('requestAnimationFrame(frame);\n})();',`render=()=>{};globalThis.test={unlockAudio,musicTick,beep,begin,beginArena,pause,resume,goMenu,finish,move,shift,controlSettings,toggleAudioSetting,click(id){$(id).onclick()},advance(t){audio.currentTime+=t;musicTick()},status(){return {scene:musicScene,step:musicStep,musicOn,effectsOn,soundOn,master:audioMix?.master.gain.value,fx:audioMix?.fx.gain.value,music:audioMix?.music.gain.value,engine:audioMix?.engine.gain.value,voices:musicVoices.size}}};})();`);
vm.runInNewContext(js,sandbox);const g=sandbox.test;
assert.equal(stats.contexts,0,'No autoplay context before interaction');
events.pointerdown[0]();assert.equal(stats.contexts,1);assert.equal(stats.resumes,1);
g.advance(.1);assert.equal(g.status().scene,'menu');
const cues=['ui','move','shiftBlue','shiftPurple','collect','gate','warning','drone','hit','emp','clear','shield','shieldHit','repair','magnet','bossStart','bossAttack','bossHit','start','win','fail','unlock','error'];
for(const cue of cues){const pre=stats.started;g.beep(cue);assert(stats.started>pre,'Missing cue: '+cue)}
g.begin();g.advance(.2);assert.equal(g.status().scene,'run');assert(g.status().engine>0);
g.pause();g.advance(.2);assert.equal(g.status().scene,'off');assert.equal(g.status().engine,0);
g.resume();g.advance(.2);assert.equal(g.status().scene,'run');
g.beginArena();g.advance(.2);assert.equal(g.status().scene,'boss');g.finish(false);g.advance(.2);assert.equal(g.status().scene,'off');
g.goMenu();g.advance(.2);assert.equal(g.status().scene,'menu');
g.controlSettings();g.click('musicToggle');g.advance(.2);assert.equal(g.status().scene,'off');assert.equal(g.status().music,0);assert.equal(storage.get('rift-courier-music'),'off');
g.click('effectsToggle');assert.equal(g.status().fx,0);let count=stats.started;g.beep('collect');assert.equal(stats.started,count);assert.equal(storage.get('rift-courier-effects'),'off');
g.click('musicToggle');g.click('effectsToggle');g.advance(.2);assert.equal(g.status().scene,'menu');
g.click('sound');assert.equal(g.status().master,0);count=stats.started;g.beep('win');assert.equal(stats.started,count);g.advance(.2);assert.equal(g.status().scene,'off');
g.click('sound');g.advance(.2);assert(g.status().master>0);assert.equal(stats.contexts,1);
sandbox.document.hidden=true;events.visibilitychange[0]();g.advance(.2);assert.equal(g.status().master,0);assert.equal(g.status().scene,'off');
sandbox.document.hidden=false;events.visibilitychange[0]();g.advance(.2);assert(g.status().master>0);assert.equal(g.status().scene,'menu');assert.equal(stats.contexts,1);
console.log('Audio: 23 event cues, one gesture-unlocked context, contextual menu/run/boss music, pause and tab hiding, independent persistent settings, master mute and restart pass.');
