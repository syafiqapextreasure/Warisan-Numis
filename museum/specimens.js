import * as T from 'three';
import {surfaces} from './specimen-surfaces.js';

const TAU=Math.PI*2;
const material=options=>new T.MeshStandardMaterial(options);
function part(parent,geometry,mat,x=0,y=0,z=0){
  const mesh=new T.Mesh(geometry,mat);
  mesh.castShadow=true;mesh.receiveShadow=true;mesh.position.set(x,y,z);parent.add(mesh);
  return mesh;
}
function block(parent,mat,width,height,depth,x=0,y=0,z=0){
  return part(parent,new T.BoxGeometry(width,height,depth),mat,x,y,z);
}
function canvasTexture(canvas){
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function surface(image,rect,size,fill,square=false){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.fillStyle=fill;c.fillRect(0,0,size,size);
  if(image){
    const [l,t,r,b]=rect,sw=(r-l)*image.width,sh=(b-t)*image.height;
    const targetH=square?Math.min(1,sh/sw)*size:size;
    c.drawImage(image,l*image.width,t*image.height,sw,sh,0,0,size,targetH);
  }
  return canvas;
}
// Use a circular relief mesh for the silhouette and broad engraving. A tangent-space
// normal map carries fine lettering into the close-up without adding tiny triangles.
function relief(parent,image,rect,radius,depth,silver,reverse=false){
  const canvas=surface(image,rect,512,silver?'#a4a09a':'#ba995d',true);
  const c=canvas.getContext('2d'),{width:n}=canvas,rgba=c.getImageData(0,0,n,n).data;
  const level=new Float32Array(n*n);
  for(let i=0;i<level.length;i++)level[i]=(rgba[i*4]*.27+rgba[i*4+1]*.6+rgba[i*4+2]*.13)/255;
  const at=(x,y)=>level[Math.max(0,Math.min(n-1,Math.round(y)))*n+Math.max(0,Math.min(n-1,Math.round(x)))];
  const normals=new Uint8Array(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const dx=(at(x-1,y)-at(x+1,y))*1.8,dy=(at(x,y+1)-at(x,y-1))*1.8,len=Math.hypot(dx,dy,1),i=(y*n+x)*4;
    normals[i]=127.5*(1+dx/len);normals[i+1]=127.5*(1+dy/len);normals[i+2]=127.5*(1+1/len);normals[i+3]=255;
  }
  const normalMap=new T.DataTexture(normals,n,n);normalMap.flipY=true;normalMap.magFilter=T.LinearFilter;
  normalMap.minFilter=T.LinearMipmapLinearFilter;normalMap.generateMipmaps=true;normalMap.needsUpdate=true;
  const positions=[],uv=[],indices=[],rings=26,sectors=96;
  for(let ring=0;ring<=rings;ring++)for(let j=0;j<=sectors;j++){
    const a=TAU*j/sectors,r=ring/rings,xx=r*Math.cos(a),yy=r*Math.sin(a);
    const u=.5+.499*xx,v=.5+.499*yy,lum=at(u*(n-1),(1-v)*(n-1));
    positions.push(xx*radius,yy*radius,depth/2+radius*(.004+.018*lum));uv.push(u,v);
    if(ring&&j){const k=ring*(sectors+1)+j;indices.push(k-sectors-2,k-1,k,k-sectors-2,k,k-sectors-1)}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
  const mesh=part(parent,g,material({map:canvasTexture(canvas),normalMap,metalness:.55,roughness:.40}));
  if(reverse)mesh.rotation.y=Math.PI;
}
function coin(item,front,back){
  const group=new T.Group(),r=item.diameterMm/2000,d=r*.144;
  const recipe=surfaces[item.image]||{};
  const silver=recipe.metal!=='gold',metal=material({color:silver?0xbab7ac:0xc09a52,roughness:.31,metalness:.82});
  const pos=[],indices=[],segments=384;
  // An actual bevel and fluted edge catch the display light at grazing angles.
  const profile=[[.969,-.52],[.992,-.46],[1,-.36],[1,.36],[.992,.46],[.969,.52]];
  for(let k=0;k<profile.length;k++)for(let j=0;j<=segments;j++){
    const [rad,z]=profile[k],a=j/segments*TAU;
    const edge=r*(rad-((k===2||k===3)?(.5+.5*Math.cos(96*a))*.012:0));
    pos.push(edge*Math.cos(a),edge*Math.sin(a),d*z);
    if(k&&j){const i=k*(segments+1)+j;indices.push(i-segments-2,i-segments-1,i,i-segments-2,i,i-1)}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(indices);g.computeVertexNormals();part(group,g,metal);
  const centered=image=>{const w=image?.width||1,h=image?.height||1,s=Math.min(w,h);return [(w-s)/(2*w),(h-s)/(2*h),(w+s)/(2*w),(h+s)/(2*h)]};
  relief(group,front,recipe.rect||centered(front),r*.974,d,silver);
  if(back)relief(group,back,centered(back),r*.974,d,silver,true);
  else part(group,new T.CircleGeometry(r*.984,96),metal,0,0,-d*.515).rotation.y=Math.PI;
  for(const sign of [-1,1])part(group,new T.TorusGeometry(r*.967,r*.015,8,96),metal,0,0,sign*d*.52);
  return group;
}
function pageEdges(){
  const canvas=document.createElement('canvas');canvas.width=64;canvas.height=256;
  const c=canvas.getContext('2d');c.fillStyle='#d4c8a9';c.fillRect(0,0,64,256);
  for(let y=0;y<256;y+=2){c.fillStyle='rgba(73,55,32,'+(.12+.13*(.5+.5*Math.sin(y*3.27)))+')';c.fillRect(0,y,64,1)}
  return material({map:canvasTexture(canvas),roughness:.94});
}
function volume(item,front,back){
  const group=new T.Group(),album=item.kind==='album';
  const cloth=material({color:album?0x24231e:0x6f2521,roughness:.59});
  const paper=pageEdges(),gold=material({color:0xc7a45a,metalness:.65,roughness:.34});
  const recipe=surfaces[item.image],face=(img,rect)=>material({map:canvasTexture(surface(img,rect,768,album?'#2b2825':'#79352d')),roughness:album?.39:.60});
  if(album){
    const metal=material({color:0xa9a7a0,metalness:.84,roughness:.28});
    for(const side of [-1,1]){
      const leaf=new T.Group();group.add(leaf);leaf.rotation.y=side*.12;leaf.position.x=side*.077;
      block(leaf,cloth,.156,.214,.008,0,0,-.008);
      block(leaf,paper,.149,.202,.009,0,0,.0005);
      const rect=recipe?(side>0?recipe.rect:[.055,.056,.474,.920]):[side>0?.52:.03,.03,side>0?.97:.48,.97];
      part(leaf,new T.PlaneGeometry(.146,.198),face(front,rect),0,0,.0056);
    }
    block(group,cloth,.023,.212,.015,0,0,-.018);
    for(const y of [-.072,-.024,.024,.072])part(group,new T.TorusGeometry(.009,.0012,8,32),metal,0,y,.004).rotation.x=Math.PI/2;
  }else{
    const w=.158,h=.224,d=.025;
    block(group,paper,w-.008,h-.009,d-.005,.001,0,0);
    for(const sign of [-1,1])block(group,cloth,w,h,.0026,0,0,sign*d*.5);
    const binding=part(group,new T.CylinderGeometry(d*.54,d*.54,h,24),cloth,-w*.5,0,0);
    binding.scale.x=.65;
    for(const y of [-h*.43,h*.43]){const band=part(group,new T.TorusGeometry(d*.54,.0007,6,28),gold,-w*.5,y,0);band.rotation.x=Math.PI/2;band.scale.x=.66}
    part(group,new T.PlaneGeometry(w-.002,h-.002),face(front,recipe?.rect||[0,0,1,1]),0,0,d*.5+.0014);
    if(back)part(group,new T.PlaneGeometry(w-.002,h-.002),face(back,[0,0,1,1]),0,0,-d*.5-.0014).rotation.y=Math.PI;
  }
  return group;
}
export function createSpecimen(item,front,back){
  return item.kind==='coin'?coin(item,front,back):volume(item,front,back);
}
