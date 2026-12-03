import * as T from 'three';
import {buildHall,exhibits} from './hall.js';

const $=id=>document.getElementById(id);
const en=document.documentElement.lang==='en', t=(ms,english)=>en?english:ms;
const canvas=$('hall'),panel=$('panel'),hint=$('hint');
const inHero=canvas.classList.contains('museum-hero-canvas');
const touch=matchMedia('(pointer:coarse)').matches;
const home=new T.Vector3(0,1.73,10.18);
const languageIndex=Number(en);
let nearest=null,initialized=false;

function unavailable() {
  if(inHero){canvas.hidden=true;canvas.tabIndex=-1;return}
  delete $('museum').dataset.ready;
  $('loading').className='failure';
  $('loading').removeAttribute('aria-hidden');
  $('loading').hidden=false;
  $('loading').replaceChildren($('museum-unavailable').content.cloneNode(true));
  $('hud').hidden=true;$('pad').hidden=true;canvas.hidden=true;
}
async function openMuseum(){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false,stencil:false});
  renderer.setClearColor(0x332a1e);
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(57,1,.06,50);
  camera.rotation.order='YXZ';camera.position.copy(home);camera.rotation.x=.06;
  const {obstacles,stations,floor}=await buildHall(scene,renderer,touch);
  const keys=new Set(),held=new Map();
  const maxRatio=Math.min(window.devicePixelRatio||1,touch?1.45:1.5);
  let ratio=maxRatio,dirty=true,request=0,last=0,slow=0;
  let drag=null,looking=false,lastReflection=-Infinity;
  const reflect=floor.onBeforeRender;
  floor.onBeforeRender=function(...args){
    const now=performance.now();
    if(now-lastReflection<(ratio<1?58:28))return;
    lastReflection=now;reflect.apply(this,args);
  };
  let debug=new URLSearchParams(location.search).has('profile');
  if(debug)window.museumProfile={frames:[],position:[],drawCalls:0};
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    camera.aspect=w/h;
    const wideFov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(T.MathUtils.degToRad(42))/camera.aspect));
    camera.fov=camera.aspect<1?69:Math.min(57,wideFov);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);lastReflection=-Infinity;invalidate();
  }
  function invalidate(){dirty=true;if(!request&&!document.hidden)request=requestAnimationFrame(frame)}
  function canStand(x,z){
    const r=.235;
    if(x < -7+r || x > 7-r || z < -10.9+r || z > 11-r)return false;
    return !obstacles.some(([a,b,c,d])=>x>a-r&&x<b+r&&z>c-r&&z<d+r);
  }
  function translate(dx,dz){
    // Resolve each axis separately to slide along the glass and timber.
    const p=camera.position;
    if(canStand(p.x+dx,p.z))p.x+=dx;
    if(canStand(p.x,p.z+dz))p.z+=dz;
  }
  function look(x,y){camera.rotation.y-=x;camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-y,-1.03,1.0);invalidate()}
  function updateNearby(){
    if(inHero)return;
    let match=null,min=2.9;
    for(const s of stations){const distance=s.box.distanceToPoint(camera.position);if(distance<min){min=distance;match=s.entry}}
    nearest=match;$('inspect').hidden=!match;
  }
  function frame(now){
    request=0;if(document.hidden)return;
    const delta=last?Math.min(.05,(now-last)/1000):1/60;
    const moving=keys.size>0||held.size>0;
    if(moving&&!panel?.open){
      const down=k=>keys.has(k)||[...held.values()].includes(k);
      const ahead=Number(down('forward'))-Number(down('back'));
      const across=Number(down('right'))-Number(down('left'));
      const turn=Number(down('turnRight'))-Number(down('turnLeft'));
      const tilt=Number(down('down'))-Number(down('up'));
      if(turn||tilt)look(turn*delta*1.48,tilt*delta);
      const scale=2.9*delta/Math.max(1,Math.hypot(ahead,across)),a=camera.rotation.y;
      translate((Math.cos(a)*across-Math.sin(a)*ahead)*scale,(-Math.sin(a)*across-Math.cos(a)*ahead)*scale);
      dirty=true;
    }
    if(dirty){
      updateNearby();renderer.render(scene,camera);dirty=false;
      if(debug){const info=window.museumProfile;if(info.frames.length<5000)info.frames.push(now);info.position=camera.position.toArray();info.yaw=camera.rotation.y;info.drawCalls=renderer.info.render.calls;info.ratio=ratio}
      if(last&&moving&&now-last>24)slow++;else slow=Math.max(0,slow-1);
      if(slow>14&&ratio>.60){ratio=Math.max(.60,ratio*.83);slow=0;resize()}
    }
    last=now;
    if(moving||looking){if(!request)request=requestAnimationFrame(frame)}else{last=0}
  }
  const keyMap={KeyW:'forward',ArrowUp:'forward',KeyS:'back',ArrowDown:'back',KeyA:'left',KeyD:'right',ArrowLeft:'turnLeft',ArrowRight:'turnRight',PageUp:'up',PageDown:'down'};
  function stop(){keys.clear();held.clear();drag=null;looking=false;last=0}
  window.addEventListener('blur',stop);
  if(inHero){
    canvas.addEventListener('blur',stop);
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()});
      observer.observe(canvas);
    }
  }
  document.addEventListener('visibilitychange',()=>{stop();if(!document.hidden)invalidate()});
  window.addEventListener('keydown',e=>{
    if(panel?.open||e.ctrlKey||e.metaKey||e.altKey||(inHero&&document.activeElement!==canvas))return;
    const action=keyMap[e.code];if(action){e.preventDefault();keys.add(action);invalidate()}
    else if(e.code==='KeyE'&&nearest)inspect(nearest);
    else if(!inHero&&e.code==='KeyM')showPlan();
  });
  window.addEventListener('keyup',e=>keys.delete(keyMap[e.code]));
  canvas.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0)return;
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0};looking=true;
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    drag.x=e.clientX;drag.y=e.clientY;drag.distance+=Math.abs(dx)+Math.abs(dy);look(dx*.004,dy*.004);
  });
  canvas.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const click=drag.distance<5;drag=null;looking=false;
    if(click&&!inHero){
      const bounds=canvas.getBoundingClientRect(),ray=new T.Raycaster();
      ray.setFromCamera(new T.Vector2(2*(e.clientX-bounds.left)/bounds.width-1,1-2*(e.clientY-bounds.top)/bounds.height),camera);
      const targets=stations.map(s=>({s,p:ray.ray.intersectBox(s.box,new T.Vector3())})).filter(h=>h.p).sort((a,b)=>a.p.distanceTo(camera.position)-b.p.distanceTo(camera.position));
      if(targets.length&&targets[0].p.distanceTo(camera.position)<8)inspect(targets[0].s.entry);
    }
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;looking=false});
  for(const button of document.querySelectorAll('[data-move]')){
    button.addEventListener('pointerdown',e=>{button.setPointerCapture(e.pointerId);held.set(e.pointerId,button.dataset.move);invalidate()});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,e=>held.delete(e.pointerId));
  }
  function show(title,body){stop();$('panel-title').textContent=title;$('panel-content').innerHTML=body;panel.showModal();$('close').focus()}
  function inspect(item){
    show(item.name[languageIndex],`<img class="exhibit" src="/media/medium/${item.image}.webp" alt="${item.name[languageIndex]}"><p>${item.desc[languageIndex]}</p><a href="/${document.documentElement.lang}/${item.route}">${t('Terokai koleksi','Explore the collection')} →</a>`);
  }
  function visit(id){
    const item=exhibits.find(e=>e.id===id);
    if(item){
      camera.position.set(item.view[0],home.y,item.view[1]);
      camera.lookAt(item.x,1.27,item.z);
    }else{camera.position.copy(home);camera.rotation.set(.06,0,0,'YXZ')}
    panel.close();lastReflection=-Infinity;invalidate();
  }
  function showPlan(){
    const stopButton=(id,cls)=>{const item=exhibits.find(e=>e.id===id);return `<button class="${cls}" data-stop="${id}">${item?item.name[languageIndex]:t('Pintu masuk','Entrance')}</button>`};
    show(t('Pelan dewan','Floor plan'),`<p>${t('Pilih lokasi untuk bergerak ke sana.','Choose a location to move there.')}</p><nav class="plan">${stopButton('coins','west')}${stopButton('world','east')}${stopButton('archive','west')}${stopButton('notes','middle')}${stopButton('history','east')}${stopButton('entrance','start')}</nav>`);
    for(const b of panel.querySelectorAll('[data-stop]'))b.onclick=()=>visit(b.dataset.stop);
  }
  if(!inHero){
    $('inspect').onclick=()=>{if(nearest)inspect(nearest)};
    $('map').onclick=showPlan;
    $('help').onclick=()=>show(t('Panduan kawalan','Controls'),`<ul><li>${t('W / S atau ↑ / ↓ untuk maju dan undur. A / D untuk ke sisi.','W / S or ↑ / ↓ to walk forward and back. A / D to step sideways.')}</li><li>${t('Seret untuk melihat. ← / → untuk berpusing. Page Up / Down untuk mendongak dan menunduk.','Drag to look. ← / → to turn. Page Up / Down to look up and down.')}</li><li>${t('Sentuh anak panah pada skrin untuk berjalan.','On a touch screen, hold the arrows to walk.')}</li><li>${t('Tekan E berhampiran pameran untuk melihat koleksi, atau M untuk pelan dewan.','Press E near a display to view it, or M for the floor plan.')}</li></ul>`);
    $('close').onclick=()=>panel.close();
    panel.addEventListener('close',()=>{canvas.focus({preventScroll:true});invalidate()});
    panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();unavailable()});
  if(!inHero)canvas.addEventListener('webglcontextrestored',()=>location.reload());
  if(touch&&!inHero)hint.textContent=t('Tahan anak panah untuk berjalan · Seret untuk melihat','Hold arrows to walk · Drag to look');
  new ResizeObserver(resize).observe(canvas.parentElement);resize();
  await renderer.compileAsync(scene,camera);
  renderer.render(scene,camera);initialized=true;
  if(inHero){canvas.dataset.ready='';canvas.tabIndex=0}
  else {
    $('museum').dataset.ready='';
    $('loading').setAttribute('aria-hidden','true');
    canvas.tabIndex=0;
    if(document.activeElement===document.body)canvas.focus({preventScroll:true});
  }
  invalidate();
}
openMuseum().catch(error=>{console.error(error);if(!initialized)unavailable()});
