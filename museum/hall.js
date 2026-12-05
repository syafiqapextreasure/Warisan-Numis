import {createSpecimen} from './specimens.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

export const exhibits = [
  {id:'notes',name:['Wang Kertas Malaysia','Malaysian Banknotes'],x:0,z:1.1,view:[0,3.9]},
  {id:'coins',name:['Syiling Malaysia','Malaysian Coins'],x:-3.25,z:-4,view:[-3.25,-2.94]},
  {id:'world',name:['Koleksi Dunia & Aksesori','World Money & Accessories'],x:3.25,z:-4,view:[3.25,-1.7]},
  {id:'archive',name:['Arkib Terjual','Sold Archive'],x:-6.10,z:-.85,view:[-4.2,-.5]},
  {id:'history',name:['Sejarah Wang','Money Through Time'],x:6.10,z:-.85,view:[4.2,-.5]}

];

const up = new T.Vector3(0,1,0);
const v = (x,y,z)=>new T.Vector3(x,y,z);
const boxShape = new T.BoxGeometry();
const planeShape = new T.PlaneGeometry();
const point = new T.Object3D();
const standard = options => new T.MeshStandardMaterial(options);
const solid = (color,shine=22) => new T.MeshPhongMaterial({color,shininess:shine});

export async function buildHall(scene, renderer, compact, rooms) {
  const loader = new T.TextureLoader();
  const assetCache = new Map();
  function load(url) {
    if (!assetCache.has(url)) assetCache.set(url,loader.loadAsync(url).then(tex=>{
      tex.colorSpace=T.SRGBColorSpace;
      tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      return tex;
    }));
    return assetCache.get(url);
  }
  const [oak,grain,carving,vaultLogo,frieze,boards,panelled,alcove,lime,flutes,foliage] = await Promise.all(['oak','teak','carving','vault-plaque','frieze','ceiling','cabinet','bay','plaster','column','leaf'].map(name=>load('/museum/'+name+'.webp')));
  const en=document.documentElement.lang==='en';
  const history=[
    ['note-occupation','Wang Pendudukan Jepun','Japanese Occupation Note','occupation'],
    ['note-bank','Wang Kertas $10 Bank Negara','Bank Negara $10 Note','bank'],
    ['note-current','Wang Kertas RM50','Malaysian RM50 Note','current'],
    ['note-ceylon','Wang Kertas Satu Rupee Ceylon','Ceylon One Rupee Note',null]
  ].map(([asset,ms,english,era])=>({title:en?english:ms,image:'/museum/'+asset+'.webp',era}));
  const contents={...rooms,history};
  const pictures=new Map();
  await Promise.all([...new Set(Object.values(contents).flat().flatMap(item=>[item.texture||item.image,item.back].filter(Boolean)))].map(async url=>{
    try { pictures.set(url,standard({map:await load(url),roughness:.8})); }
    catch { /* A remote photo can be valid in HTML but unavailable as a WebGL texture. Use its title on the stand. */ }
  }));
  const timber = standard({map:grain,color:0xb99376,roughness:.49});
  const carved = standard({map:carving,color:0xffe3b3,roughness:.56,side:T.DoubleSide});
  const trim=solid(0x6a421e,40), ebony=solid(0x28251d), green=solid(0x18382d,26);
  const felt=solid(0x284432,5), plaster=standard({map:lime,roughness:.91}), stone=standard({map:lime,color:0xdfc7a5,roughness:.75});
  const shaft=standard({map:flutes,bumpMap:flutes,bumpScale:.014,roughness:.64});
  const cabinet=standard({map:panelled,roughness:.49});
  const niche=standard({map:alcove,roughness:.69});
  boards.wrapS=boards.wrapT=T.RepeatWrapping;boards.repeat.set(2,2.2);
  const brass=standard({color:0xc7a262,metalness:.57,roughness:.29});
  const polished=standard({color:0xe7c177,metalness:.72,roughness:.23});
  const shade=new T.MeshBasicMaterial({color:new T.Color(3.2,1.9,.78)});
  const roof=standard({map:boards,color:0xb59676,roughness:.58});
  const glaze=new T.MeshPhysicalMaterial({color:0x8ea99a,transparent:true,opacity:.085,depthWrite:false,roughness:.075,metalness:.5,clearcoat:1});
  const strip=new T.MeshBasicMaterial({map:frieze,color:0xd5b383});
  const batches = new Map();
  function add(shape,mat,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,parent=null) {
    point.position.set(x,y,z);point.rotation.set(rx,ry,rz);point.scale.set(sx,sy,sz);point.updateMatrix();
    const geo=shape.clone();
    geo.applyMatrix4(point.matrix);
    if(parent)geo.applyMatrix4(parent);
    if(!batches.has(mat))batches.set(mat,[]);
    batches.get(mat).push(geo.index?geo.toNonIndexed():geo);
  }
  const box=(...args)=>add(boxShape,...args);
  const plane=(mat,x,y,z,w,h,rx=0,ry=0,rz=0,matrix=null)=>add(planeShape,mat,x,y,z,w,h,1,rx,ry,rz,matrix);
  const cyl=(radiusTop,radiusBottom,h,segments=24)=>new T.CylinderGeometry(radiusTop,radiusBottom,h,segments);
  function beam(a,b,width,depth,mat){
    const mid=a.clone().lerp(b,.5),dir=b.clone().sub(a);
    const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up,dir.clone().normalize()));
    box(mat,mid.x,mid.y,mid.z,width,dir.length(),depth,rot.x,rot.y,rot.z);
  }
  function local(x,z,angle){return new T.Matrix4().makeRotationY(angle).setPosition(x,0,z)}
  const obstacles=[];
  function block(x,z,w,d){obstacles.push([x-w/2,x+w/2,z-d/2,z+d/2])}
  const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=64;
  const glowContext=glowCanvas.getContext('2d'),halo=glowContext.createRadialGradient(32,32,0,32,32,32);
  for(const [r,c] of [[0,'#fff6dadd'],[.12,'#ffda964d'],[.42,'#ffbd661b'],[1,'#f1933600']])halo.addColorStop(r,c);
  glowContext.fillStyle=halo;glowContext.fillRect(0,0,64,64);
  const glowMaterial=new T.SpriteMaterial({map:new T.CanvasTexture(glowCanvas),blending:T.AdditiveBlending,transparent:true,depthWrite:false});
  function glow(x,y,z,size){const s=new T.Sprite(glowMaterial);s.position.set(x,y,z);s.scale.setScalar(size);scene.add(s)}
  function lamp(x,y,z,scale=1) {
    const bulb=new T.SphereGeometry(1,14,9);
    add(bulb,shade,x,y,z,.23*scale,.24*scale,.23*scale);
    for(const dy of [-.18,0,.17])add(cyl(.23,.23,.021,16),brass,x,y+dy*scale,z,scale,scale,scale);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;beam(v(x+.09*scale*Math.cos(a),y-.25*scale,z+.09*scale*Math.sin(a)),v(x+.23*scale*Math.cos(a),y+.15*scale,z+.23*scale*Math.sin(a)),.016*scale,.016*scale,brass)}
    add(cyl(.05,.25,.16),brass,x,y+.25*scale,z,scale,scale,scale);
    beam(v(x,y+.30*scale,z),v(x,7.1,z),.027,.027,trim);
    const bounce=new T.PointLight(0xffce94,32,11,2);bounce.position.set(x,y-.12,z);scene.add(bounce);
    glow(x,y,z+.05,1.35*scale);
  }

  // Octagonal capitals and stepped bases keep the timber bays readable from every aisle.
  function column(x,z) {
    box(stone,x,.14,z,.65,.28,.65);box(trim,x,.30,z,.58,.06,.58);
    add(cyl(.205,.265,3.37,40),shaft,x,2.01,z);
    for(const [y,r,h] of [[.4,.30,.10],[3.65,.26,.10],[3.76,.33,.13],[3.90,.38,.13]])
      add(cyl(r,r*.98,h,16),y===3.76?brass:stone,x,y,z);
    box(timber,x,4.02,z,.76,.14,.7);block(x,z,.65,.65);
    for(const face of [-1,1])plane(strip,x,3.98,z+face*.36,.70,.115,0,face===1?0:Math.PI);
  }
  // Carved spandrels follow the underside of each arch rather than filling the archway.
  function arch(x,z,width,y,height,angle=0) {
    const sh=new T.Shape();sh.moveTo(-width/2,0);sh.lineTo(-width/2,height+.21);sh.lineTo(width/2,height+.21);sh.lineTo(width/2,0);
    sh.bezierCurveTo(width*.47,height*.60,width*.21,height*.82,0,height);
    sh.bezierCurveTo(-width*.21,height*.82,-width*.47,height*.60,-width/2,0);
    const geo=new T.ExtrudeGeometry(sh,{depth:.20,bevelEnabled:false,curveSegments:14});
    const uv=geo.attributes.uv,pos=geo.attributes.position;
    for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i)/width+.5,pos.getY(i)/(height+.21));
    add(geo,carved,x,y,z,1,1,1,0,angle);
  }
  for(const side of [-1,1]){
    const x=side*7.35;
    box(plaster,x,2.72,0,.28,5.44,22.8);
    box(green,x-side*.16,.59,0,.12,1.18,22.8);
    for(const [y,h] of [[.10,.15],[1.15,.085],[4.48,.17],[4.77,.06]])box(y===4.77?brass:trim,x-side*.25,y,0,.18,h,22.8);
    for(let z=-9;z<=10;z+=3.2){
      box(timber,x-side*.20,2.85,z,.19,5.5,.19);
      plane(niche,x-side*.22,2.81,z+1.50,1.99,3.08,0,-side*Math.PI/2);
    }
    const eaveX=side*4.95;
    for(const z of [-8,-3,2,7])column(eaveX,z);
    for(const z of [-5.5,-.5,4.5])arch(eaveX,z,4.76,3.67,.83,Math.PI/2);
    box(timber,eaveX,4.62,-.5,.35,.27,16.6);
    const angle=-side*Math.atan2(2.89,7.5);
    box(roof,side*3.75,5.92,0,8.08,.13,23,0,0,angle);
    for(let j=1;j<17;j++)box(timber,side*j*.445,7.38-j*.172,0,.04,.049,22.9,0,0,angle);
    for(let z=-10.9;z<11.4;z+=1.55)beam(v(0,7.31,z),v(side*7.4,4.46,z),.105,.12,timber);
    for(const z of [-8,-3,2,7]){
      beam(v(0,7.12,z),v(side*7.28,4.29,z),.24,.24,trim);
      beam(v(side*4.93,4.45,z),v(side*3.95,5.55,z),.16,.18,timber);
    }
  }
  box(timber,0,7.22,0,.24,.22,22.8);
  for(const z of [-7.8,-1.4,5.35])lamp(0,5.25,z,1.38);
  // Gable ends and the deep, gilded niche at the end of the central axis.
  for(const z of [-11.23,11.30]){
    box(plaster,0,2.38,z,14.8,4.76,.23);
    const shape=new T.Shape();shape.moveTo(-7.4,0);shape.lineTo(7.4,0);shape.lineTo(0,2.92);shape.closePath();
    add(new T.ShapeGeometry(shape),timber,0,4.63,z-(z>0?.14:-.14));
  }
  box(green,0,2.58,-10.98,5.08,5.15,.18);
  for(const x of [-6.0,-3.35,3.35,6.0]){
    plane(niche,x,2.54,-11.03,2.05,3.95);
    box(trim,x,.55,-10.94,2.1,.10,.19);
  }
  for(const x of [-2.40,2.40]){
    box(trim,x,2.66,-10.75,.23,5.13,.32);
    box(brass,x,2.67,-10.55,.075,5.13,.08);
  }
  const crestOutline=new T.Shape();
  crestOutline.moveTo(-2.4,0);crestOutline.lineTo(2.4,0);crestOutline.lineTo(2.4,3.89);
  crestOutline.bezierCurveTo(2.35,4.84,1.45,5.46,0,6.09);
  crestOutline.bezierCurveTo(-1.45,5.46,-2.35,4.84,-2.4,3.89);crestOutline.closePath();
  const crest=new T.ShapeGeometry(crestOutline,32),crestUv=crest.attributes.uv;
  for(let i=0;i<crestUv.count;i++)crestUv.setXY(i,.5+crest.attributes.position.getX(i)/4.8,crest.attributes.position.getY(i)/6.09);
  add(crest,niche,0,.1,-10.78);
  function plaqueOutline(width,height,radius) {
    const w=width/2,h=height/2,shape=new T.Shape();
    shape.moveTo(-w+radius,-h);shape.lineTo(w-radius,-h);
    shape.quadraticCurveTo(w,-h,w,-h+radius);shape.lineTo(w,h-radius);
    shape.quadraticCurveTo(w,h,w-radius,h);shape.lineTo(-w+radius,h);
    shape.quadraticCurveTo(-w,h,-w,h-radius);shape.lineTo(-w,-h+radius);
    shape.quadraticCurveTo(-w,-h,-w+radius,-h);
    return shape;
  }
  const plaqueWidth=3.55,plaqueHeight=plaqueWidth*642/772;
  const rimShape=plaqueOutline(plaqueWidth+.08,plaqueHeight+.08,.14);
  const rimMesh=new T.ExtrudeGeometry(rimShape,{depth:.095,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.014,bevelThickness:.012});
  add(rimMesh,polished,0,3.26,-10.60);
  const enamel=new T.ShapeGeometry(plaqueOutline(plaqueWidth,plaqueHeight,.105));
  const enamelUv=enamel.attributes.uv;
  for(let i=0;i<enamelUv.count;i++){
    enamelUv.setXY(i,enamel.attributes.position.getX(i)/plaqueWidth+.5,enamel.attributes.position.getY(i)/plaqueHeight+.5);
  }
  const sign=new T.MeshPhysicalMaterial({map:vaultLogo,bumpMap:vaultLogo,bumpScale:.012,roughness:.68,specularIntensity:.12,emissive:0xffffff,emissiveMap:vaultLogo,emissiveIntensity:.45});
  add(enamel,sign,0,3.26,-10.489);
  box(stone,0,.14,-10.6,7.5,.28,.98);box(stone,0,.066,-9.98,7.9,.13,.40);
  block(0,-10.65,8.05,1.7);
  // Sample only the four inner corners of the photographed carving. World-space
  // rails supply the border, so the old camera perspective is not baked in twice.
  const inset=new T.PlaneGeometry(1,1,6,6);
  const uv=inset.attributes.uv;
  for(let i=0;i<uv.count;i++){
    const u=uv.getX(i),v=uv.getY(i);
    const px=21+238*u;
    const py=(1-v)*(316-12*u)+v*(24-12*u);
    uv.setXY(i,px/284,1-py/326);
  }
  function carvedPanel(x,y,z,size,angle,parent){
    const face=new T.Matrix4().makeRotationY(angle).setPosition(x,y,z);
    if(parent)face.premultiply(parent);
    add(inset,carved,0,0,0,size,size,1,0,0,0,face);
    const rail=size*.043,lip=size*.009;
    for(const sign of [-1,1]){
      box(trim,sign*(size+rail)/2,0,0,rail,size+rail*2,rail*.65,0,0,0,face);
      box(trim,0,sign*(size+rail)/2,0,size,rail,rail*.65,0,0,0,face);
      box(brass,sign*size/2,0,lip,lip,size,lip,0,0,0,face);
      box(brass,0,sign*size/2,lip,size,lip,lip,0,0,0,face);
    }
  }
  // The two entrance leaves have raised mouldings, inset carved wood, and solid brass pulls.
  for(const side of [-1,1]){
    const x=side*2.18,z=7.58,m=local(x,z,side*.44),w=1.02,h=3.7;
    box(timber,0,h/2,0,w,h,.18,0,0,0,m);
    for(const face of [-1,1]){
      const front=face*.108;
      for(const y of [1.47,2.87]){
        carvedPanel(0,y,front,.82,face===1?0:Math.PI,m);
      }
      if(face===1){
        add(new T.SphereGeometry(.045,14,10),brass,-side*.32,1.91,front+.032,1,1,1,0,0,0,m);
        add(new T.TorusGeometry(.105,.021,10,32),polished,-side*.32,1.81,front+.055,1,1.13,1,.12,0,0,m);
      }
    }
    block(x,z,1.13,.67);
    box(timber,side*5.1,2.11,7.58,4.7,4.22,.23);
    carvedPanel(side*3.6,2.0,7.72,1.2,0);
    box(trim,side*2.76,2.2,7.6,.30,4.38,.40);
    block(side*5.16,7.6,4.9,.38);
  }
  box(timber,0,4.23,7.58,5.65,.38,.44);
  plane(strip,0,4.22,7.815,5.48,.20);
  for(const x of [-4.75,4.75])carvedPanel(x,2.25,11.12,2.5,Math.PI);
  carvedPanel(0,2.55,11.10,2.4,Math.PI);

  const targets=[];
  const pickMaterial=new T.MeshBasicMaterial();
  const modelsBySku=new Map(),labels=new Map();
  function mountSolid(item,x,y,z,pitch,m,station){
    if(!modelsBySku.has(item.sku)){
      const image=pictures.get(item.texture||item.image)?.map.image;
      const back=pictures.get(item.back)?.map.image;
      modelsBySku.set(item.sku,createSpecimen(item,image,back));
    }
    const original=modelsBySku.get(item.sku), placed=original.clone(true);
    const coin=item.kind==='coin',cy=y-.036*Math.sin(pitch),cz=z+.036*Math.cos(pitch);
    const radius=coin?item.diameterMm/2000:.112;
    placed.position.set(x,cy,cz);
    placed.rotation.set(pitch,coin?.09:-.12,0,'YXZ');placed.updateMatrix();placed.applyMatrix4(m);
    scene.add(placed);placed.updateMatrixWorld();
    placed.traverse(mesh=>{if(mesh.isMesh){mesh.userData={item,station};targets.push(mesh)}});
    const shelfY=Math.max(.944,cy-radius*Math.cos(pitch)-.016);
    const shelfW=coin?.207:item.kind==='album'?.345:.211;
    const shelfDepth=coin?.142:.182;
    // Small easels sit on velvet-topped oak risers; the larger brass label is
    // selectable separately from the correctly scaled specimen.
    const shelfCenter=cz+.009,base=coin&&station==='coins'?1.068:.932,thick=.009;
    if(shelfY>1.65){
      box(ebony,x,shelfY-.022,shelfCenter-.10,shelfW,.037,.34,0,0,0,m);
    }else{
      const height=shelfY-base;
      box(ebony,x,base+height/2,shelfCenter,shelfW,height,shelfDepth,0,0,0,m);
      box(trim,x,base+.004,shelfCenter,shelfW+.004,.008,shelfDepth+.004,0,0,0,m);
    }
    box(felt,x,shelfY+thick/2,shelfCenter,shelfW,thick,shelfDepth,0,0,0,m);
    const stemHeight=Math.max(.008,cy-shelfY);
    box(brass,x,shelfY+stemHeight/2,cz-.008,coin?.0025:.009,stemHeight,.003,0,0,0,m);
    if(coin)for(const sign of [-1,1]){
      const stemX=x+sign*radius*.48;
      box(polished,stemX,cy-radius*.82,cz+.001,.0013,.0045,.003,0,0,sign*.25,m);
    }
    const labelY=shelfY-.014,labelZ=shelfCenter+shelfDepth/2+.014,labelW=Math.min(.196,shelfW);
    if(!labels.has(item.sku))labels.set(item.sku,plaque(item.title));
    const labelHeight=.032;
    box(trim,x,labelY,labelZ,labelW+.005,labelHeight+.004,.002,-.36,0,0,m);
    plane(labels.get(item.sku),x,labelY+.001,labelZ+.002,labelW,labelHeight,-.36,0,0,m);
    const hit=new T.Mesh(planeShape,pickMaterial);
    hit.position.set(x,labelY+.001,labelZ+.003);hit.rotation.x=-.36;hit.scale.set(labelW,labelHeight+.004,1);
    hit.updateMatrix();hit.matrixWorld.multiplyMatrices(m,hit.matrix);hit.userData={item,station};targets.push(hit);
  }
  function mount(item,x,y,z,maxWidth,maxHeight,pitch,m,station){
    if(['coin','book','album'].includes(item.kind)){mountSolid(item,x,y,z,pitch,m,station);return}
    let mat=pictures.get(item.texture||item.image);
    if(!mat)mat=plaque(item.title);
    const image=mat.map.image, aspect=image.width/image.height;
    const w=Math.min(maxWidth,maxHeight*aspect),h=w/aspect;
    box(ebony,x,y,z,w+.045,h+.045,.045,pitch,0,0,m);
    const fy=y-.036*Math.sin(pitch),fz=z+.036*Math.cos(pitch);
    plane(mat,x,fy,fz,w,h,pitch,0,0,m);
    const hit=new T.Mesh(planeShape,pickMaterial);
    hit.position.set(x,fy,fz);hit.rotation.x=pitch;hit.scale.set(w+.045,h+.045,1);
    hit.updateMatrix();hit.matrixWorld.multiplyMatrices(m,hit.matrix);
    hit.userData={item,station};targets.push(hit);
    box(brass,x,(y+.91)/2,z-.055,.036,Math.max(.08,y-.91),.038,0,0,0,m);
    box(ebony,x,.95,z-.04,w*.36,.053,.22,0,0,0,m);
  }
  const stations=[];
  function plaque(text){
    const label=document.createElement('canvas');label.width=768;label.height=118;
    const c=label.getContext('2d');c.fillStyle='#d5c49a';c.fillRect(0,0,768,118);
    c.strokeStyle='#897047';c.lineWidth=3;c.strokeRect(7,7,754,104);
    c.font='500 47px Georgia';c.fillStyle='#2d2317';c.textAlign='center';c.textBaseline='middle';c.fillText(text,384,60,714);
    const tex=new T.CanvasTexture(label);tex.colorSpace=T.SRGBColorSpace;
    return standard({map:tex,roughness:.61});
  }
  function casework(entry,index) {
    const wall=index>=3,angle=wall?(index===3?Math.PI/2:-Math.PI/2):0;
    const width=wall?6.55:index===0?3.32:2.02,depth=wall?.98:1.22;
    const m=local(entry.x,entry.z,angle),base=.86,high=wall?2.83:1.76;
    const b=(mat,x,y,z,w,h,d)=>box(mat,x,y,z,w,h,d,0,0,0,m);
    b(ebony,0,.095,0,width+.12,.19,depth+.12);
    b(green,0,.48,0,width,.77,depth);
    b(trim,0,.81,0,width+.05,.12,depth+.03);
    b(brass,0,.875,0,width+.07,.035,depth+.065);
    b(felt,0,.91,0,width,.045,depth);
    for(const y of [.21,.71])b(trim,0,y,depth*.5+.012,width-.20,.032,.034);
    for(let i=0;i<(wall?6:3);i++)b(trim,-width*.46+i*(width*.92/(wall?5:2)),.46,depth*.5+.013,.034,.49,.032);
    for(const s of [-1,1])plane(cabinet,0,.476,s*(depth*.5+.036),width-.06,.60,0,s===1?0:Math.PI,0,m);
    for(const s of [-1,1])plane(cabinet,s*(width*.5+.009),.476,0,depth-.06,.60,0,s*Math.PI/2,0,m);
    plane(plaque(entry.name[document.documentElement.lang==='en'?1:0]),0,.665,depth*.5+.06,Math.min(1.10,width*.44),.125,0,0,0,m);
    if(wall)b(green,0,(base+high)/2,-depth*.48,width,high-base,.07);
    for(const xx of [-1,1])for(const zz of [-1,1])b(brass,xx*(width*.5-.013),(base+high)/2,zz*depth*.5,.022,high-base,.022);
    for(const sign of [-1,1]){
      b(brass,0,high,sign*depth*.5,width+.045,.023,.023);
      b(brass,sign*width*.5,high,0,.023,.023,depth);
    }
    b(shade,0,high-.028,depth*.34,width*.94,.017,.018);
    b(glaze,0,(base+high)/2,0,width,high-base,depth);
    const items=contents[entry.id]||[];
    const columns=wall?Math.min(4,items.length):items.length;
    if(entry.id==='coins'&&columns){
      const padWidth=.30*columns+.05;
      b(ebony,0,.995,-.008,padWidth,.123,.286);
      b(brass,0,1.051,-.008,padWidth+.002,.003,.288);
      b(felt,0,1.062,-.008,padWidth,.013,.286);
    }
    for(let i=0;i<columns;i++){
      const x=(i-(columns-1)/2)*(entry.id==='coins'?.30:width/(columns+.26)),w=width/(columns+.7)*.91;
      if(wall){
        b(ebony,x,high-.09,.19,.12,.12,.13);
        b(shade,x,high-.157,.19,.08,.015,.09);
        const at=v(x,high-.17,.19).applyMatrix4(m);glow(at.x,at.y,at.z,.43);
      }
      mount(items[i],x,wall?1.92:entry.id==='coins'?1.133:1.25+(i%2)*.085,-.05,w,wall?.65:.49,-.24,m,entry.id);
      const lower=wall?(items[columns+i]||(entry.id==='history'?items[(i+1)%columns]:null)):null;
      if(lower)mount(lower,x,1.10,.16,w*.77,.39,-.76,m,entry.id);
      else if(index===0&&i!==1)mount(items[i],x,.986,.29,w*.68,.27,-1.14,m,entry.id);
    }
    const sx=entry.x,sz=entry.z+(wall?0:.25),sy=wall?3.29:3.42;
    const spot=new T.SpotLight(0xffdfac,wall?36:29,7,wall?.92:.76,.50,1.65);
    spot.position.set(sx+(wall?(index===3?1:-1):0),sy,sz+.47);
    spot.target.position.set(sx,wall?1.35:.9,entry.z);
    spot.castShadow=true;spot.shadow.mapSize.set(512,512);
    spot.shadow.camera.near=.25;spot.shadow.camera.far=7;spot.shadow.bias=-.0013;spot.shadow.normalBias=.012;
    scene.add(spot,spot.target);
    add(cyl(.082,.10,.15,12),trim,spot.position.x,sy+.08,spot.position.z);
    add(cyl(.065,.078,.018,12),shade,spot.position.x,sy,spot.position.z);
    beam(v(spot.position.x,sy+.15,spot.position.z),v(spot.position.x,4.64,spot.position.z),.014,.014,trim);
    block(entry.x,entry.z,wall?depth+.12:width+.12,wall?width+.12:depth+.12);
    stations.push({entry,items,box:new T.Box3(v(entry.x-(wall?depth:width)/2,.02,entry.z-(wall?width:depth)/2),v(entry.x+(wall?depth:width)/2,high,entry.z+(wall?width:depth)/2))});
  }
  exhibits.forEach(casework);

  // A lathed planter and folded, tapered leaves create a real silhouette against the door.
  const leafMat=standard({map:foliage,roughness:.52,side:T.DoubleSide});
  for(const [x,z] of [[-2.52,6.05],[2.52,6.05],[-4.75,-8.9],[4.75,-8.9]]){
    add(new T.LatheGeometry([[.18,0],[.31,.08],[.40,.41],[.34,.59],[.31,.63],[.26,.63]].map(([x,y])=>new T.Vector2(x,y)),24),trim,x,0,z);
    add(cyl(.35,.35,.034),brass,x,.58,z);block(x,z,.65,.65);
    for(let n=0;n<23;n++){
      const a=n*2.40,reach=.30+((n*13)%9)*.073,h=.46+((n*5)%13)*.078;
      const verts=[],uv=[],indices=[];
      for(let k=0;k<=7;k++){const t=k/7,r=reach*t*t,wide=Math.sin(Math.PI*t)*.12;
        for(const s of [-1,0,1]){verts.push(x+Math.cos(a)*r+s*wide*Math.sin(a),.51+h*Math.sin(t*1.85)+(s===0?.028:0),z+Math.sin(a)*r-s*wide*Math.cos(a));uv.push((s+1)/2,t)}
        if(k){const i=k*3;indices.push(i-3,i-2,i,i,i-2,i+1,i-2,i-1,i+1,i+1,i-1,i+2)}
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();add(g,leafMat,0,0,0);
    }
  }
  for(const [material,geometries] of batches){
    const merged=mergeGeometries(geometries);
    const mesh=new T.Mesh(merged,material);
    mesh.castShadow=material!==glaze&&!material.isMeshBasicMaterial;
    mesh.receiveShadow=!material.transparent;
    scene.add(mesh);
    for(const geo of geometries)geo.dispose();
  }
  scene.add(new T.HemisphereLight(0xffe8c7,0x997c5d,.62));
  const sun=new T.DirectionalLight(0xffe0ac,.98);sun.position.set(-4,8,9);scene.add(sun);
  const rim=new T.DirectionalLight(0xffbf79,.68);rim.position.set(4,4,-6);scene.add(rim);
  // A single captured environment supplies the lacquer, brass and glass with the room's actual highlights.
  const cube=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType});
  const probe=new T.CubeCamera(.15,45,cube);probe.position.set(0,2.25,-.7);
  probe.update(renderer,scene);
  const prefilter=new T.PMREMGenerator(renderer);
  scene.environment=prefilter.fromCubemap(cube.texture).texture;
  scene.environmentIntensity=.65;
  prefilter.dispose();cube.dispose();
  renderer.shadowMap.needsUpdate=true;
  const floor=reflectiveOak(oak,compact,obstacles);
  scene.add(floor);
  return {obstacles,stations,floor,targets,modelsBySku};
}

function reflectiveOak(oak,compact,obstacles){
  oak.wrapS=oak.wrapT=T.RepeatWrapping;
  // Bake broad contact shadows and pools of light into a low-frequency floor map.
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=768;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#a69479';ctx.fillRect(0,0,512,768);
  const px=x=>(x/15+.5)*512,pz=z=>(z/23+.5)*768;
  for(const e of exhibits){const x=px(e.x),z=pz(e.z);const g=ctx.createRadialGradient(x,z,8,x,z,110);g.addColorStop(0,'#ffe1aa');g.addColorStop(1,'#ffe1aa00');ctx.fillStyle=g;ctx.fillRect(x-110,z-110,220,220)}
  ctx.filter='blur(6px)';ctx.fillStyle='#312a21b8';for(const [x1,x2,z1,z2] of obstacles)ctx.fillRect(px(x1)-3,pz(z1)-3,px(x2)-px(x1)+6,pz(z2)-pz(z1)+6);
  const illumination=new T.CanvasTexture(canvas);illumination.colorSpace=T.SRGBColorSpace;
  const shader={...Reflector.ReflectorShader,uniforms:{...Reflector.ReflectorShader.uniforms,oak:{value:null},lightmap:{value:null}},
    vertexShader:Reflector.ReflectorShader.vertexShader.replace('void main() {','varying vec2 floorUv; void main() { floorUv=uv;'),
    fragmentShader:`uniform sampler2D oak;uniform sampler2D lightmap;uniform sampler2D tDiffuse;varying vec4 vUv;varying vec2 floorUv;
      void main(){vec3 wood=texture2D(oak,floorUv*vec2(3.5,5.4)).rgb;vec3 diffuse=texture2D(lightmap,floorUv).rgb;
      vec2 p=vUv.xy/vUv.w;float grain=dot(wood,vec3(.3,.58,.12));p.x+=(grain-.19)*.0012;
      vec3 reflection=texture2D(tDiffuse,p).rgb*.4;
      reflection+=(texture2D(tDiffuse,p+vec2(.0014,.0025)).rgb+texture2D(tDiffuse,p-vec2(.0014,.0025)).rgb)*.3;
      gl_FragColor=vec4(wood*(.62+diffuse*1.28)+reflection*(.17+.15*grain),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`};
  const floor=new Reflector(new T.PlaneGeometry(15,23),{shader,textureWidth:compact?400:640,textureHeight:compact?320:400,clipBias:.002,multisample:0});
  floor.material.uniforms.oak.value=oak;floor.material.uniforms.lightmap.value=illumination;
  floor.rotation.x=-Math.PI/2;
  return floor;
}
