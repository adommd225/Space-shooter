window.SELECTED_NAME="Franio";

/* extracted script block */



(()=>{
const root=document.getElementById('dr-space'); if(!root) return;
const ships=["assets/embedded-c2bb1d1f333140774adc.png","assets/embedded-cfae9e22beb1c6ee2b60.png","assets/embedded-c566ba57699f97eb2155.png","assets/embedded-26ddd62242512264264a.png"];
const shipNames=['P1 · Interceptor','P2 · Heavy','P3 · Striker','P4 · Phantom'];
const shipStats=[{speed:2.5,rate:12,damage:3,durability:4,shield:3,maxHp:100,color:'#3ce6ff',shot:'#48eaff'},{speed:1.2,rate:17,damage:10,durability:10,shield:10,maxHp:220,color:'#ff9a42',shot:'#ffad4d'},{speed:1.425,rate:10,damage:7,durability:6,shield:5,maxHp:140,color:'#ff5578',shot:'#59e8ff'},{speed:2.8,rate:14,damage:7,durability:5,shield:4,maxHp:120,color:'#bd72ff',shot:'#5af5ff'}];
const shipAnimData=[{"flight":["assets/embedded-4bf3cc36399704427a2b.png","assets/embedded-8454fbd7eb2cce543d15.png","assets/embedded-a9bd86cdc4b2b0f16ba7.png","assets/embedded-cec298456d08b99568de.png","assets/embedded-b1af159db1e68ad422fb.png","assets/embedded-0343153f8565497ae4de.png"],"left":["assets/embedded-ccad5f313281d774204f.png","assets/embedded-56cdecfaa84f9014601d.png","assets/embedded-c149cb7f36be81ecd031.png","assets/embedded-725f642103eb13991b34.png"],"right":["assets/embedded-4e6437bae57dfc8ec55c.png","assets/embedded-fe0afba0d7d2a255bba4.png","assets/embedded-519208261e4e3d828799.png","assets/embedded-519208261e4e3d828799.png"],"boost":["assets/embedded-2972d325dae395c3fac4.png","assets/embedded-5f777d688032554b7350.png","assets/embedded-45a408caf0853f0b9d31.png","assets/embedded-f5ad11255a30f8fd146a.png"],"brake":["assets/embedded-423200506d1faaf0056d.png","assets/embedded-abfe757d4d3f68684d4c.png","assets/embedded-97e63853423e883ecc15.png","assets/embedded-84b3147eeb86ec465f90.png"]},{"flight":["assets/embedded-c730e83189e37f8e222d.png","assets/embedded-7deb6dc991671c0c7b69.png","assets/embedded-0fbf469e8028d24b9674.png","assets/embedded-919cfa70a184224261ea.png","assets/embedded-ecf31c2a40ccbb231a3a.png","assets/embedded-9af22fd1ab6dd05c77b0.png"],"left":["assets/embedded-111f03b4f98dfcd71dc4.png","assets/embedded-59ed88e6b065b7439b65.png","assets/embedded-2d051be2ca735c69c7fe.png","assets/embedded-2d051be2ca735c69c7fe.png"],"right":["assets/embedded-a2f004df755e27ba5930.png","assets/embedded-580b4624c21501ce0f9f.png","assets/embedded-d1ed952640d348261bd6.png","assets/embedded-d1ed952640d348261bd6.png"],"boost":["assets/embedded-8f688a4fd4f4b7e348d0.png","assets/embedded-2f70910ff6a68d423c4c.png","assets/embedded-0660bf294c5d5e401be8.png","assets/embedded-88090f43d5777abcea11.png"],"brake":["assets/embedded-cdc74d4bb9f0fe53ac2e.png","assets/embedded-d59ac41395e13e163197.png","assets/embedded-0c52aa0ee6c92c8bd026.png","assets/embedded-7736792394399f781a91.png"]},{"flight":["assets/embedded-cd43147d5f97e9e26ed5.png","assets/embedded-42be38e1019cf6ec199e.png","assets/embedded-210c8b9f99198126b347.png","assets/embedded-3727588d9919f2651ced.png","assets/embedded-d913f9a708aafc5f109e.png","assets/embedded-9af0b9f701c7c917cb84.png"],"left":["assets/embedded-d86472938f8476000653.png","assets/embedded-bd493afac66c0d547965.png","assets/embedded-7648b6a6fe7972fa907f.png","assets/embedded-7648b6a6fe7972fa907f.png"],"right":["assets/embedded-80c3f1ed79b8e6fc301d.png","assets/embedded-6bd71eaccdc0ae810069.png","assets/embedded-0a8f2ce332ed4428935b.png","assets/embedded-0a8f2ce332ed4428935b.png"],"boost":["assets/embedded-3aa21592d6ba8549e2d3.png","assets/embedded-4bacfcca2ab3cb01e776.png","assets/embedded-888233651787378b7f49.png","assets/embedded-efcaeeabd1fd6e49e132.png"],"brake":["assets/embedded-5fe2360c67da435bcae8.png","assets/embedded-4e4c642293642a923442.png","assets/embedded-4b0c88b7703bc682eeff.png","assets/embedded-99509e375acd3e87645a.png"]}];
const laserData=[["assets/embedded-b84c3f7ddbbc34dfd070.png","assets/embedded-72df7156fb5d8151379b.png","assets/embedded-61fbdeefc580164169ca.png"],["assets/embedded-c0e3b254c3ee7cce8b71.png","assets/embedded-7b211f2e5da416c8c09c.png","assets/embedded-60d15e1a9c80ef87d6bd.png"],["assets/embedded-826422d53e2edcc19cb2.png","assets/embedded-023e5bead62249118f3c.png","assets/embedded-b4611c98b0b7e2713bd9.png"],['assets/embedded-0ecafcfe1424c26f4187.png']];
const shipAnimImgs=shipAnimData.map(model=>Object.fromEntries(Object.entries(model).map(([state,urls])=>[state,urls.map(url=>{const im=new Image();im.src=url;return im;})])));
const approvedShipFrameData=[["assets/embedded-c2bb1d1f333140774adc.png","assets/embedded-c2bb1d1f333140774adc.png","assets/embedded-8673dd94adbcb334fd95.png","assets/embedded-e23e5a9a3388a034192a.png"],["assets/embedded-cfae9e22beb1c6ee2b60.png","assets/embedded-cfae9e22beb1c6ee2b60.png","assets/embedded-1f47a49a61515ee94210.png","assets/embedded-0ef4aff61131f0db1e7c.png"],["assets/embedded-c566ba57699f97eb2155.png","assets/embedded-c566ba57699f97eb2155.png","assets/embedded-020728b189aa9cf858d7.png","assets/embedded-5cde7d55cd3d2c7993fa.png"],["assets/embedded-26ddd62242512264264a.png","assets/embedded-26ddd62242512264264a.png","assets/embedded-800c6689a4563c748a2d.png","assets/embedded-78eed0c2d09fa9903347.png"]];
const approvedShipFrames=approvedShipFrameData.map(row=>row.map(url=>{const im=new Image();im.src=url;return im;}));
const laserImgs=laserData.map(frames=>frames.map(url=>{const im=new Image();im.src=url;return im;}));
const cards=document.getElementById('dr-shipcards');

let arrakisBackgroundOffset=0,arrakisDustOffset=0;
let selected=0,mode='select',last=0,raf=0,frame=0,score=0,wave=1,scrap=0,baseTransition=null,upgrades={armor:0,hearts:0,engine:0,weapon:0,energy:0,missiles:0},boughtThisVisit={},lives=0,ship,shots=[],enemyShots=[],enemies=[],meteors=[],powers=[],particles=[],boss=null,spawnTimer=0,kills=0,stars=[];
ships.forEach((url,i)=>{const card=document.createElement('button');card.className='dr-ship'+(i===0?' sel':'');const st=shipStats[i];const rows=[['Szybkość',Math.round(st.speed===2.5?10:st.speed===1.2?2:st.speed===1.425?7:10)],['Szybkostrzelność',[10,5,9,7][i]],['Siła obrażeń',st.damage],['Wytrzymałość',st.durability],['Tarcza',st.shield]];card.innerHTML=`<img alt=""><div class="dr-shipinfo"><b>${shipNames[i]}</b><small>${['Lekki i zwrotny myśliwiec','Ciężki krążownik · EMP co 15 s','Myśliwiec szturmowy · laser co 25 strzałów','Eksperymentalny · Phase Shift co 12 s'][i]}</small><div class="dr-stats">${rows.map(([label,value])=>`<span>${label}</span><i aria-label="${label}: ${value} na 10"><em style="width:${value*10}%"></em></i>`).join('')}</div><small class="dr-hp-label">Maks. HP: ${st.maxHp}</small></div>`;card.querySelector('img').src=url;card.onclick=()=>selectShip(i);cards.appendChild(card);});
function selectShip(i){selected=i;[...cards.children].forEach((c,j)=>c.classList.toggle('sel',i===j));}
const pilotCards=document.getElementById('dr-pilotcards');
const pilotData=[
 {name:'BETIK',role:'Admirał Porządku',avatar:'assets/embedded-779ef74ed3c48735c3a0.webp',color:'#c18aff',desc:'Zawsze ma rację. A jeśli nie ma — patrz punkt pierwszy. Wprowadza porządek nawet w samym środku galaktycznej bitwy.',perks:['+20% czasu działania bonusów','+15% względnej szansy na drop bonusów'],special:'PHASE SHIFT: wydłuża działanie fazy P4 o 1 sekundę.'},
 {name:'KSAWERY',role:'Mistrz Strategii',avatar:'assets/embedded-6ee39f0242c403bde016.webp',color:'#ff6574',desc:'Czyta, myśli, analizuje i gra. Zanim przeciwnik zorientuje się, co się dzieje, Ksawery ma już plan B, C i D.',perks:['+10% obrażeń pocisków','+5% szybkostrzelności'],special:'SALWA: co 30 sekund wystrzeliwuje dodatkową serię 5 pocisków.'},
 {name:'FRANEK',role:'Artysta Zagłady',avatar:'assets/embedded-53f5f1184e0f107ea6a6.webp',color:'#55cfff',desc:'Sportowiec, artysta i odkrywca. Ma refleks mistrza, głowę pełną pomysłów i niekończącą się ciekawość świata.',perks:['+10% maksymalnego HP','+15% szybkości regeneracji tarczy'],special:'AWARYJNA OSŁONA: raz na falę automatycznie blokuje jedno trafienie.'}
];
let selectedPilot=0;
pilotData.forEach((p,i)=>{
 const card=document.createElement('button');card.type='button';card.className='dr-pilot'+(i===0?' sel':'');
 card.innerHTML='<span class="dr-pilot-avatar" style="border-color:'+p.color+'"><img src="'+p.avatar+'" alt="Awatar pilota '+p.name+'" /></span><span><b>'+p.name+' · '+p.role+'</b><small>'+p.desc+'</small><span class="pilot-perks">'+p.perks.join(' · ')+'<br><strong>SPECJALNA:</strong> '+p.special+'</span></span>';
 card.onclick=()=>selectPilot(i);pilotCards.appendChild(card);
});
function selectPilot(i){selectedPilot=i;[...pilotCards.children].forEach((c,j)=>c.classList.toggle('sel',i===j));}
let gameWorld='space';
function showPilotSelect(){const s=document.getElementById('dr-select'),p=document.getElementById('dr-pilot-select');s.hidden=true;s.classList.add('dr-hidden');p.hidden=false;p.classList.remove('dr-hidden');setAudioButtonVisible(true);}
function showShipSelect(){const s=document.getElementById('dr-select'),p=document.getElementById('dr-pilot-select');p.hidden=true;p.classList.add('dr-hidden');s.hidden=false;s.classList.remove('dr-hidden');setAudioButtonVisible(false);}
document.getElementById('dr-launch').textContent='▶ START MISJI';
document.getElementById('dr-launch').onclick=startGame;
document.getElementById('dr-ship-back').onclick=showPilotSelect;
document.getElementById('dr-pilot-launch').onclick=showShipSelect;

const canvas=document.getElementById('dr-canvas'),ctx=canvas.getContext('2d');const desktopLayout=window.matchMedia('(min-width: 900px) and (orientation: landscape)').matches;const W=desktopLayout?1440:480,H=desktopLayout?810:900;canvas.width=W;canvas.height=H;
const stationMapImg=new Image();stationMapImg.src='assets/embedded-ea6da0aa91530e64e92d.png';
const dockingHangarImg=new Image();dockingHangarImg.src='assets/embedded-de806cb65b5ab590620a.jpg';

// Arrakis-specific animated hostile projectiles: one 4-frame sheet per enemy type.
const arrakisProjectileSources=[
"assets/embedded-b0f0f65717e4f85301d4.png",
"assets/embedded-5f2b8fcf54cbdecd9ffa.png",
"assets/embedded-da12380d0a540fe3560b.png",
"assets/embedded-71c9f42971bafe67f355.png",
"assets/embedded-1bd2d6f06390edeceecc.png",
"assets/embedded-0c8950a2c08ecdd857fe.png",
"assets/embedded-60b851facc397a08ca51.png",
"assets/embedded-661261c4ceb481f3b62e.png",
"assets/embedded-59c4d62522edfc968387.png",
"assets/embedded-9e9022035703487504eb.png"
];
const arrakisProjectileImgs=arrakisProjectileSources.map(src=>{const im=new Image();im.src=src;return im;});
const enemyImgs=["assets/embedded-37ae9c0880def0318b6b.png","assets/embedded-1df0371db8a23d60e2c7.png","assets/embedded-d66ba000e36db1924f85.png","assets/embedded-b38a89651cfd971a065a.png","assets/embedded-d079385479fd994643dc.png","assets/embedded-8ef5617240b5aa0e9326.png","assets/embedded-6fd4b85abf365b2d9c31.png","assets/embedded-a9cc606d06c865396695.png","assets/embedded-ab135a9b81cbcbd5682d.png","assets/embedded-e087983fdd41bde756f1.png",'assets/embedded-0ecafcfe1424c26f4187.png'].map(url=>{const im=new Image();im.src=url;return im;});
ctx.imageSmoothingEnabled=false;
const spaceBackground=new Image();spaceBackground.src='assets/embedded-70435891f1a1719d7e11.jpg';

// v91: load the approved enemy pack from the repository ZIP without duplicating binary assets.
const volcanicEnemyImages=[];
const volcanicEnemyScales=[1,1.15,.9,1.7,2.1,.65,1.45,2.5,1.25,2.6];
let volcanicPackReady=false,volcanicPackPromise=null,volcanicBg=new Image(),volcanicScrollY=0,volcanicWaveSpawned=0;
volcanicBg.src=encodeURI('Molten Rift_ Volcanic Lava Landscape.png');
function loadVolcanicPack(){
 if(volcanicPackPromise)return volcanicPackPromise;
 volcanicPackPromise=(async()=>{
  if(!window.JSZip)throw new Error('JSZip unavailable');
  const response=await fetch('assets/space_shooter_enemy_pack_v1.zip');
  if(!response.ok)throw new Error('Enemy pack download failed: '+response.status);
  const zip=await JSZip.loadAsync(await response.arrayBuffer());
  const files=['01_tie_raider','02_scorpion_wing','03_desert_ornithopter','04_heavy_bomber','05_kiln_cruiser','06_eye_probe','07_gunship','08_moloch_destroyer','09_interceptor','10_military_transport'];
  for(const name of files){
   const blob=await zip.file('animations/'+name+'_idle.gif').async('blob');
   const image=new Image();image.src=URL.createObjectURL(blob);volcanicEnemyImages.push(image);
  }
  volcanicPackReady=true;
 })().catch(err=>{console.error('Volcanic enemy pack:',err);volcanicPackPromise=null;});
 return volcanicPackPromise;
}

const spaceGradient=ctx.createLinearGradient(0,0,0,H);
spaceGradient.addColorStop(0,'#07132c');spaceGradient.addColorStop(.55,'#090b20');spaceGradient.addColorStop(1,'#130b24');
const keys={};let pointer=null,touchFire=false;let missiles=[];
addEventListener('keydown',e=>{if(root.style.display!=='block')return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true;if((e.key==='p'||e.key==='P'||e.key==='Escape')&&mode==='play')pause();else if((e.key==='p'||e.key==='P'||e.key==='Escape')&&mode==='pause')resume();});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function localPoint(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
canvas.addEventListener('pointerdown',e=>{pointer=localPoint(e);touchFire=true;canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(pointer)pointer=localPoint(e);});
canvas.addEventListener('pointerup',()=>{pointer=null;touchFire=false;});
canvas.addEventListener('pointercancel',()=>{pointer=null;touchFire=false;});
document.getElementById('dr-launch').onclick=startGame;
document.getElementById('dr-return').onclick=()=>{location.reload();};
document.getElementById('dr-resume').onclick=resume;
document.getElementById('dr-restart').onclick=()=>startGame();
document.getElementById('dr-buy-armor').onclick=()=>buyUpgrade('armor');document.getElementById('dr-buy-hearts').onclick=()=>buyUpgrade('hearts');document.getElementById('dr-buy-engine').onclick=()=>buyUpgrade('engine');document.getElementById('dr-buy-weapon').onclick=()=>buyUpgrade('weapon');document.getElementById('dr-buy-energy').onclick=()=>buyUpgrade('energy');document.getElementById('dr-buy-missiles').onclick=()=>buyUpgrade('missiles');document.getElementById('dr-buy-repair').onclick=()=>buyRepair();document.getElementById('dr-hangar-continue').onclick=leaveHangar;document.getElementById('dr-again').onclick=()=>startGame();
document.getElementById('dr-menu').onclick=()=>{mode='select';document.getElementById('dr-over').classList.add('dr-hidden');document.getElementById('dr-game').classList.add('dr-hidden');document.getElementById('dr-hangar').classList.add('dr-hidden');document.getElementById('dr-select').hidden=true;document.getElementById('dr-select').classList.add('dr-hidden');document.getElementById('dr-pilot-select').hidden=false;document.getElementById('dr-pilot-select').classList.remove('dr-hidden');setAudioButtonVisible(true);};
function reset(){volcanicWaveSpawned=0;volcanicScrollY=0;if(gameWorld==='volcanic')loadVolcanicPack();arrakisBackgroundOffset=0;arrakisDustOffset=0;baseTransition=null;const st=shipStats[selected];score=0;wave=1;lives=0;scrap=0;upgrades={armor:0,hearts:0,engine:0,weapon:0,energy:0,missiles:0};boughtThisVisit={};frame=0;shots=[];enemyShots=[];enemies=[];meteors=[];powers=[];missiles=[];particles=[];boss=null;spawnTimer=0;kills=0;ship={x:W/2,y:H-90,vx:0,vy:0,r:selected===1?27:selected===0?17:20.4,speed:st.speed,rate:st.rate,damage:st.damage*(selectedPilot===1?1.10:1),durability:st.durability,maxHp:Math.round(st.maxHp*(selectedPilot===2?1.10:1)),hp:Math.round(st.maxHp*(selectedPilot===2?1.10:1)),shieldMax:st.shield*10,shieldHp:st.shield*10,cool:0,inv:100,rapid:0,triple:0,homing:0,homingTick:0,sideCannons:0,invincible:0,timeWarp:0,shotsFired:0,beam:null,empCooldown:selected===1?900:0,empPulse:null,phaseCooldown:selected===3?720:0,phaseTime:0,phaseReadyShot:false,missileCooldown:0,energyCooldown:0,tilt:0,hitFlash:0,fireFlash:0,takeoff:0,explosion:0,color:st.color,shot:st.shot,pilot:selectedPilot,aceBurst:1800,novaGuard:selectedPilot===2};stars=Array.from({length:95},()=>({x:Math.random()*W,y:Math.random()*H,s:Math.random()*2+1,v:Math.random()*2+.5}));if(gameWorld==='arrakis')resetArrakisStructures();}
const upgradeCosts={armor:[40,80,130],hearts:[100,100,100],engine:[35,70,110],weapon:[50,90,140],energy:[55,85,120],missiles:[70,110,160]};
function enterHangar(){
  if(baseTransition)return;
  setAudioButtonVisible(false);
  boughtThisVisit={};
  // The combat wave is over: clear remaining hostile objects and stop all spawns.
  enemies=[];enemyShots=[];meteors=[];powers=[];missiles=[];boss=null;
  shots=[];
  baseTransition={phase:'approach',age:0};
  ship.animState='brake';ship.vx=0;ship.vy=0;
  document.getElementById('dr-hangar').classList.add('dr-hidden');
  document.getElementById('dr-game').classList.remove('dr-hidden');
  mode='play';last=performance.now();
 }
function finishDocking(){setAudioButtonVisible(false);ship.docking=null;mode='base';document.getElementById('dr-game').classList.add('dr-hidden');document.getElementById('dr-hangar').classList.remove('dr-hidden');document.getElementById('dr-hangar-wave').textContent='NASTĘPNA FALA: '+wave;renderHangar();}
function renderHangar(){
 document.getElementById('dr-scrap').textContent='SCRAP: '+scrap;
 for(const key of Object.keys(upgradeCosts)){
  const level=upgrades[key],pct=level*10;
  const desc=key==='armor'?`Poziom ${level}/3 · ${pct}% szansy blokady`:key==='hearts'?`Poziom ${level}/3 · +${level*10}% maks. HP`:key==='engine'?`Poziom ${level}/3 · +${pct}% szybkości`:key==='weapon'?`Poziom ${level}/3 · +${pct}% obrażeń`:key==='energy'?`Poziom ${level}/3 · osłona odnawia się co ${[30,25,20][level-1]||'—'} s`:`Poziom ${level}/3 · rakieta co ${[8,6,4][level-1]||'—'} s`;
  document.getElementById('dr-up-'+key).textContent=desc;
  const btn=document.getElementById('dr-buy-'+key),cost=upgradeCosts[key][level];
  btn.textContent=level>=3?'MAKSIMUM':boughtThisVisit[key]?'KUPIONO':`KUP · ${cost} SCRAP`;
  btn.disabled=level>=3||!!boughtThisVisit[key]||scrap<cost;
 }
 const repair=document.getElementById('dr-buy-repair');
 document.getElementById('dr-up-repair').textContent=boughtThisVisit.repair?'Naprawa wykorzystana podczas tej wizyty':'Przywraca 15% maksymalnego HP · maks. 1 na wizytę';
 repair.textContent=boughtThisVisit.repair?'NAPRAWIONO':'NAPRAW · 45 SCRAP';
 repair.disabled=!!boughtThisVisit.repair||scrap<45;
}
function buyUpgrade(key){const level=upgrades[key],cost=upgradeCosts[key][level];if(level>=3||boughtThisVisit[key]||scrap<cost)return;scrap-=cost;upgrades[key]++;boughtThisVisit[key]=true;if(key==='hearts'){const oldMax=ship.maxHp;ship.maxHp=Math.round(ship.maxHp*1.10);ship.hp=Math.min(ship.maxHp,ship.hp+(ship.maxHp-oldMax));}renderHangar();updateHud();}
function buyRepair(){if(boughtThisVisit.repair||scrap<45)return;scrap-=45;ship.hp=Math.min(ship.maxHp,ship.hp+ship.maxHp*.15);boughtThisVisit.repair=true;renderHangar();updateHud();}

/* Audio: original ZeroDayArcade music file + existing synthesized shot SFX. */
let drAudio=null, drMaster=null, drAudioEnabled=true;
const drMusic=document.getElementById('dr-bg-music');
function initGameAudio(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(AC&&!drAudio){
   drAudio=new AC();
   drMaster=drAudio.createGain();drMaster.gain.value=.78;drMaster.connect(drAudio.destination);
  }
  if(drAudio&&drAudio.state==='suspended')drAudio.resume();
 }catch(e){console.warn('Game audio unavailable',e);}
}
function startBackgroundMusic(){
 if(!drAudioEnabled||!drMusic)return;
 drMusic.volume=.26;
 const p=drMusic.play();
 if(p&&typeof p.catch==='function')p.catch(e=>console.warn('Background music could not start:',e));
}
function stopBackgroundMusic(){
 if(drMusic)drMusic.pause();
}
function setGameAudioEnabled(on){
 drAudioEnabled=!!on;
 const btn=document.getElementById('dr-audio-toggle');
 if(btn){btn.textContent=drAudioEnabled?'♪ DŹWIĘK: ON':'♪ DŹWIĘK: OFF';btn.setAttribute('aria-pressed',String(drAudioEnabled));}
 if(drMaster)drMaster.gain.setTargetAtTime(drAudioEnabled?.78:0,drAudio.currentTime,.08);
 if(drAudioEnabled)startBackgroundMusic();else stopBackgroundMusic();
}
function setAudioButtonVisible(visible){const b=document.getElementById('dr-audio-toggle');if(b)b.style.display=visible?'inline-flex':'none';}
function playShotSound(){
 if(!drAudioEnabled||!drAudio||drAudio.state!=='running')return;
 try{
  const t=drAudio.currentTime;
  const osc=drAudio.createOscillator(),gain=drAudio.createGain(),filter=drAudio.createBiquadFilter();
  osc.type='sawtooth';osc.frequency.setValueAtTime(780,t);osc.frequency.exponentialRampToValueAtTime(190,t+.095);
  filter.type='lowpass';filter.frequency.setValueAtTime(2400,t);filter.frequency.exponentialRampToValueAtTime(650,t+.10);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.12,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+.12);
  osc.connect(filter);filter.connect(gain);gain.connect(drMaster);osc.start(t);osc.stop(t+.13);
 }catch(e){}
}
function pauseGameAudio(){stopBackgroundMusic();}
function resumeGameAudio(){if(drAudio&&drAudio.state==='suspended')drAudio.resume();if(drAudioEnabled)startBackgroundMusic();}

function leaveHangar(){initGameAudio();setAudioButtonVisible(false);resumeGameAudio();document.getElementById('dr-hangar').classList.add('dr-hidden');document.getElementById('dr-game').classList.remove('dr-hidden');mode='play';ship.takeoff=72;ship.animState='boost';last=performance.now();updateHud();raf=requestAnimationFrame(loop);}
function startGame(){document.getElementById('dr-world-select').style.display='none';initGameAudio();if(drAudioEnabled)startBackgroundMusic();setAudioButtonVisible(false);reset();mode='play';document.getElementById('dr-select').hidden=true;document.getElementById('dr-select').classList.add('dr-hidden');document.getElementById('dr-pilot-select').hidden=true;document.getElementById('dr-pilot-select').classList.add('dr-hidden');document.getElementById('dr-over').classList.add('dr-hidden');document.getElementById('dr-pause').classList.add('dr-hidden');document.getElementById('dr-game').classList.remove('dr-hidden');document.querySelector('#dr-game .dr-hint').textContent=gameWorld==='arrakis'?'ARRAKIS · WIDOK Z GÓRY · RUCH: WASD / STRZAŁKI · STRZAŁ: SPACJA · PAUZA: P · TELEFON: przeciągnij palcem':'RUCH: WASD / STRZAŁKI · SHIFT: PRZYSPIESZENIE · CTRL: HAMOWANIE · STRZAŁ: SPACJA · PAUZA: P · TELEFON: przeciągnij palcem i dotknij, aby strzelać';updateHud();root.style.display='block';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop);}
function updateHud(){
 document.getElementById('dr-score').textContent='WYNIK '+score;
 document.getElementById('dr-wave').textContent=(gameWorld==='arrakis'?'ARRAKIS · ':'FALA ')+wave;
 const hpPct=Math.max(0,Math.min(100,Math.ceil(ship.hp/ship.maxHp*100)));
 const shieldPct=Math.max(0,Math.min(100,Math.ceil(ship.shieldHp/Math.max(1,ship.shieldMax)*100)));
 document.getElementById('dr-hp').innerHTML='<b>KADŁUB '+hpPct+'%</b><i><em style="width:'+hpPct+'%"></em></i>';
 document.getElementById('dr-shield').innerHTML='<b>TARCZA '+shieldPct+'%</b><i><em style="width:'+shieldPct+'%"></em></i>';
 document.getElementById('dr-power').textContent='';
}
function pause(){mode='pause';pauseGameAudio();document.getElementById('dr-pause').classList.remove('dr-hidden');}
function resume(){mode='play';resumeGameAudio();document.getElementById('dr-pause').classList.add('dr-hidden');last=performance.now();raf=requestAnimationFrame(loop);}
function gameOver(){document.getElementById('dr-hangar').classList.add('dr-hidden');mode='exploding';ship.explosion=0;burst(ship.x,ship.y,'#ffb34f',90);document.getElementById('dr-final').textContent='Wynik: '+score+' · Fala: '+wave;}
function fire(){if(ship.cool>0)return;playShotSound();ship.fireFlash=5;ship.cool=ship.rapid>0?5:ship.rate*(selectedPilot===1?.95:1);const add=(x,vx=0)=>{shots.push({x,y:ship.y-23,vx,vy:-9,r:4,damage:(ship.damage*.25)*(1+upgrades.weapon*.1)*(ship.phaseReadyShot?2:1)});if(selected===3&&ship.phaseReadyShot)ship.phaseReadyShot=false;if(selected===2){ship.shotsFired=(ship.shotsFired||0)+1;if(ship.shotsFired>=25){ship.shotsFired=0;ship.beam={x:ship.x,life:60,hit:[]};}}};if(ship.triple>0){add(ship.x,-2.2);add(ship.x,0);add(ship.x,2.2);}else add(ship.x);if(ship.sideCannons>0){add(ship.x-28,-1.1);add(ship.x+28,1.1);} }
function burst(x,y,color,n=16){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=Math.random()*4+1;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,color,size:Math.random()*3+1});}}
const alienProfiles=[
 {tier:'weak',hp:2,speed:.85,shotInterval:270,shotSpeed:1.55,bulletR:4},
 {tier:'weak',hp:1,speed:1.35,shotInterval:0,shotSpeed:0,bulletR:0},
 {tier:'weak',hp:2,speed:.80,shotInterval:300,shotSpeed:1.5,bulletR:4},
 {tier:'weak',hp:1,speed:1.0,shotInterval:180,shotSpeed:1.65,bulletR:4},
 {tier:'medium',hp:3,speed:1.0,shotInterval:180,shotSpeed:1.8,bulletR:4.5},
 {tier:'medium',hp:4,speed:.75,shotInterval:240,shotSpeed:1.7,bulletR:5},
 {tier:'medium',hp:3,speed:1.05,shotInterval:150,shotSpeed:1.9,bulletR:4.5},
 {tier:'strong',hp:6,speed:.62,shotInterval:120,shotSpeed:2.05,bulletR:5},
 {tier:'strong',hp:4,speed:1.45,shotInterval:150,shotSpeed:2.1,bulletR:5},
 {tier:'strong',hp:8,speed:.55,shotInterval:180,shotSpeed:1.9,bulletR:6}
];
function unlockedAlienTypes(){if(wave<=2)return [0,1,2,3];if(wave<=4)return [0,1,2,3,4,5,6];return alienProfiles.map((_,i)=>i);}
function pickAlienType(){const r=Math.random(),types=unlockedAlienTypes();let tier='weak';if(wave>=3&&wave<=4)tier=r<.2?'medium':'weak';else if(wave<=6)tier=r<.35?'medium':'weak';else if(wave<=9)tier=r<.15?'strong':r<.45?'medium':'weak';else if(wave<=14)tier=r<.25?'strong':r<.60?'medium':'weak';else tier=r<.35?'strong':r<.70?'medium':'weak';const pool=types.filter(i=>alienProfiles[i].tier===tier);const fallback=types.filter(i=>alienProfiles[i].tier==='weak');const choices=pool.length?pool:fallback;return choices[Math.floor(Math.random()*choices.length)];}
// Stage 2 stationary defense classes: mounted AA turret, missile silo, fortress cannon.
const arrakisStaticTypes = new Set([4,5,6]);

function makeEnemy(x,y,group=null){
 if(gameWorld==='arrakis'){
  const profiles=[{hp:5,sp:.34,shot:190,r:24},{hp:7,sp:.28,shot:220,r:26},{hp:3,sp:.48,shot:160,r:19},{hp:12,sp:.20,shot:245,r:36},{hp:6,sp:.72,shot:155,r:23},{hp:9,sp:.72,shot:185,r:27},{hp:11,sp:.72,shot:135,r:29},{hp:4,sp:.92,shot:150,r:22},{hp:10,sp:.38,shot:125,r:31},{hp:6,sp:1.02,shot:130,r:22}];
  const unlocked=[0,1,2,3,4,5,6,7,8,9];const weights=[1.0,1.0,.75,.65,.38,.28,.24,.55,.35,.30];let roll=Math.random()*weights.reduce((a,b)=>a+b,0),type=0;for(let i=0;i<weights.length;i++){roll-=weights[i];if(roll<=0){type=i;break;}}let baseStructure=null;if(arrakisStaticTypes.has(type)){// v83: mount stationary defenses only on structures already visible
  // or entering from just above the viewport. Never attach a turret to a
  // building several screens away in the scrolling world.
  const candidates=arrakisStructures.filter(b=>!b.hasTurret&&b.y>-Math.max(90,b.h*.65)&&b.y<H*.82);if(candidates.length){baseStructure=candidates[Math.floor(Math.random()*candidates.length)];baseStructure.hasTurret=true;x=baseStructure.x;y=baseStructure.y-baseStructure.h*.28;}else{x=50+Math.random()*Math.max(1,W-100);}}const p=profiles[type],scale=Math.min(1.25,1+(wave-1)*.018);
  enemies.push({x,y,anchorX:x,anchorY:y,r:p.r,hp:p.hp,max:p.hp,type,tier:p.hp>=9?'strong':p.hp>=6?'medium':'weak',vy:(arrakisStaticTypes.has(type)?.72:p.sp)*Math.min(1.05,scale),vx:(Math.random()-.5)*(type===7||type===9?.42:.12),t:Math.random()*10,shot:Math.max(45,p.shot*.65),shotInterval:p.shot,shotSpeed:2.1+wave*.025,bulletR:5,group:null,arrakis:true,staticTurret:arrakisStaticTypes.has(type),baseStructure,aim:0});return;
 }
 if(gameWorld==='volcanic'){
  const type=(volcanicWaveSpawned++)%10,scale=volcanicEnemyScales[type]||1;
  const hp=Math.round((type===3||type===4||type===7||type===9?7:4)*Math.min(1.5,1+(wave-1)*.06));
  const size=19*scale;
  enemies.push({x,y,r:size,hp,max:hp,type,tier:hp>=7?'strong':'medium',vy:(.65+(type%4)*.10)*Math.min(1.3,1+(wave-1)*.02),vx:(Math.random()-.5)*.65,t:Math.random()*10,shot:70+type*5,shotInterval:150+type*12,shotSpeed:2.1+wave*.03,bulletR:5,group:null,volcanic:true,packType:type});
  return;
 }
 const type=pickAlienType(),profile=alienProfiles[type],r=(15+(type%3)*3)*1.2,speedScale=Math.min(1.30,1+(wave-1)*.02);enemies.push({x,y,r,hp:profile.hp,max:profile.hp,type,tier:profile.tier,vy:profile.speed*speedScale,vx:group?group.vx:(Math.random()-.5)*.9,t:group?group.t:Math.random()*10,shot:profile.shotInterval?Math.max(45,Math.round(profile.shotInterval*.45)):0,shotInterval:profile.shotInterval,shotSpeed:profile.shotSpeed*Math.min(1.25,1+(wave-1)*.015),bulletR:profile.bulletR,group});
}
function spawnEnemy(){makeEnemy(30+Math.random()*(W-60),-30);}
function spawnFormation(){const count=Math.random()<.58?3:5,spacing=count===3?48:42,cx=70+Math.random()*(W-140),group={vx:(Math.random()<.5?-1:1)*.45,t:Math.random()*10,size:count};for(let i=0;i<count;i++){const offset=i-(count-1)/2;makeEnemy(cx+offset*spacing,-35-Math.abs(offset)*12,group);}}
const meteorProfiles=[{hp:2,speed:.95},{hp:3,speed:.88},{hp:4,speed:.80},{hp:5,speed:.72},{hp:7,speed:.62}];
function spawnMeteor(){if(gameWorld!=='space')return;const type=Math.floor(Math.random()*5),profile=meteorProfiles[type],r=16+type*2+Math.random()*5,speedScale=Math.min(1.25,1+(wave-1)*.015);meteors.push({x:20+Math.random()*(W-40),y:-r,r,type,vy:(profile.speed+Math.random()*.65+wave*.035)*speedScale,vx:(Math.random()-.5)*1.3,rot:Math.random()*6,spin:(Math.random()-.5)*.045,hp:profile.hp,maxHp:profile.hp});}
function spawnBoss(){if(gameWorld==='arrakis'){const kind=wave===5?0:wave===10?1:2,life=kind===0?420:kind===1?300:360;boss={x:W/2,y:-120,r:kind===0?96:kind===2?76:70,hp:life,max:life,t:0,dir:1,shot:kind===0?38:48,enter:true,arrakis:true,kind,spaceSponge:wave===5};}else boss={x:W/2,y:-85,r:58,hp:45+wave*5,max:45+wave*5,t:0,dir:1,shot:55,enter:true};}
function damage(amount=20){if(selectedPilot===2&&ship.novaGuard){ship.novaGuard=false;ship.inv=90;burst(ship.x,ship.y,'#76e6a8',26);updateHud();return;}if(ship.invincible>0||ship.inv>0||(selected===3&&ship.phaseTime>0))return;if(upgrades.armor>0&&Math.random()<upgrades.armor*.1){ship.inv=45;burst(ship.x,ship.y,'#9bdcff',10);return;}if(ship.shieldHp>0){const absorbed=Math.min(ship.shieldHp,amount);ship.shieldHp-=absorbed;amount-=absorbed;if(amount<=0){ship.inv=35;burst(ship.x,ship.y,'#45eaff',18);updateHud();return;}}ship.hp=Math.max(0,ship.hp-amount);ship.inv=90;ship.hitFlash=18;burst(ship.x,ship.y,'#ff577d',28);updateHud();if(ship.hp<=0)gameOver();}
function hitEnemy(e,damage=1){if(e.dead)return;e.hp-=damage;burst(e.x,e.y,'#ffb45c',6);if(e.hp<=0){e.dead=true;if(e.baseStructure)e.baseStructure.hasTurret=false;score+=100;kills++;scrap+=5;if(e.group&&!e.group.bonus){const members=enemies.filter(x=>x.group===e.group);if(members.every(x=>x.dead||x===e)){e.group.bonus=true;score+=e.group.size===5?250:100;scrap+=e.group.size===5?25:10;}}burst(e.x,e.y,['#ff5278','#a77bff','#65e8ff'][e.type%3],22);const sideChance=Math.min(.055,.00625+Math.floor(kills/5)*.00375)*(selectedPilot===0?1.15:1);if(Math.random()<sideChance)powers.push({x:e.x,y:e.y,type:'sidecannons',vy:1.4});if(Math.random()<.04*(selectedPilot===0?1.15:1))powers.push({x:e.x,y:e.y,type:['rapid','triple','shield','homing'][Math.floor(Math.random()*4)],vy:1.4});if(Math.random()<.01*(selectedPilot===0?1.15:1))powers.push({x:e.x,y:e.y,type:'invincible',vy:1.4});if(Math.random()<.01*(selectedPilot===0?1.15:1))powers.push({x:e.x,y:e.y,type:'timewarp',vy:1.4});if(Math.random()<.005*(selectedPilot===0?1.15:1))powers.push({x:e.x,y:e.y,type:'heart',vy:1.4});}}
function update(dt){
  if(mode==='exploding'){
   ship.explosion=(ship.explosion||0)+dt;
   for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=.025*dt;}
   particles=particles.filter(p=>p.life>0);
   if(ship.explosion>=54){mode='over';document.getElementById('dr-over').classList.remove('dr-hidden');}
   frame++;return;
  }
  if(baseTransition){
   baseTransition.age+=dt;
   if(baseTransition.phase==='approach'){
    // Stay on the normal starfield map while the station grows into view.
    ship.x+=(W*.5-ship.x)*Math.min(1,dt*.035);
    ship.y+=(235-ship.y)*Math.min(1,dt*.045);
    ship.animState='brake';
    if(baseTransition.age>=100){baseTransition.phase='cinematic';baseTransition.age=0;}
   }else{
    const t=Math.min(1,baseTransition.age/270);
    ship.x+=(W*.5-ship.x)*Math.min(1,dt*.12);
    ship.y=H+90+(H*.55-(H+90))*Math.min(1,t*1.35);
    ship.animState='brake';
    if(baseTransition.age>=270){baseTransition=null;finishDocking();}
   }
   frame++;
   for(const st of stars){st.y+=st.v*.35;if(st.y>H){st.y=0;st.x=Math.random()*W;}}
   return;
  }
 if(selected===3){if(ship.phaseCooldown>0)ship.phaseCooldown-=dt;if(ship.phaseCooldown<=0&&ship.phaseTime<=0){ship.phaseTime=selectedPilot===0?180:120;ship.phaseCooldown=720;ship.phaseReadyShot=true;}if(ship.phaseTime>0)ship.phaseTime-=dt;}
 if(upgrades.energy>0){ship.energyCooldown-=dt;if(ship.energyCooldown<=0){ship.shieldHp=Math.min(ship.shieldMax,ship.shieldHp+25);ship.energyCooldown=[1800,1500,1200][upgrades.energy-1]*(selectedPilot===2?.85:1);}}
 if(upgrades.missiles>0){ship.missileCooldown-=dt;if(ship.missileCooldown<=0){missiles.push({x:ship.x,y:ship.y-18,vx:0,vy:-4.8,dead:false,damage:2});ship.missileCooldown=[480,360,240][upgrades.missiles-1];}}

 frame++;if(selectedPilot===1){ship.aceBurst--;if(ship.aceBurst<=0){for(let k=-2;k<=2;k++)shots.push({x:ship.x,y:ship.y-25,vx:k*1.35,vy:-8.5,r:5,damage:ship.damage*.5*(1+upgrades.weapon*.1)});ship.aceBurst=1800;burst(ship.x,ship.y-20,'#55dfff',12);}}for(const st of stars){st.y+=st.v*(1+wave*.035);if(st.y>H){st.y=0;st.x=Math.random()*W;}}
 const left=keys.arrowleft||keys.a,right=keys.arrowright||keys.d,up=keys.arrowup||keys.w,down=keys.arrowdown||keys.s;
 let dx=(right?1:0)-(left?1:0),dy=(down?1:0)-(up?1:0);if(ship.takeoff>0){ship.takeoff-=dt;dx=0;dy=0;}
 const boosting=!!keys.shift,braking=!!keys.control;
 const speedFactor=boosting?1.42:braking?.58:1;
 ship.animState=ship.takeoff>0?'boost':boosting?'boost':braking?'brake':dx<0?'left':dx>0?'right':'flight';
 if(pointer){const pointerDx=pointer.x-ship.x;ship.animState=Math.abs(pointerDx)>3?(pointerDx<0?'left':'right'):(boosting?'boost':braking?'brake':'flight');ship.x+=pointerDx*.22;ship.y+=(pointer.y-ship.y)*.22;}else{ship.x+=dx*ship.speed*(1+upgrades.engine*.1)*speedFactor;ship.y+=dy*ship.speed*(1+upgrades.engine*.1)*speedFactor;}
 if(ship.takeoff>0)ship.y=H-90-(72-ship.takeoff)*.55;ship.x=Math.max(22,Math.min(W-22,ship.x));ship.y=Math.max(40,Math.min(H-36,ship.y));ship.tilt+=(dx*.24-ship.tilt)*.18;
 if(ship.cool>0)ship.cool--;if(ship.fireFlash>0)ship.fireFlash--;if(ship.hitFlash>0)ship.hitFlash--;if(ship.inv>0)ship.inv--;if(ship.invincible>0)ship.invincible--;if(ship.timeWarp>0)ship.timeWarp--;if(ship.heartPickup>0)ship.heartPickup--;if(ship.rapid>0)ship.rapid--;if(ship.triple>0)ship.triple--;if(ship.sideCannons>0)ship.sideCannons--;if(ship.homing>0){ship.homing--;ship.homingTick--;if(ship.homingTick<=0){missiles.push({x:ship.x,y:ship.y-28,vx:0,vy:-5.2,turn:0,dead:false});ship.homingTick=42;}}
 if((keys[' ']||touchFire)&&ship.cool<=0)fire();
 if(selected===1){if(ship.empCooldown>0)ship.empCooldown--;if(ship.empCooldown<=0&&!ship.empPulse){ship.empPulse={age:0,hitEnemies:[],hitBullets:[]};ship.empCooldown=900;}}
 if(frame%8===0)ship.trailTick=1;
 for(const a of shots){a.x+=a.vx*1.56;a.y+=a.vy*1.56;}shots=shots.filter(a=>a.y>-20&&a.x>-20&&a.x<W+20);
 if(ship.empPulse){const pulse=ship.empPulse;pulse.age++;const radius=(Math.hypot(W,H)+80)*Math.min(1,pulse.age/48);for(const e of enemies){if(!pulse.hitEnemies.includes(e)&&Math.hypot(e.x-ship.x,e.y-ship.y)<=radius+e.r){pulse.hitEnemies.push(e);e.empStun=120;}}for(const b of enemyShots){if(!pulse.hitBullets.includes(b)&&Math.hypot(b.x-ship.x,b.y-ship.y)<=radius+8){pulse.hitBullets.push(b);b.dead=true;}}enemyShots=enemyShots.filter(b=>!b.dead);if(boss&&!pulse.bossHit&&Math.hypot(boss.x-ship.x,boss.y-ship.y)<=radius+boss.r){pulse.bossHit=true;boss.empSlow=60;}if(pulse.age>=48)ship.empPulse=null;}
 if(ship.beam){ship.beam.life--;for(const e of enemies){if(!ship.beam.hit.includes(e)&&Math.abs(e.x-ship.beam.x)<e.r+5){ship.beam.hit.push(e);hitEnemy(e,(ship.damage*.25)*1.5*(1+upgrades.weapon*.1));}}if(boss&&!ship.beam.hit.includes(boss)&&Math.abs(boss.x-ship.beam.x)<boss.r+5){ship.beam.hit.push(boss);boss.hp-=(ship.damage*.25)*1.5*(1+upgrades.weapon*.1);burst(ship.beam.x,boss.y,'#39ff75',8);if(boss.hp<=0){score+=2500;burst(boss.x,boss.y,'#ffb044',90);boss=null;const completed=wave;wave++;kills=0;if(selectedPilot===2)ship.novaGuard=true;bannerClear();updateHud();if(gameWorld==='space'&&completed%3===0)enterHangar();}}if(ship.beam.life<=0)ship.beam=null;}
 if(frame-spawnTimer>Math.max(25,gameWorld==='arrakis'?(76-wave*2)*(4/3):68-wave*3)){if(gameWorld==='space'&&wave>=3&&Math.random()<Math.min(.32,.08+wave*.012))spawnFormation();else spawnEnemy();if(gameWorld==='space'&&Math.random()<.38)spawnMeteor();spawnTimer=frame;}
 const worldSlow=ship.timeWarp>0?.25:1;if(gameWorld==='volcanic')volcanicScrollY+=dt*.32*worldSlow;
 if(gameWorld==='arrakis'){
  // One shared ground-plane scroll: terrain, dust, buildings and mounted
  // defenses all move by the exact same delta, so installations stay planted
  // on the surface instead of sliding independently.
  const groundDelta=.56*worldSlow;
  arrakisBackgroundOffset=(arrakisBackgroundOffset+groundDelta)%(W*3);
  arrakisDustOffset=(arrakisDustOffset+groundDelta)%H;
  for(const b of arrakisStructures){
   b.y+=groundDelta;
   // Recycle only empty structures after they leave the bottom of the view.
   // A live mounted turret keeps its building until it is destroyed.
   if(b.y>H+Math.max(160,b.h)&&!b.hasTurret){
    b.y=-b.h-Math.random()*H*1.35;
    const left=Math.random()<.5;
    b.x=left?W*(.08+Math.random()*.26):W*(.66+Math.random()*.26);
    b.w=Math.min(W*.43,Math.max(112,W*(.25+Math.random()*.16)));
    b.h=b.w*(.78+Math.random()*.40);
    b.kind=Math.floor(Math.random()*arrakisBuildingImgs.length);
    b.seed=Math.random()*100;
   }
  }
 }

 for(const e of enemies){
  if(gameWorld==='arrakis'&&e.staticTurret){if(e.baseStructure){e.x=e.baseStructure.x;e.y=e.baseStructure.y-e.baseStructure.h*.28;}else{e.x=e.anchorX??e.x;e.y=e.anchorY??e.y;}e.aim=Math.atan2(ship.x-e.x,Math.max(1,ship.y-e.y));}
  if(e.empStun>0){e.empStun--;}
  else{
   if(!(gameWorld==='arrakis'&&e.staticTurret)){e.x+=(e.vx+Math.sin((frame+e.t)*.035)*.35)*worldSlow*2.028;e.y+=e.vy*worldSlow*2.028;if(gameWorld==='arrakis'&&e.type<7){const halfW=e.r*1.42,halfH=e.r*1.48;for(const b of arrakisStructures){const left=b.x-b.w/2-halfW,right=b.x+b.w/2+halfW,top=b.y-b.h/2-halfH,bottom=b.y+b.h/2+halfH;if(e.x>left&&e.x<right&&e.y>top&&e.y<bottom){const pushes=[{d:e.x-left,axis:'x',v:left},{d:right-e.x,axis:'x',v:right},{d:e.y-top,axis:'y',v:top},{d:bottom-e.y,axis:'y',v:bottom}];pushes.sort((a,b)=>a.d-b.d);const p=pushes[0];if(p.axis==='x'){e.x=p.v;if(e.x===left)e.vx=-Math.abs(e.vx);else e.vx=Math.abs(e.vx);}else{e.y=p.v;if(e.y===top)e.vy=-Math.abs(e.vy);else e.vy=Math.abs(e.vy);}}}}}
   // Start the six-second firing cycle only after the alien enters the visible playfield.
   if(e.fireFlash>0)e.fireFlash--;
   if(e.y>10&&e.y<H*.88&&e.shotInterval>0){
    e.shot--;
    if(e.shot<=0){
     enemyShots.push({x:e.x,y:e.y+e.r,vx:(ship.x-e.x)*.003,vy:e.shotSpeed,r:e.bulletR,projectileType:gameWorld==='arrakis'?e.type:null});
     e.fireFlash=7; // short visible muzzle flash for vehicle and mounted weapons
     e.shot=e.shotInterval;
    }
   }
  }
 }
 // Arrakis vehicle separation: keep the visible sprite footprints apart.
 // Resolve overlaps after movement so tank/buggy textures never render on top
 // of one another. Fixed building-mounted turrets remain anchored in place.
 if(gameWorld==='arrakis'){
  for(let pass=0;pass<3;pass++){
   for(let i=0;i<enemies.length;i++){
    const a=enemies[i];if(a.dead||a.staticTurret)continue;
    for(let j=i+1;j<enemies.length;j++){
     const b=enemies[j];if(b.dead||b.staticTurret)continue;
     let dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy);
     const minDist=(a.r+b.r)*1.42+12;
     if(dist<minDist){
      if(dist<.01){dx=((i+j)%2?1:-1);dy=0;dist=1;}
      const push=(minDist-dist)*.52,ux=dx/dist,uy=dy/dist;
      a.x-=ux*push;a.y-=uy*push;
      b.x+=ux*push;b.y+=uy*push;
      a.x=Math.max(a.r+5,Math.min(W-a.r-5,a.x));
      b.x=Math.max(b.r+5,Math.min(W-b.r-5,b.x));
     }
    }
   }
  }
 }
 for(const a of shots){for(const e of enemies){if(!a.dead&&Math.hypot(a.x-e.x,a.y-e.y)<a.r+e.r){a.dead=true;hitEnemy(e,a.damage||1);break;}}if(boss&&!a.dead&&Math.hypot(a.x-boss.x,a.y-boss.y)<a.r+boss.r){a.dead=true;boss.hp-=a.damage||1;burst(a.x,a.y,'#a8f4ff',4);if(boss.hp<=0){score+=2500;burst(boss.x,boss.y,'#ffb044',90);boss=null;const completed=wave;wave++;kills=0;if(selectedPilot===2)ship.novaGuard=true;bannerClear();updateHud();if(gameWorld==='space'&&completed%3===0)enterHangar();}}}
 shots=shots.filter(a=>!a.dead);
 for(const m of missiles){
  let target=null,best=Infinity;
  for(const e of enemies){if(e.dead)continue;const d=Math.hypot(e.x-m.x,e.y-m.y);if(d<best){best=d;target=e;}}
  if(boss){const d=Math.hypot(boss.x-m.x,boss.y-m.y);if(d<best)target=boss;}
  if(target){
   const dx=target.x-m.x,dy=target.y-m.y,len=Math.hypot(dx,dy)||1;
   const desiredX=dx/len*5.2,desiredY=dy/len*5.2;
   m.vx+=(desiredX-m.vx)*.13;m.vy+=(desiredY-m.vy)*.13;
  }
  m.x+=m.vx;m.y+=m.vy;
  if(target&&Math.hypot(target.x-m.x,target.y-m.y)<(target.r||58)+9){
   m.dead=true;burst(m.x,m.y,'#55eaff',12);
   if(target===boss){boss.hp-=m.damage||2;if(boss.hp<=0){score+=2500;burst(boss.x,boss.y,'#ffb044',90);boss=null;const completed=wave;wave++;kills=0;if(selectedPilot===2)ship.novaGuard=true;bannerClear();updateHud();if(gameWorld==='space'&&completed%3===0)enterHangar();}}
   else hitEnemy(target,m.damage||1);
  }
 }
 missiles=missiles.filter(m=>!m.dead&&m.y>-40&&m.y<H+40&&m.x>-40&&m.x<W+40);
 for(const m of meteors){m.x+=m.vx*worldSlow;m.y+=m.vy*worldSlow;m.rot+=m.spin;for(const a of shots){if(!a.dead&&Math.hypot(a.x-m.x,a.y-m.y)<a.r+m.r*.7){a.dead=true;m.hp--;burst(a.x,a.y,'#ffe0a0',4);if(m.hp<=0){m.dead=true;score+=60;scrap+=3;burst(m.x,m.y,'#ff9b4a',25);}}}if(Math.hypot(ship.x-m.x,ship.y-m.y)<ship.r+m.r*.7){m.dead=true;damage(25);}}
 meteors=meteors.filter(m=>!m.dead&&m.y<H+60);
 for(const a of enemyShots){a.x+=a.vx*worldSlow*1.56;a.y+=a.vy*worldSlow*1.56;if(Math.hypot(a.x-ship.x,a.y-ship.y)<ship.r+6){a.dead=true;damage(12);}}enemyShots=enemyShots.filter(a=>!a.dead&&a.y<H+30);
 for(const p of powers){p.y+=p.vy*worldSlow;if(Math.hypot(p.x-ship.x,p.y-ship.y)<ship.r+13){
  if(p.type==='sidecannons')ship.sideCannons=Math.round(900*(selectedPilot===0?1.2:1));
  else if(p.type==='rapid')ship.rapid=Math.round(600*(selectedPilot===0?1.2:1));
  else if(p.type==='homing'){ship.homing=Math.round(600*(selectedPilot===0?1.2:1));ship.homingTick=1;}
  else if(p.type==='invincible')ship.invincible=Math.round(300*(selectedPilot===0?1.2:1));
  else if(p.type==='timewarp')ship.timeWarp=Math.round(420*(selectedPilot===0?1.2:1));
  else if(p.type==='heart'){ship.hp=Math.min(ship.maxHp,ship.hp+ship.maxHp*.10);ship.heartPickup=90;}
  else ship.shieldHp=Math.min(ship.shieldMax,ship.shieldHp+25);
  p.dead=true;updateHud();
 }}powers=powers.filter(p=>!p.dead&&p.y<H+30);
 for(const e of enemies){if(Math.hypot(e.x-ship.x,e.y-ship.y)<e.r+ship.r){e.dead=true;damage(20);}}for(const e of enemies)if(e.y>=H+40&&e.baseStructure)e.baseStructure.hasTurret=false;enemies=enemies.filter(e=>!e.dead&&e.y<H+40);
 if(boss){boss.t+=worldSlow;if(boss.empSlow>0)boss.empSlow--;if(boss.enter){boss.y+=1.8*worldSlow*1.56;if(boss.y>115)boss.enter=false;}else{boss.x+=Math.sin(boss.t*.018)*(boss.empSlow>0?.6:2.1)*worldSlow*2.028;if(boss.empSlow<=0)boss.shot-=worldSlow;if(boss.shot<=0){if(boss.spaceSponge){const aim=Math.atan2(ship.y-boss.y,ship.x-boss.x),speed=4.8;for(const spread of [-.24,0,.24])enemyShots.push({x:boss.x,y:boss.y+boss.r*.35,vx:Math.cos(aim+spread)*speed,vy:Math.sin(aim+spread)*speed,r:13,burger:true});boss.shot=38;}else{for(let k=-1;k<=1;k++)enemyShots.push({x:boss.x,y:boss.y+boss.r*.55,vx:k*1.5,vy:3.3+wave*.04,r:6,projectileType:boss.arrakis?6:null});boss.shot=46/1.3;}}}}
 const waveKillTarget=wave===1?8:12+wave*3;
 if(kills>=waveKillTarget&&!boss){if(wave===1||wave%5===0)spawnBoss();else{const completed=wave;wave++;kills=0;if(selectedPilot===2)ship.novaGuard=true;bannerClear();updateHud();if(gameWorld==='space'&&completed%3===0){enterHangar();return;}}}
 for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vx*=.98;p.vy*=.98;p.life-=.025;}particles=particles.filter(p=>p.life>0);
 if(frame%12===0)updateHud();
}
function bannerClear(){const el=document.getElementById('dr-wave');el.textContent='FALA '+wave+' · NOWA FALA!';}
const phantomShipImg=new Image();phantomShipImg.src='assets/embedded-0ecafcfe1424c26f4187.png';
function drawShip(){
 const sx=ship.x,sy=ship.y,state=ship.animState||'flight';
 const row=approvedShipFrames[selected]||approvedShipFrames[0];
 let frameIndex=0;
 if(state==='left')frameIndex=2;else if(state==='right')frameIndex=3;else if(state==='boost')frameIndex=1;
 const candidate=row&&row[frameIndex],im=candidate&&candidate.complete&&candidate.naturalWidth?candidate:row&&row[0];
 ctx.save();ctx.translate(sx,sy);ctx.scale(1.005,1.005);
 const pulse=.78+.22*Math.sin(frame*.48);
 // No second exhaust triangle: the flame is already part of each ship sprite.
 // Keep only a subtle animated engine glow beneath the sprite.
 ctx.save();ctx.globalAlpha=.18*pulse;ctx.shadowColor=selected===1?'#ff9b35':'#35dfff';ctx.shadowBlur=12;
 ctx.fillStyle=selected===1?'#ff9b35':'#35dfff';
 ctx.beginPath();ctx.ellipse(0,55,5,9,0,0,Math.PI*2);ctx.fill();ctx.restore();
 if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,-64,-64,128,128);
 else{ctx.fillStyle=selected===3?'#a94be8':selected===1?'#d27a2e':'#d9e7f2';ctx.strokeStyle='#071426';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-62);ctx.lineTo(42,35);ctx.lineTo(12,24);ctx.lineTo(0,48);ctx.lineTo(-12,24);ctx.lineTo(-42,35);ctx.closePath();ctx.fill();ctx.stroke();}
 if(ship.fireFlash>0){ctx.save();ctx.globalAlpha=ship.fireFlash/5;ctx.fillStyle='#bafaff';ctx.shadowColor='#45eaff';ctx.shadowBlur=18;ctx.beginPath();ctx.ellipse(0,-57,8,13,0,0,Math.PI*2);ctx.fill();ctx.restore();}
 if(ship.hitFlash>0){ctx.save();ctx.globalAlpha=Math.min(.75,ship.hitFlash/18*.75);ctx.strokeStyle='#ff405e';ctx.shadowColor='#ff2448';ctx.shadowBlur=22;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,0,60,60,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
 if(selected===3&&ship.phaseTime>0){ctx.strokeStyle='#d27bff';ctx.shadowColor='#b65cff';ctx.shadowBlur=24;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,72+Math.sin(frame*.3)*3,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;}
 if(ship.shieldHp>0){ctx.strokeStyle='#6ceaff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,70+Math.sin(frame*.2)*2,0,Math.PI*2);ctx.stroke();}
 ctx.restore();
}
const bonusIconData={"rapid":"assets/embedded-d6746e4221bf4a12c459.png","triple":"assets/embedded-a5f57ffc03b17d033509.png","shield":"assets/embedded-d090772ddc642e3a6eb0.png","homing":"assets/embedded-f395ca206d7fc334f54f.png","invincible":"assets/embedded-77312005004f38896c89.png","timewarp":"assets/embedded-6185158560fa815c3acc.png","heart":"assets/embedded-4c538d41f6fd8160a11d.png","sidecannons":"assets/embedded-0da442dbbdfafb802792.png"};
const bonusIconImgs=Object.fromEntries(Object.entries(bonusIconData).map(([k,url])=>{const im=new Image();im.src=url;return [k,im];}));
const homingPowerImg=new Image();homingPowerImg.src='assets/embedded-dbdcb4bece2df66b4261.png';
const meteorImgs=[(()=>{const i=new Image();i.src='assets/embedded-b09c05870aae7b11f924.png';return i;})(),(()=>{const i=new Image();i.src='assets/embedded-165f02d79f616f944815.png';return i;})(),(()=>{const i=new Image();i.src='assets/embedded-c1704f75ee66b72df6b8.png';return i;})(),(()=>{const i=new Image();i.src='assets/embedded-c1881138dafd19b90b3d.png';return i;})(),(()=>{const i=new Image();i.src='assets/embedded-82ccfa61c91077542696.png';return i;})(),(()=>{const i=new Image();i.src='assets/embedded-b53e93194ae4a54cb3d2.png';return i;})()];const bossImg=new Image();bossImg.src='assets/embedded-d1b942a4e87d9f5a86bb.png';

// v78 Arrakis terrain, randomized fortifications and slow ground units: ten individually approved transparent PNG sprites.
const arrakisModelSources = ["assets/embedded-157dbbe3eef57b119171.png","assets/embedded-23dcf508bc77f22a68a3.png","assets/embedded-affeb57e7ac74838b755.png","assets/embedded-2d22c5274365b5228516.png","assets/embedded-d49a9bba778f0a727fa9.png","assets/embedded-864ed9c01088a08702b3.png","assets/embedded-403666550414f14a704c.png","assets/embedded-8a77433ca4c697e87a8a.png","assets/embedded-6875d99d0cfc179a2bf8.png","assets/embedded-eae39c2cfe81c536d8b5.png"];
const arrakisModelImgs = arrakisModelSources.map(src=>{const im=new Image();im.src=src;return im;});
const arrakisTerrainImg=new Image();
arrakisTerrainImg.src="assets/embedded-d6651319d8fe173a448c.jpg";
const arrakisBuildingSources=["assets/embedded-9459f6ea533eb8e90c4b.png","assets/embedded-08a6cba6bbff47d00b19.png","assets/embedded-eaa463fb2fb14d8144ab.png","assets/embedded-960afbe35a66ec224228.png","assets/embedded-566398c8cc42b82a4e6f.png","assets/embedded-a17b9652606eae03f3f1.png"]; const arrakisBuildingImgs=arrakisBuildingSources.map(src=>{const im=new Image();im.src=src;return im;});
const arrakisTurretSources=["assets/embedded-3eb8749747bdd7fb84a9.png","assets/embedded-a92014ad38f7110ea5d2.png","assets/embedded-3d82d4c24678adf3fe44.png"];
const arrakisTurretImgs=arrakisTurretSources.map(src=>{const im=new Image();im.src=src;return im;});
let arrakisStructures=[];
function resetArrakisStructures(){
 const count=8,placed=[];
 arrakisStructures=[];
 let tries=0;
 while(arrakisStructures.length<count&&tries++<160){
  const w=Math.min(W*.43,Math.max(112,W*(.25+Math.random()*.16)));
  const h=w*(.78+Math.random()*.40);
  const side=Math.random()<.5?'left':'right';
  const x=side==='left'?W*(.08+Math.random()*.27):W*(.65+Math.random()*.27);
  const y=-H*.18+Math.random()*H*2.95;
  const clear=placed.every(q=>Math.hypot((q.x-x)*.82,q.y-y)>(q.w+w)*.48);
  if(!clear)continue;
  const b={x,y,w,h,kind:Math.floor(Math.random()*arrakisBuildingImgs.length),seed:Math.random()*100,hasTurret:false};
  placed.push(b);arrakisStructures.push(b);
 }
 // Guarantee enough scenery even on narrow viewports.
 while(arrakisStructures.length<count){
  const i=arrakisStructures.length,side=i%2===0;
  const w=Math.min(W*.40,Math.max(108,W*.28));
  arrakisStructures.push({x:side?W*.18:W*.82,y:-H*.2+i*H*.37,w,h:w*.9,kind:i%arrakisBuildingImgs.length,seed:Math.random()*100,hasTurret:false});
 }
}
function drawArrakisEmplacementBase(e){
 const w=e.r*3.15,h=e.r*2.95;
 ctx.save();
 ctx.shadowColor='rgba(12,9,7,.6)';ctx.shadowBlur=10;
 ctx.fillStyle='#272b2d';ctx.strokeStyle='#101518';ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(-w*.34,-h/2);ctx.lineTo(w*.34,-h/2);ctx.lineTo(w/2,-h*.25);ctx.lineTo(w/2,h*.25);ctx.lineTo(w*.34,h/2);ctx.lineTo(-w*.34,h/2);ctx.lineTo(-w/2,h*.25);ctx.lineTo(-w/2,-h*.25);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;
 ctx.fillStyle='#66584a';ctx.fillRect(-w*.40,-h*.39,w*.80,h*.78);
 ctx.strokeStyle='#b18b5d';ctx.lineWidth=2;ctx.strokeRect(-w*.40,-h*.39,w*.80,h*.78);
 ctx.fillStyle='#353a3b';ctx.fillRect(-w*.27,-h*.28,w*.54,h*.56);
 ctx.strokeStyle='#9b805e';ctx.strokeRect(-w*.27,-h*.28,w*.54,h*.56);
 // Reinforced roof ribs and four corner lights.
 ctx.fillStyle='#a18a6b';
 for(let i=0;i<4;i++){const xx=-w*.31+i*w*.205;ctx.fillRect(xx,-h*.36,w*.055,h*.72);}
 ctx.fillStyle='#ff9d42';ctx.shadowColor='#ff812c';ctx.shadowBlur=8;
 for(const xx of [-w*.38,w*.31])for(const yy of [-h*.32,h*.27])ctx.fillRect(xx,yy,5,5);
 ctx.shadowBlur=0;
 ctx.fillStyle='#8e3b2e';ctx.fillRect(-w*.07,h*.30,w*.14,5);
 ctx.restore();
}

function drawMountedArrakisTurret(e,w,h){
 // Fixed armored roof mount: this plate follows the building, never the aiming direction.
 const radius=Math.max(15,Math.min(w,h)*.37);
 ctx.save();
 ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=8;
 ctx.fillStyle='#252a2b';ctx.strokeStyle='#101719';ctx.lineWidth=4;
 ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;
 ctx.fillStyle='#665746';ctx.strokeStyle='#c29a68';ctx.lineWidth=2;
 ctx.beginPath();ctx.arc(0,0,radius*.79,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.fillStyle='#343a3b';ctx.strokeStyle='#151a1c';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(0,0,radius*.57,0,Math.PI*2);ctx.fill();ctx.stroke();
 for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.fillStyle='#e3b879';ctx.beginPath();ctx.arc(Math.cos(a)*radius*.68,Math.sin(a)*radius*.68,2.1,0,Math.PI*2);ctx.fill();}
 // Only this upper weapon assembly rotates toward the player.
 const aim=Math.atan2(ship.y-e.y,ship.x-e.x)+Math.PI/2;
 ctx.translate(0,0);ctx.rotate(aim);
 ctx.fillStyle='#51483d';ctx.strokeStyle='#171c1e';ctx.lineWidth=4;
 ctx.beginPath();ctx.arc(0,0,radius*.43,0,Math.PI*2);ctx.fill();ctx.stroke();
 const barrelW=Math.max(5,radius*.17),barrelL=radius*(e.type===5?1.05:1.28);
 if(e.type===5){
  for(const off of [-.22,0,.22]){
   ctx.fillStyle='#9e342b';ctx.strokeStyle='#17191a';ctx.lineWidth=2;
   ctx.beginPath();ctx.roundRect(off*radius-barrelW*.38,-barrelL,barrelW*.76,barrelL*.70,3);ctx.fill();ctx.stroke();
   ctx.fillStyle='#e5b16a';ctx.fillRect(off*radius-barrelW*.18,-barrelL*.94,barrelW*.36,4);
  }
 }else{
  const barrels=e.type===4?[-.23,.23]:[0];
  for(const off of barrels){
   ctx.fillStyle='#a88b65';ctx.strokeStyle='#171c1e';ctx.lineWidth=3;
   ctx.beginPath();ctx.roundRect(off*radius-barrelW/2,-barrelL,barrelW,barrelL*.83,3);ctx.fill();ctx.stroke();
   ctx.fillStyle='#292d2d';ctx.fillRect(off*radius-barrelW/2+1,-barrelL,barrelW-2,5);
   ctx.fillStyle='#ff9a3e';ctx.fillRect(off*radius-barrelW/2+1,-barrelL*.35,barrelW-2,3);
  }
 }
 ctx.fillStyle='#8c7657';ctx.strokeStyle='#171c1e';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(0,0,radius*.27,0,Math.PI*2);ctx.fill();ctx.stroke();
 if(e.fireFlash>0){
  const flash=e.fireFlash/7;
  ctx.globalAlpha=flash;ctx.fillStyle='#fff0a1';ctx.shadowColor='#ff8b2f';ctx.shadowBlur=15;
  ctx.beginPath();ctx.arc(0,-barrelL,Math.max(4,radius*.16),0,Math.PI*2);ctx.fill();
  ctx.shadowBlur=0;ctx.globalAlpha=1;
 }
 ctx.restore();
}
function drawArrakisEnemy(e){
 const isStatic=arrakisStaticTypes.has(e.type);
 const im=isStatic?null:arrakisModelImgs[e.type%arrakisModelImgs.length];
 const isAir=e.type>=7;
 const sizeMap=[
  [e.r*2.15,e.r*2.75], // rocket carrier
  [e.r*2.55,e.r*2.35], // buggy
  [e.r*2.8,e.r*3.15],  // harvester
  [e.r*2.15,e.r*2.8],  // tank
  [e.r*2.55,e.r*2.5],  // AA turret
  [e.r*2.55,e.r*2.45], // missile silo
  [e.r*2.65,e.r*2.45], // fortress turret
  [e.r*3.25,e.r*2.0],  // ornithopter
  [e.r*2.55,e.r*2.75], // gunship
  [e.r*2.8,e.r*2.6]    // shadow fighter
 ];
 const [w,h]=sizeMap[e.type]||[e.r*2.4,e.r*2.4];
 ctx.save();ctx.translate(e.x,e.y);
 // Aircraft bank slightly while moving. Ground units retain a stable top-down heading.
 if(isAir)ctx.rotate(Math.sin(frame*.075+e.t)*.075);
 else if(e.type===1)ctx.rotate(Math.sin(frame*.035+e.t)*.035);
 if(e.type===7)ctx.scale(1,1+Math.sin(frame*.30+e.t)*.045); // ornithopter wing beat
 if(e.type===8){const engine=.65+.35*Math.sin(frame*.24+e.t);ctx.globalAlpha=.78+engine*.22;} // gunship engine pulse
 if(e.hitUntil&&frame<e.hitUntil){
  ctx.globalAlpha=.55;ctx.fillStyle='#fff4d8';ctx.beginPath();ctx.arc(0,0,e.r+8,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 }
 if(isStatic){
  drawMountedArrakisTurret(e,w,h);
 }else if(im&&im.complete&&im.naturalWidth){
  ctx.shadowColor=isAir?'#ff713e':'#d18a42';
  ctx.shadowBlur=4;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,-w/2,-h/2,w,h);
  ctx.shadowBlur=0;
  if(e.type===8){
   const glow=.55+.45*Math.sin(frame*.25+e.t);
   ctx.fillStyle=`rgba(255,132,42,${.35*glow})`;
   ctx.beginPath();ctx.arc(-w*.29,h*.16,Math.max(3,e.r*.22),0,Math.PI*2);ctx.arc(w*.29,h*.16,Math.max(3,e.r*.22),0,Math.PI*2);ctx.fill();
  }
  if(e.fireFlash>0){
   const alpha=e.fireFlash/7;ctx.globalAlpha=alpha;
   ctx.fillStyle='#fff0a1';ctx.shadowColor='#ff9a36';ctx.shadowBlur=14;
   ctx.beginPath();ctx.arc(0,-h*.43,Math.max(4,e.r*.22),0,Math.PI*2);ctx.fill();
   ctx.shadowBlur=0;ctx.globalAlpha=1;
  }
 }else{
  ctx.fillStyle='#9b6338';ctx.strokeStyle='#211b18';ctx.lineWidth=3;
  ctx.fillRect(-e.r,-e.r,e.r*2,e.r*2);ctx.strokeRect(-e.r,-e.r,e.r*2,e.r*2);
 }
 // Moving tracks / engine glow provide subtle motion without changing the model silhouette.
 if(e.type===0||e.type===2||e.type===3){
  const pulse=.5+.5*Math.sin(frame*.22+e.t);
  ctx.globalAlpha=.35+pulse*.25;ctx.fillStyle='#ff9a38';
  ctx.fillRect(-w*.36,h*.34,w*.18,3);ctx.fillRect(w*.18,h*.34,w*.18,3);
  // Moving tread glints communicate vehicle motion in the overhead view.
  ctx.globalAlpha=.48;ctx.fillStyle='#e8b16b';
  const tread=(frame%12)/12;
  ctx.fillRect(-w*.48,-h*.27+tread*h*.42,3,h*.10);
  ctx.fillRect(w*.45,-h*.27+tread*h*.42,3,h*.10);
  ctx.globalAlpha=1;
 }
 if(e.max>3){
  const bw=Math.max(24,e.r*2),bh=4,by=-h/2-8;
  ctx.fillStyle='rgba(18,12,10,.9)';ctx.fillRect(-bw/2,by,bw,bh);
  ctx.fillStyle=isStatic?'#f0a64b':'#ff9b43';
  ctx.fillRect(-bw/2,by,bw*Math.max(0,e.hp/e.max),bh);
  ctx.strokeStyle='rgba(255,224,177,.65)';ctx.lineWidth=1;ctx.strokeRect(-bw/2,by,bw,bh);
 }
 ctx.restore();
}

function drawEnemy(e){
 if(gameWorld==='arrakis'){drawArrakisEnemy(e);return;}
 const im=e.volcanic?(volcanicEnemyImages[e.packType]||enemyImgs[e.type%enemyImgs.length]):enemyImgs[e.type%enemyImgs.length];
 ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.sin(frame*.08+e.t)*.10);
 const flash=e.hitUntil&&frame<e.hitUntil;
 if(flash){ctx.globalAlpha=.48;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,e.r+7,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
 if(im.complete&&im.naturalWidth){const factor=e.volcanic?1.65:1.25;if(e.volcanic){const sourceH=Math.min(im.naturalHeight,390);ctx.drawImage(im,0,0,im.naturalWidth,sourceH,-e.r*1.35*factor,-e.r*1.25*factor,e.r*2.7*factor,e.r*2.5*factor*(sourceH/im.naturalHeight));}else ctx.drawImage(im,-e.r*1.35*factor,-e.r*1.25*factor,e.r*2.7*factor,e.r*2.5*factor);}
 else {ctx.fillStyle='#a76cff';ctx.beginPath();ctx.arc(0,0,e.r,0,Math.PI*2);ctx.fill();}
 // Compact HP bars for medium and strong aliens; original sprites remain unchanged.
 if(e.max>2){const bw=e.r*2.25,bh=4,by=-e.r*1.55;ctx.fillStyle='rgba(3,10,24,.88)';ctx.fillRect(-bw/2,by,bw,bh);ctx.fillStyle=e.tier==='strong'?'#ff557b':'#ffc45c';ctx.fillRect(-bw/2,by,bw*Math.max(0,e.hp/e.max),bh);ctx.strokeStyle='rgba(210,235,255,.55)';ctx.lineWidth=1;ctx.strokeRect(-bw/2,by,bw,bh);}
 ctx.restore();
}
function drawMeteor(m){
 if(gameWorld==='arrakis'){
  ctx.save();ctx.translate(m.x,m.y);ctx.rotate(m.rot);ctx.fillStyle='#8c5032';ctx.strokeStyle='#4b3027';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-m.r*.9,-m.r*.25);ctx.lineTo(-m.r*.35,-m.r*.95);ctx.lineTo(m.r*.45,-m.r*.8);ctx.lineTo(m.r*.95,-m.r*.12);ctx.lineTo(m.r*.55,m.r*.8);ctx.lineTo(-m.r*.35,m.r*.92);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#d99a58';ctx.fillRect(-m.r*.28,-m.r*.35,m.r*.45,m.r*.18);ctx.restore();return;
 }

 ctx.save();ctx.translate(m.x,m.y);ctx.rotate(m.rot);
 const img=meteorImgs[m.type%meteorImgs.length],size=m.r*2.35;
 if(img&&img.complete&&img.naturalWidth){
  ctx.shadowColor=m.type===2||m.type===3?'#b97845':'#aeb8cf';ctx.shadowBlur=5;
  ctx.drawImage(img,-size/2,-size/2,size,size);
 }else{
  ctx.fillStyle='#777';ctx.beginPath();ctx.arc(0,0,m.r,0,Math.PI*2);ctx.fill();
 }
 ctx.shadowBlur=0;
 // Visible cracks grow as the rock takes damage.
 const damage=m.maxHp-m.hp;
 if(damage>0){
  ctx.strokeStyle=damage>=4?'#ff8b45':'#29232b';ctx.lineWidth=Math.max(1.5,m.r*.07);
  ctx.beginPath();ctx.moveTo(-m.r*.15,-m.r*.25);ctx.lineTo(m.r*.02,0);ctx.lineTo(-m.r*.08,m.r*.22);
  if(damage>=2){ctx.moveTo(m.r*.12,-m.r*.05);ctx.lineTo(m.r*.32,m.r*.16);}
  if(damage>=3){ctx.moveTo(-m.r*.35,m.r*.08);ctx.lineTo(-m.r*.18,m.r*.28);}
  ctx.stroke();
 }
 ctx.restore();
}
function drawStationOnMap(){
 // B-style orbital docking platform, embedded pixel-art sprite.
 const pulse=.82+Math.sin(frame*.08)*.10;
 const w=Math.min(W*.88,410),h=w*(stationMapImg.naturalHeight/stationMapImg.naturalWidth);
 ctx.save();
 ctx.globalAlpha=pulse;
 if(stationMapImg.complete&&stationMapImg.naturalWidth){
  ctx.shadowColor='#36cfff';ctx.shadowBlur=14;
  ctx.drawImage(stationMapImg,(W-w)/2,42,w,h);
 }else{
  ctx.shadowColor='#36cfff';ctx.shadowBlur=18;ctx.fillStyle='#182a49';ctx.strokeStyle='#55dfff';ctx.lineWidth=4;
  ctx.fillRect(W*.16,72,W*.68,150);ctx.strokeRect(W*.16,72,W*.68,150);
 }
 ctx.restore();
}
function drawDockingScene(){
 // Cinematic docking sequence: approach, alignment and landing inside the orbital station.
 const a=baseTransition?baseTransition.age:0;
 const t=Math.min(1,a/270);
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
 const approach=smooth(a/105),align=smooth((a-75)/105),land=smooth((a-155)/115);
 if(dockingHangarImg.complete&&dockingHangarImg.naturalWidth)ctx.drawImage(dockingHangarImg,0,0,W,H);
 else{ctx.fillStyle='#071326';ctx.fillRect(0,0,W,H);}
 // Perspective runway lights flow toward the landing pad.
 ctx.save();
 for(let i=0;i<9;i++){
  const phase=(frame*.8+i*31)%270;
  const y=390+phase*1.55;
  const spread=36+phase*.19;
  const alpha=.25+.65*(1-phase/270);
  ctx.globalAlpha=alpha;ctx.shadowColor='#36dfff';ctx.shadowBlur=13;ctx.fillStyle='#55eaff';
  ctx.fillRect(W/2-spread-5,y,7,13);ctx.fillRect(W/2+spread-2,y,7,13);
 }
 ctx.restore();
 // Landing pad activation rings and guidance rails.
 const pulse=.65+.25*Math.sin(frame*.16);
 ctx.save();ctx.globalAlpha=.35+pulse*.25;ctx.strokeStyle='#ffae45';ctx.shadowColor='#ff963c';ctx.shadowBlur=18;ctx.lineWidth=4;
 ctx.beginPath();ctx.ellipse(W/2,590,132+8*Math.sin(frame*.12),22,0,0,Math.PI*2);ctx.stroke();
 ctx.globalAlpha=.65;ctx.strokeStyle='#39dfff';ctx.shadowColor='#29cfff';ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(90,610);ctx.lineTo(170,790);ctx.moveTo(W-90,610);ctx.lineTo(W-170,790);ctx.stroke();
 ctx.restore();
 // The ship first approaches from below, then centers itself and settles onto the pad.
 const startY=1000,midY=690,landY=590;
 const shipY=a<105?startY+(midY-startY)*approach:a<190?midY+(landY-midY)*align:landY+(landY-18-landY)*land;
 const drift=(1-approach)*Math.sin(a*.075)*48;
 const shipX=W/2+drift*(1-align);
 const shipScale=a<105?.27+.18*approach:a<190?.45+.13*align:.58-.08*land;
 ctx.save();ctx.translate(shipX,shipY);
 ctx.rotate((1-align)*Math.sin(a*.075)*.09);
 ctx.scale(shipScale,shipScale);
 ship.x=0;ship.y=0;ship.animState=a<80?'boost':a<185?(drift<0?'right':'left'):'brake';
 // drawShip uses world coordinates; translate its center to the local origin.
 ctx.translate(-shipX,-shipY);ship.x=shipX;ship.y=shipY;drawShip();ctx.restore();
 // Engine glow and docking clamps animate as the ship touches down.
 const engineFade=Math.max(0,1-smooth((a-120)/95));
 if(engineFade>.01){ctx.save();ctx.globalAlpha=engineFade*.48;ctx.fillStyle='#37dfff';ctx.shadowColor='#28cfff';ctx.shadowBlur=25;ctx.beginPath();ctx.ellipse(shipX,shipY+65,12+9*Math.sin(frame*.3),25+10*engineFade,0,0,Math.PI*2);ctx.fill();ctx.restore();}
 const clampProgress=smooth((a-175)/65);
 ctx.save();ctx.globalAlpha=clampProgress*.9;ctx.strokeStyle='#5ceaff';ctx.shadowColor='#29dfff';ctx.shadowBlur=14;ctx.lineWidth=5;
 for(const side of [-1,1]){const x=W/2+side*(52-14*clampProgress);ctx.beginPath();ctx.moveTo(x,555);ctx.lineTo(x-side*9,575);ctx.lineTo(x,592);ctx.stroke();}
 ctx.restore();
 if(t>.78){const q=smooth((t-.78)/.22);ctx.save();ctx.globalAlpha=q;ctx.fillStyle='rgba(4,13,28,.84)';ctx.strokeStyle='#4bdcff';ctx.lineWidth=3;ctx.shadowColor='#29cfff';ctx.shadowBlur=18;ctx.beginPath();ctx.roundRect(34,150,W-68,112,12);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#e7faff';ctx.font='bold 20px monospace';ctx.textAlign='center';ctx.fillText('DOKOWANIE ZAKOŃCZONE',W/2,198);ctx.fillStyle='#70dfff';ctx.font='bold 17px monospace';ctx.fillText('WITAJ W BAZIE',W/2,231);ctx.restore();}
}


// v81 hotfix: restore the missing industrial-building renderer.
// Buildings are independent image assets, positioned in world coordinates
// and scrolled by the existing Arrakis structure update.
function drawArrakisStructure(b){
 const im=arrakisBuildingImgs[b.kind%arrakisBuildingImgs.length];
 ctx.save();
 ctx.translate(b.x,b.y);
 // soft contact shadow
 ctx.fillStyle='rgba(25,13,7,.38)';
 ctx.beginPath();
 ctx.ellipse(0,b.h*.31,b.w*.43,b.h*.17,0,0,Math.PI*2);
 ctx.fill();
 if(im&&im.complete&&im.naturalWidth>0){
  ctx.imageSmoothingEnabled=true;
  ctx.shadowColor='rgba(25,12,6,.48)';
  ctx.shadowBlur=Math.max(5,b.w*.035);
  ctx.drawImage(im,-b.w/2,-b.h/2,b.w,b.h);
  ctx.shadowBlur=0;
 }else{
  // Safe fallback while an embedded PNG is still decoding.
  ctx.fillStyle='#393532';
  ctx.strokeStyle='#171b1d';
  ctx.lineWidth=Math.max(2,b.w*.018);
  ctx.beginPath();
  ctx.moveTo(-b.w*.42,-b.h*.34);
  ctx.lineTo(-b.w*.27,-b.h*.48);
  ctx.lineTo(b.w*.34,-b.h*.43);
  ctx.lineTo(b.w*.46,-b.h*.25);
  ctx.lineTo(b.w*.42,b.h*.34);
  ctx.lineTo(b.w*.25,b.h*.46);
  ctx.lineTo(-b.w*.37,b.h*.39);
  ctx.lineTo(-b.w*.47,b.h*.16);
  ctx.closePath();
  ctx.fill();ctx.stroke();
 }
 // Small roof lights, integrated with the building (not separate repeating blocks).
 ctx.globalAlpha=.72;
 ctx.fillStyle='#ff9b3d';
 ctx.shadowColor='#ff7a28';
 ctx.shadowBlur=5;
 ctx.fillRect(-b.w*.29,-b.h*.37,Math.max(3,b.w*.035),Math.max(2,b.h*.012));
 ctx.fillRect(b.w*.24,b.h*.32,Math.max(3,b.w*.035),Math.max(2,b.h*.012));
 ctx.restore();
}

function drawArrakisBackground(){
 ctx.fillStyle='#b9783f';ctx.fillRect(0,0,W,H);
 if(arrakisTerrainImg.complete&&arrakisTerrainImg.naturalWidth){
  const tileH=W*3,offset=arrakisBackgroundOffset%tileH;
  for(let y=-tileH+offset;y<H+tileH;y+=tileH){
   ctx.drawImage(arrakisTerrainImg,0,y,W,tileH);
  }
 }else{
  const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#b86d37');g.addColorStop(.5,'#e6a957');g.addColorStop(1,'#c27a3c');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 }
 // Natural dust flecks and wind streaks over the high-detail terrain.
 ctx.save();ctx.globalAlpha=.16;ctx.strokeStyle='#ffe0a2';ctx.lineWidth=1;
 for(let i=0;i<26;i++){const x=(i*83+Math.sin(i*9)*30)%W,y=(i*137+arrakisDustOffset)%H;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+12+(i%5)*4,y+2);ctx.stroke();}
 ctx.restore();
 for(const b of arrakisStructures)drawArrakisStructure(b);
}

function draw(){
 if(baseTransition&&baseTransition.phase==='cinematic'){drawDockingScene();return;}
 if(gameWorld==='arrakis'){drawArrakisBackground();}else if(gameWorld==='volcanic'){
  ctx.fillStyle='#160906';ctx.fillRect(0,0,W,H);
  if(volcanicBg.complete&&volcanicBg.naturalWidth){
   const tileW=W,tileH=volcanicBg.height*(W/volcanicBg.width),offset=volcanicScrollY%tileH;
   // Forward flight: terrain moves down toward the player, then loops seamlessly.
   for(let y=offset-tileH;y<H;y+=tileH)ctx.drawImage(volcanicBg,0,y,tileW,tileH);
  }else{ctx.fillStyle='#42130b';ctx.fillRect(0,0,W,H);}
 }else{ctx.fillStyle='#040817';ctx.fillRect(0,0,W,H);
 if(spaceBackground.complete&&spaceBackground.naturalWidth){
  const scale=Math.max(W/spaceBackground.width,H/spaceBackground.height);
  const sw=W/scale,sh=H/scale,sx=(spaceBackground.width-sw)/2,sy=(spaceBackground.height-sh)/2;
  ctx.drawImage(spaceBackground,sx,sy,sw,sh,0,0,W,H);
 }else{ctx.fillStyle=spaceGradient;ctx.fillRect(0,0,W,H);}
 if(gameWorld==='space'){for(const st of stars){ctx.fillStyle=st.s>1.8?'#d9f4ff':'#637eac';ctx.fillRect(st.x,st.y,st.s,st.s);}}}
 // Removed legacy translucent nebula bands; the space background is now rendered cleanly.
 if(baseTransition&&baseTransition.phase==='approach')drawStationOnMap();
 // Active bonus icons at the lower-left edge. Shield is a persistent resource;
 // heart is shown briefly after pickup because it applies instantly.
 const activeBonuses=[
  ['invincible',ship.invincible],['timewarp',ship.timeWarp],['rapid',ship.rapid],
  ['triple',ship.triple],['sidecannons',ship.sideCannons],['homing',ship.homing],
  ['shield',ship.shieldHp],['heart',ship.heartPickup]
 ].filter(b=>b[1]>0);
 if(activeBonuses.length){
  ctx.save();
  activeBonuses.forEach((b,i)=>{
   const x=20+i*32,y=H-25,icon=bonusIconImgs[b[0]];
   if(icon&&icon.complete&&icon.naturalWidth){
    ctx.shadowColor='#4bdcff';ctx.shadowBlur=8;ctx.drawImage(icon,x-13,y-13,26,26);
   }
  });
  ctx.restore();
 }

 if(ship.empPulse){const pr=ship.empPulse,progress=Math.min(1,pr.age/48),rad=(Math.hypot(W,H)+80)*progress;ctx.save();ctx.globalAlpha=(1-progress)*.9;ctx.strokeStyle='#48edff';ctx.shadowColor='#20dfff';ctx.shadowBlur=28;ctx.lineWidth=7;ctx.beginPath();ctx.arc(ship.x,ship.y,rad,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=(1-progress)*.10;ctx.fillStyle='#39dfff';ctx.beginPath();ctx.arc(ship.x,ship.y,rad,0,Math.PI*2);ctx.fill();ctx.restore();}
 if(ship.beam){ctx.save();ctx.globalAlpha=Math.min(1,ship.beam.life/10,.9);ctx.shadowColor='#39ff75';ctx.shadowBlur=22;ctx.fillStyle='#39ff75';ctx.fillRect(ship.beam.x-3,0,6,H);ctx.fillStyle='#caffd5';ctx.fillRect(ship.beam.x-1,0,2,H);ctx.restore();}
 for(const a of shots){const laserFrames=(laserImgs[selected]&&laserImgs[selected].length?laserImgs[selected]:laserImgs[0])||[];const laser=laserFrames.length?laserFrames[Math.floor(frame/4)%laserFrames.length]:null;ctx.save();ctx.translate(a.x,a.y);ctx.rotate(-Math.PI/2);if(laser&&laser.complete&&laser.naturalWidth)ctx.drawImage(laser,-18,-9,36,18);else{ctx.fillStyle=ship.shot;ctx.shadowColor=ship.shot;ctx.shadowBlur=10;ctx.fillRect(-2,-10,4,14);ctx.shadowBlur=0;}ctx.restore();}
 for(const m of missiles){ctx.save();ctx.translate(m.x,m.y);ctx.rotate(Math.atan2(m.vy,m.vx)+Math.PI/2);ctx.shadowColor='#4ceaff';ctx.shadowBlur=10;ctx.fillStyle='#d9f7ff';ctx.strokeStyle='#287b9a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(5,5);ctx.lineTo(0,3);ctx.lineTo(-5,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ff684f';ctx.fillRect(-2,-5,4,4);ctx.fillStyle='#ffb34e';ctx.fillRect(-2,6,4,5);ctx.restore();}
 for(const a of enemyShots){
  if(gameWorld==='arrakis'){
   if(a.burger){ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(a.vy,a.vx)+Math.PI/2);ctx.shadowColor='#ff9b32';ctx.shadowBlur=10;ctx.fillStyle='#a94d19';ctx.strokeStyle='#4b2414';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,3,14,9,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#e6a52e';ctx.beginPath();ctx.ellipse(0,-3,14,8,0,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#65b52e';ctx.fillRect(-12,-1,24,3);ctx.fillStyle='#f8e6a0';for(let z=-7;z<=7;z+=7)ctx.fillRect(z,-9,2,2);ctx.restore();continue;}
   const type=Number.isInteger(a.projectileType)?Math.max(0,Math.min(9,a.projectileType)):6;
   const im=arrakisProjectileImgs[type];
   const frameIndex=Math.floor(frame/5)%4;
   // Small, weapon-specific projectile silhouettes; sprites point upward in
   // the sheet, so rotate them to follow the actual hostile shot trajectory.
   const widths=[22,18,24,26,16,22,30,28,32,18];
   const heights=[38,34,40,44,32,44,48,40,42,38];
   // v90: reduce only the rendered Arrakis projectile sprite size by 25%.
   // Projectile physics, collision radius, speed and damage remain unchanged.
   const w=widths[type]*0.75,h=heights[type]*0.75;
   const angle=Math.atan2(a.vy||1,a.vx||0)+Math.PI/2;
   ctx.save();
   ctx.translate(a.x,a.y);
   ctx.rotate(angle);
   if(im&&im.complete&&im.naturalWidth>=1152){
    ctx.imageSmoothingEnabled=true;
    ctx.shadowColor='#ff6337';ctx.shadowBlur=5;
    ctx.drawImage(im,frameIndex*288,0,288,288,-w/2,-h/2,w,h);
   }else{
    // Compact warm fallback while the embedded sheet finishes loading.
    ctx.shadowColor='#ff6a32';ctx.shadowBlur=5;
    ctx.fillStyle='#ffb04a';ctx.strokeStyle='#8c241d';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(0,-h/2);ctx.quadraticCurveTo(w*.42,-h*.12,0,h/2);
    ctx.quadraticCurveTo(-w*.42,-h*.12,0,-h/2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff4c9';ctx.fillRect(-1.3,-h*.25,2.6,h*.42);
   }
   ctx.restore();
  }else{
   ctx.save();
   ctx.shadowColor='#18eaff';ctx.shadowBlur=15;
   ctx.fillStyle='#00dfff';ctx.strokeStyle='#071b35';ctx.lineWidth=3.2;
   ctx.beginPath();ctx.roundRect(a.x-5,a.y-6,10,15,4);ctx.fill();ctx.stroke();
   ctx.shadowBlur=0;
   ctx.fillStyle='#f8ffff';ctx.fillRect(a.x-1.6,a.y-4,3.2,10);
   ctx.fillStyle='#ff4d73';ctx.fillRect(a.x-1.2,a.y+1,2.4,5);
   ctx.restore();
  }
 }
 enemies.forEach(drawEnemy);meteors.forEach(drawMeteor);
 for(const p of powers){
  const icon=bonusIconImgs[p.type];
  if(icon&&icon.complete&&icon.naturalWidth){
   const pulse=1+Math.sin(frame*.12)*.035;
   ctx.save();ctx.shadowColor=p.type==='homing'?'#ff604c':p.type==='shield'?'#6dafff':p.type==='timewarp'?'#bd78ff':'#55dcff';ctx.shadowBlur=12;
   ctx.drawImage(icon,p.x-17*pulse,p.y-17*pulse,34*pulse,34*pulse);ctx.restore();
  }
 }
 if(boss){ctx.save();ctx.translate(boss.x,boss.y);if(boss.spaceSponge){const bob=Math.sin(boss.t*.08)*3;ctx.translate(0,bob);ctx.shadowColor='#ff9d28';ctx.shadowBlur=24;ctx.fillStyle='#e6a92d';ctx.strokeStyle='#39251b';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(0,5,91,79,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#f4c84a';ctx.beginPath();ctx.ellipse(0,-12,70,62,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowBlur=0;for(const [x,y,r] of [[-48,-40,7],[37,-47,5],[-60,5,5],[55,18,7],[-30,42,5],[20,35,4]]){ctx.fillStyle='#9a641f';ctx.beginPath();ctx.ellipse(x,y,r,r*.7,0,0,Math.PI*2);ctx.fill();}ctx.strokeStyle='#3b271b';ctx.lineWidth=7;for(const x of [-31,31]){ctx.fillStyle='#f7f4df';ctx.beginPath();ctx.ellipse(x,-13,19,24,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#24bce8';ctx.beginPath();ctx.arc(x+3,-10,11,0,Math.PI*2);ctx.fill();ctx.fillStyle='#101820';ctx.beginPath();ctx.arc(x+5,-10,5,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#402019';ctx.beginPath();ctx.ellipse(0,35,30,19,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f8e9c5';for(let q=-2;q<=2;q++){ctx.beginPath();ctx.moveTo(q*10-4,23);ctx.lineTo(q*10+4,23);ctx.lineTo(q*10,34);ctx.closePath();ctx.fill();}ctx.strokeStyle='#5b321e';ctx.lineWidth=10;for(const x of [-72,72]){ctx.beginPath();ctx.moveTo(x*.7,28);ctx.lineTo(x,56);ctx.lineTo(x+(x<0?-12:12),69);ctx.stroke();}ctx.fillStyle='#d66b27';ctx.strokeStyle='#39251b';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-78,17,0,Math.PI*2);ctx.fill();ctx.stroke();}else if(boss.arrakis){const k=boss.kind;ctx.shadowColor='#ff9a42';ctx.shadowBlur=15;ctx.fillStyle=k===2?'#9d572c':'#44302a';ctx.strokeStyle='#211b1b';ctx.lineWidth=5;if(k===0){ctx.fillRect(-105,-45,210,90);ctx.strokeRect(-105,-45,210,90);ctx.fillStyle='#6b4631';ctx.fillRect(-130,-52,260,18);ctx.fillRect(-130,34,260,18);for(let z=-2;z<=2;z++){ctx.fillStyle='#d26b37';ctx.fillRect(z*38-10,-57,20,28);ctx.fillRect(z*38-10,29,20,28);}ctx.fillStyle='#ffb44d';ctx.fillRect(-14,-18,28,36);}else if(k===1){ctx.beginPath();ctx.moveTo(0,-90);ctx.lineTo(75,-28);ctx.lineTo(125,35);ctx.lineTo(35,25);ctx.lineTo(0,58);ctx.lineTo(-35,25);ctx.lineTo(-125,35);ctx.lineTo(-75,-28);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ff6a3d';for(let z=-2;z<=2;z++)ctx.fillRect(z*38-5,35,10,30);}else{ctx.fillStyle='#c77732';ctx.beginPath();ctx.ellipse(0,0,54,94,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#211513';ctx.beginPath();ctx.ellipse(0,-45,35,26,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f8b65b';for(let z=-2;z<=2;z++)ctx.fillRect(z*11-2,-68,4,18);ctx.fillRect(-8,15,16,45);}ctx.shadowBlur=0;ctx.fillStyle='#ffcf70';ctx.fillRect(-5,-5,10,10);}else if(bossImg.complete&&bossImg.naturalWidth){ctx.shadowColor='#a94cff';ctx.shadowBlur=18;ctx.drawImage(bossImg,-135,-90,270,180);}else{ctx.fillStyle='#321b4d';ctx.strokeStyle='#ff4d8e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-boss.r,-boss.r*.3);ctx.lineTo(-boss.r*.5,-boss.r);ctx.lineTo(0,-boss.r*.65);ctx.lineTo(boss.r*.5,-boss.r);ctx.lineTo(boss.r,boss.r*.2);ctx.lineTo(boss.r*.55,boss.r);ctx.lineTo(-boss.r*.55,boss.r);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ffcf68';ctx.fillRect(-9,-7,18,14);}ctx.restore();ctx.fillStyle='#5b2922';ctx.fillRect(80,18,320,8);ctx.fillStyle=boss.arrakis?'#ffb34e':'#6effce';ctx.fillRect(80,18,320*Math.max(0,boss.hp/boss.max),8);} 
 if(mode==='exploding'){
  const q=Math.min(1,(ship.explosion||0)/54);
  ctx.save();ctx.globalAlpha=(1-q)*.8;ctx.strokeStyle='#ffb34f';ctx.shadowColor='#ff633d';ctx.shadowBlur=30;ctx.lineWidth=7+q*8;
  ctx.beginPath();ctx.arc(ship.x,ship.y,18+q*125,0,Math.PI*2);ctx.stroke();ctx.restore();
 }else drawShip();
 for(const p of particles){ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size); }ctx.globalAlpha=1;
}
function loop(t){
 if(mode!=='play'&&mode!=='exploding')return;
 try{
  const dt=Math.min(2,(t-last)/16.67||1);last=t;
  update(dt);draw();
 }catch(err){
  console.error('Desert Runner runtime error:',err);
  mode='error';
  const panel=document.createElement('div');
  panel.style.cssText='position:absolute;z-index:9999;left:8px;right:8px;bottom:8px;padding:12px;background:#260d18;color:#fff;border:1px solid #ff5577;border-radius:8px;font:12px monospace;white-space:pre-wrap;overflow-wrap:anywhere';
  panel.textContent='BŁĄD GRY: '+(err&&err.message?err.message:String(err))+'\\nStatek: P'+(selected+1)+' · Fala: '+wave+'\n'+(err&&err.stack?err.stack:'');
  root.appendChild(panel);
  return;
 }
 raf=requestAnimationFrame(loop);
}
function show(){root.style.display='block';document.getElementById('dr-world-select').style.display='block';document.getElementById('dr-pilot-select').hidden=true;document.getElementById('dr-pilot-select').classList.add('dr-hidden');document.getElementById('dr-select').hidden=true;document.getElementById('dr-select').classList.add('dr-hidden');document.getElementById('dr-game').classList.add('dr-hidden');document.getElementById('dr-pause').classList.add('dr-hidden');document.getElementById('dr-over').classList.add('dr-hidden');setAudioButtonVisible(false);mode='world';}
document.querySelectorAll('#dr-world-select [data-world]').forEach(btn=>btn.addEventListener('click',()=>{gameWorld=btn.dataset.world;if(gameWorld==='volcanic')loadVolcanicPack();document.getElementById('dr-world-select').style.display='none';document.getElementById('dr-pilot-select').hidden=false;document.getElementById('dr-pilot-select').classList.remove('dr-hidden');setAudioButtonVisible(true);mode='select';}));
document.getElementById('dr-audio-toggle').addEventListener('click',()=>{initGameAudio();setGameAudioEnabled(!drAudioEnabled);});
window.drLaunchSpace=show;
})();



/* extracted script block */

if(window.drLaunchSpace)window.drLaunchSpace();else{document.getElementById("dr-space").style.display="block";document.getElementById("dr-select").classList.remove("dr-hidden");}