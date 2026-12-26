const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
function harness(options={}){
 const elements=new Map(), store=options.store||new Map();
 const cls={add(){},remove(){},toggle(){}};
 const gradient={addColorStop(){}};const fakeCtx=new Proxy({}, {get(t,k){return k==='createLinearGradient'||k==='createRadialGradient'?()=>gradient:typeof t[k]!=='undefined'?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
 function node(id){if(!elements.has(id))elements.set(id,{id,style:{},classList:cls,children:[{classList:cls},{classList:cls},{classList:cls}],innerHTML:'',textContent:'',clientWidth:options.width||1200,clientHeight:options.height||800,width:320,height:150,offsetWidth:1,addEventListener(){},setAttribute(){},querySelector(){return {focus(){}}},querySelectorAll(){return []},getContext(){return fakeCtx}});return elements.get(id)}
 const sandbox={document:{getElementById:node,addEventListener(){},hidden:false,fullscreenElement:null},window:{addEventListener(){},matchMedia:()=>({matches:!!options.mobile})},navigator:{maxTouchPoints:options.mobile?5:0},devicePixelRatio:1,performance:{now:()=>0},requestAnimationFrame(){},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},console};
 let js=fs.readFileSync('dist/game.js','utf8').replace('requestAnimationFrame(frame);\n})();',`render=()=>{};soundOn=false;globalThis.test={begin,beginTraining,beginEndless,beginDaily,beginArena,shieldPower,dailyConfig,shift,move,frame,fireEMP,gestureStart,gestureMove,gestureEnd,gestureCancel,setArrows,chooseTheme,themeMenu,drawThemePreview,renderWorld(){drawSky(0);drawEnvironment();drawRoad(0);weather()},resize,goMenu,pause,resume,controlSettings,closeControls,viewport(w,h){C.clientWidth=w;C.clientHeight=h;resize()},click(id){$(id).onclick()},select(i){chosen=i},status(){return {state,mode,trained,lessonIndex,orientationBlocked,showArrows,viewTime,viewDist,shake,hitUntil,themeIndex,ownedThemes:[...ownedThemes],coins,dist,phase,lane,playerX,health,cores,energy,neutralized,unlocked,boss:boss?{...boss,danger:[...boss.danger]}:null,open:bossOpen(),dailyRewardDay,dailyBestScore,dailyGoal,dailyKeys,shieldUntil,objects:objects.map(x=>({...x})),target:contracts[chosen].locks.length}},setTime(v){last=v},store:localStorage};})();`);
 vm.runInNewContext(js,sandbox);
 return sandbox.test;
}
function play(g,i,shiftEnabled=true,start='mission'){g.select(i);g.setTime(0);if(start==='mission')g.begin();else if(start==='daily')g.beginDaily();else g.beginArena();let time=0;
 for(let t=0;t<7000;t++){
  let st=g.status();if(st.state!=='running')return st;
  if(st.boss){if(!st.boss.fired&&st.boss.danger.includes(st.lane)){let target=[0,1,2].find(i=>!st.boss.danger.includes(i));g.move(Math.sign(target-st.lane))}if(st.open){if(st.phase!==st.boss.color)g.shift();else if(st.energy>=40)g.fireEMP()}time+=16.6667;g.frame(time);continue}
  let near=st.objects.filter(o=>!o.done&&o.at-st.dist>=8.2).sort((a,b)=>a.at-b.at);
  if(near.length&&near[0].at-st.dist-8.2<50){
    const row=near.filter(o=>o.at===near[0].at),o=row[0];
    if(o.type==='wall'&&shiftEnabled&&o.phase!==st.phase)g.shift();
    else if(o.type==='drone'&&o.locked){if(st.lane===o.lane)g.move(st.lane===2?-1:1)}
    else{const crystal=row.find(a=>a.type==='crystal');if(crystal&&crystal.lane!==st.lane)g.move(Math.sign(crystal.lane-st.lane))}
  }
  time+=16.6667;g.frame(time);
 }
 throw Error('contract never ended');
}
let g=harness();
for(let i=0;i<8;i++){const s=play(g,i);assert.equal(s.state,'gameover');assert.equal(s.cores,s.target);assert(s.health>0);assert.equal(s.unlocked,Math.min(7,i+1));console.log('Contract',i+1,'completed:',s.cores,'cores;',s.health,'hull')}
let noShift=harness(),failed=play(noShift,0,false);assert(failed.cores<failed.target);assert.equal(failed.unlocked,0);console.log('No phase changes: delivery rejected and next contract remains locked.');
let emp=harness();emp.begin();let pre=emp.status();emp.fireEMP();let post=emp.status();assert.equal(post.energy,pre.energy-40);assert.equal(post.cores,0);assert(post.neutralized>0);assert(post.objects.filter(o=>o.type==='wall').every(o=>!o.done));console.log('EMP uses charge, disables hazards, cannot bypass phase locks.');

// Interactive training uses the same two controls and physical collision rules as missions.
const tutorial=harness();tutorial.beginTraining();let now=0;
function tickUntil(test,predicate,limit=1000){for(let t=0;t<limit;t++){if(predicate(test.status()))return;now+=16.6667;test.frame(now)}throw Error('Expected lesson or game state never arrived: '+JSON.stringify(test.status()))}
assert.equal(tutorial.status().lessonIndex,0);
tutorial.move(-1);assert.equal(tutorial.status().lessonIndex,1);
tutorial.move(1);assert.equal(tutorial.status().lessonIndex,2);
tutorial.shift();assert.equal(tutorial.status().lessonIndex,3);
tickUntil(tutorial,s=>s.lessonIndex===4);assert.equal(tutorial.status().cores,1);
tutorial.shift();tickUntil(tutorial,s=>s.lessonIndex===6);assert.equal(tutorial.status().cores,2);
let target=tutorial.status().objects[0].lane;while(tutorial.status().lane!==target)tutorial.move(Math.sign(target-tutorial.status().lane));
tickUntil(tutorial,s=>s.lessonIndex===7);tutorial.move(tutorial.status().lane===2?-1:1);
tickUntil(tutorial,s=>s.lessonIndex===8);tutorial.fireEMP();assert.equal(tutorial.status().lessonIndex,9);tutorial.shieldPower();assert.equal(tutorial.status().lessonIndex,10);tickUntil(tutorial,s=>s.trained);assert.equal(tutorial.status().state,'gameover');assert.equal(tutorial.status().trained,true);
assert.equal(tutorial.store.getItem('rift-courier-trained'),'yes');console.log('All eleven hands-on lessons complete; training saved.');
const endless=harness();endless.beginEndless();let clock=0;
for(let i=0;i<9500;i++){let st=endless.status();if(st.state!=='running')break;if(st.dist>2400)break;
 let near=st.objects.filter(o=>!o.done&&o.at-st.dist>=8.2).sort((a,b)=>a.at-b.at);
 if(near.length&&near[0].at-st.dist-8.2<50){const row=near.filter(o=>o.at===near[0].at),o=row[0];if(o.type==='wall'&&o.phase!==st.phase)endless.shift();else if(o.type==='drone'&&o.locked){if(st.lane===o.lane)endless.move(st.lane===2?-1:1)}else{const c=row.find(o=>o.type==='crystal');if(c&&c.lane!==st.lane)endless.move(Math.sign(c.lane-st.lane))}}
 clock+=16.6667;endless.frame(clock);
}
assert(endless.status().dist>2400);assert.equal(endless.status().state,'running');assert(!endless.status().objects.some(o=>o.type==='extract'));console.log('Endless course keeps generating past 2,400 m.');
assert(g.status().coins>0);assert.equal(String(g.status().coins),g.store.getItem('rift-courier-coins'));console.log('Missions earn persistent coins.');

const arena=harness();let bossResult=play(arena,0,true,'arena');assert.equal(bossResult.state,'gameover');assert.equal(bossResult.neutralized,3);assert(bossResult.health>0);assert.equal(bossResult.coins,0);console.log('Boss practice: dodge, match color, fire three blasts; no coin farming.');
const d1=harness(),d2=harness();d1.beginDaily();d2.beginDaily();assert.equal(JSON.stringify(d1.status().objects),JSON.stringify(d2.status().objects));assert.equal(d1.status().dailyGoal,d2.status().dailyGoal);console.log('Daily course is deterministic.');
const daily=harness();let dResult=play(daily,0,true,'daily');assert(dResult.cores>=dResult.dailyKeys);assert.equal(dResult.state,'gameover');assert(dResult.dailyRewardDay);let first=dResult.coins;let repeat=play(daily,0,true,'daily');assert.equal(repeat.cores,dResult.cores);assert.equal(first-(repeat.coins-first),35);console.log('Daily challenge awards its 35-coin bonus once.');

// Phone orientation and input regression tests.
const settingsStore=new Map(),phone=harness({mobile:true,width:360,height:740,store:settingsStore});
phone.beginTraining();assert(phone.status().orientationBlocked);phone.move(-1);phone.frame(1000);assert.equal(phone.status().lane,1);assert.equal(phone.status().viewTime,0);
phone.viewport(740,360);assert(!phone.status().orientationBlocked);
function pointer(x,y,id=1){return {clientX:x,clientY:y,pointerId:id,button:0}}
phone.gestureStart(pointer(220,170));phone.gestureMove(pointer(170,173));assert.equal(phone.status().lane,0);assert.equal(phone.status().lessonIndex,1);
phone.gestureMove(pointer(315,173));phone.gestureEnd(pointer(315,173));assert.equal(phone.status().lane,0);
phone.gestureStart(pointer(130,130));phone.gestureMove(pointer(136,220));phone.gestureEnd(pointer(136,220));assert.equal(phone.status().lane,0);
phone.gestureStart(pointer(130,130));phone.gestureCancel(pointer(130,130));phone.gestureEnd(pointer(220,130));assert.equal(phone.status().lane,0);
phone.gestureStart(pointer(130,130));phone.gestureMove(pointer(180,130));phone.gestureEnd(pointer(180,130));assert.equal(phone.status().lessonIndex,2);
assert.equal(phone.status().showArrows,false);phone.click('arrowToggle');assert(phone.status().showArrows);
phone.pause();phone.click('pauseControls');assert.equal(phone.status().state,'controls');phone.click('swipeOnly');assert.equal(phone.status().showArrows,false);phone.click('swipeArrows');phone.click('controlBack');assert.equal(phone.status().state,'paused');phone.resume();assert.equal(phone.status().state,'running');
const another=harness({mobile:true,width:740,height:360,store:settingsStore});assert(another.status().showArrows);another.begin();another.click('left');assert.equal(another.status().lane,0);
another.viewport(360,740);assert(another.status().orientationBlocked);let held=another.status().dist;another.frame(1000);another.frame(2000);assert.equal(another.status().dist,held);another.click('portraitPlay');assert(!another.status().orientationBlocked);another.frame(2016);assert(another.status().dist>held);
console.log('Mobile: rotation freezes gameplay, landscape resumes, immediate swipes move exactly one lane, vertical/cancelled swipes ignored, arrow choice persists, portrait fallback works.');


// Theme shop: real coin economy, permanent ownership, selection and cosmetic-only courses.
const worldStore=new Map([['rift-courier-coins','60']]),world=harness({store:worldStore});
assert.equal(world.status().themeIndex,0);assert.equal(world.chooseTheme(2),false);assert.equal(world.status().coins,60);
assert.equal(world.chooseTheme(1),true);assert.equal(world.status().coins,0);assert.equal(world.status().themeIndex,1);assert(world.status().ownedThemes.includes(1));
assert(world.chooseTheme(0));assert(world.chooseTheme(1));assert.equal(world.status().coins,0);
const reopened=harness({store:worldStore});assert.equal(reopened.status().themeIndex,1);assert(reopened.status().ownedThemes.includes(1));assert.equal(reopened.status().coins,0);
const every=harness({store:new Map([['rift-courier-coins','1000']])}),original=harness();original.begin();const course=JSON.stringify(original.status().objects);
for(let i=0;i<6;i++){assert(every.chooseTheme(i));every.begin();assert.equal(JSON.stringify(every.status().objects),course);every.renderWorld();every.goMenu()}
assert.equal(every.status().coins,150);every.themeMenu();assert.equal(every.status().themeIndex,5);assert.equal(every.status().coins,150);
console.log('Themes: five paid-in-coins worlds, no double charge, invalid/over-budget purchase blocked, ownership persists, all six scenes render and course geometry unchanged.');

// Regression: a completed/failed run must not leave the menu shaking or scrolling.
const menuTest=harness();
const finished=play(menuTest,0,false);assert.equal(finished.state,'gameover');
assert.equal(finished.shake,0);
const earnedBefore=finished.coins;
menuTest.click('home');
let home=menuTest.status();assert.equal(home.state,'menu');assert.equal(home.viewDist,0);assert.equal(home.viewTime,0);assert.equal(home.shake,0);assert.equal(home.objects.length,0);
menuTest.setTime(0);
for(let t=1;t<=240;t++)menuTest.frame(t*16.6667);
let after=menuTest.status();assert.equal(after.state,'menu');assert.equal(after.viewDist,home.viewDist);assert.equal(after.viewTime,home.viewTime);assert.equal(after.shake,0);assert.equal(after.coins,earnedBefore);
menuTest.begin();menuTest.setTime(0);menuTest.frame(100);let active=menuTest.status();assert(active.dist>0);
menuTest.pause();menuTest.click('pauseControls');menuTest.frame(200);menuTest.frame(250);let inSettings=menuTest.status();assert.equal(inSettings.viewTime,active.viewTime);assert.equal(inSettings.viewDist,active.viewDist);
menuTest.click('controlBack');menuTest.resume();menuTest.frame(266);assert(menuTest.status().dist>active.dist);
menuTest.goMenu();assert.equal(menuTest.status().viewTime,0);assert.equal(menuTest.status().shake,0);
g.click('home');g.setTime(0);g.frame(16);assert.equal(g.status().state,'menu');assert.equal(g.status().viewDist,0);
tutorial.click('home');tutorial.setTime(0);tutorial.frame(16);assert.equal(tutorial.status().state,'menu');assert.equal(tutorial.status().viewTime,0);assert(tutorial.status().trained);
console.log('v0.6.1: success, failure, practice and pause-settings return to a steady menu without refreshing. Stored rewards and settings survive.');
