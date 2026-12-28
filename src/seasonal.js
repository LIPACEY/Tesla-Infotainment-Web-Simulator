// Original seasonal display accessories in model coordinates. Door and hood
// decorations use the original surfaces so they move with the panel hinges.
import * as THREE from 'three';

const red=0xc62127, berry=0x9b1719, gold=0xe8a442, cream=0xffe3a1;
const vec=(...a)=>new THREE.Vector3(...a);
function decal(kind,hood){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=768;
  const c=canvas.getContext('2d');
  c.translate(384,384);
  const circle=(x,y,r,color)=>{
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill();
  };
  if(kind==='lunar'){
    c.save();c.rotate(Math.PI/4);
    const gradient=c.createLinearGradient(-225,-225,225,225);
    gradient.addColorStop(0,'#fc5543');gradient.addColorStop(1,'#9e070b');
    c.fillStyle=gradient;c.fillRect(-221,-221,442,442);
    c.strokeStyle='#f3b85e';c.lineWidth=11;c.strokeRect(-207,-207,414,414);
    c.lineWidth=3;c.strokeRect(-192,-192,384,384);
    for(let i=0;i<4;i++){
      c.lineWidth=6;c.strokeRect(125,125,67,67);
      c.strokeRect(147,147,45,45);c.rotate(Math.PI/2);
    }
    c.restore();
    c.textAlign='center';c.textBaseline='middle';
    c.font='bold 300px KaiTi, STKaiti, "Microsoft YaHei", serif';
    c.fillStyle='#ffdb8a';c.fillText('福',0,6);
  }else{
    const flake=(x,y,r)=>{
      c.save();c.translate(x,y);c.scale(r,r);
      c.strokeStyle='#e3f6ff';c.lineWidth=.085;c.lineCap='round';
      for(let i=0;i<6;i++){
        c.beginPath();c.moveTo(0,0);c.lineTo(0,1);
        c.moveTo(-.21,.53);c.lineTo(0,.72);c.lineTo(.21,.53);
        c.moveTo(-.18,.27);c.lineTo(0,.41);c.lineTo(.18,.27);c.stroke();
        c.rotate(Math.PI/3);
      }
      c.restore();
    };
    flake(0,0,hood?202:248);flake(-256,147,64);flake(230,-161,83);
    circle(-224,-188,19,'#fff');circle(252,166,16,'#fff');circle(-130,-224,9,'#fff');
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  return new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:false,
    side:THREE.DoubleSide,alphaTest:.04});
}

export function createAccessories(root,parts){
  const groups=new Map(),pigments=new Map();
  const sphere=new THREE.SphereGeometry(1,24,16);
  function build(skin){
    const lunar=skin==='lunar';
    const group=new THREE.Group(),all=[group];
    root.add(group);
    const mesh=(parent,shape,color,x=0,y=0,z=0)=>{
      if(!pigments.has(color)){
        const material=new THREE.MeshPhongMaterial({color,shininess:color===gold?49:24,
          emissive:color,emissiveIntensity:.13,specular:color===gold?0xffcd7a:0x424246,toneMapped:false});
        pigments.set(color,material);
      }
      const obj=new THREE.Mesh(shape,pigments.get(color));
      obj.position.set(x,y,z);parent.add(obj);return obj;
    };
    function oval(obj,x,y,z,rx,ry,rz,color){
      const m=mesh(obj,sphere,color,x,y,z);
      m.scale.set(rx,ry,rz);return m;
    }
    function stem(obj,a,b,r,R,color){
      const start=vec(...a),end=vec(...b);
      const rod=mesh(obj,new THREE.CylinderGeometry(R,r,start.distanceTo(end),12),color);
      rod.position.lerpVectors(start,end,.5);
      rod.quaternion.setFromUnitVectors(rod.up,end.clone().sub(start).normalize());
      oval(obj,...b,R,R,R,color);
    }
    const badges=[decal(skin,true),decal(skin,false)];
    for(const id of ['hood','door-fl','door-fr']){
      const pivot=parts[id];if(!pivot)continue;
      const hood=id==='hood',sign=id==='door-fr'?1:-1;
      for(const src of [...pivot.children]){
        if(!src.isMesh||!src.name.startsWith('mesh:')||src.material.uniforms?.kind.value!==9)continue;
        const geom=src.geometry.clone();
        const pos=geom.getAttribute('position'),uv=[];
        for(let i=0;i<pos.count;i++){
          const x=pos.getX(i)+pivot.position.x,y=pos.getY(i)+pivot.position.y;
          const z=pos.getZ(i)+pivot.position.z;
          if(hood)uv.push(.5-(z/.78),.5-(x-1.66)/.76);
          else uv.push(.5-(x-.29)*sign/.61,.5+(y-.615)/.61);
        }
        geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
        const badge=new THREE.Mesh(geom,badges[hood?0:1]);badge.renderOrder=6;
        pivot.add(badge);all.push(badge);
      }
    }
    if(lunar){
      // A pair of pleated silk lanterns on a low roof rack.
      for(const s of [-1,1]){
        const lamp=new THREE.Group();
        lamp.position.set(-.27,1.635,s*.48);group.add(lamp);
        stem(lamp,[0,-.305,0],[0,-.105,0],.038,.025,berry);
        oval(lamp,0,0,0,.181,.141,.181,berry);
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6;
          const fold=oval(lamp,.083*Math.sin(a),0,.083*Math.cos(a),.062,.143,.115,red);
          fold.rotation.y=a;
        }
        for(const d of [-1,1]){
          mesh(lamp,new THREE.CylinderGeometry(.079,.079,.036,24),gold,0,d*.142,0);
          mesh(lamp,new THREE.CylinderGeometry(.052,.052,.015,24),berry,0,d*.164,0);
        }
        oval(lamp,0,.181,0,.028,.032,.028,gold);
        const cord=new THREE.TorusGeometry(.052,.009,8,28);
        mesh(lamp,cord,gold,0,.23,0).rotation.y=.55;
        for(let i=-2;i<=2;i++){
          const x=i*.027;
          stem(lamp,[x,-.086,s*.113],[x,-.31,s*.228],.006,.012,i%2?gold:red);
        }
      }
      // Knotted rosette above the front bumper.
      oval(group,2.34,.471,0,.067,.087,.087,berry);
      for(let i=0;i<9;i++){
        const a=i*2*Math.PI/9;
        oval(group,2.371,.47+Math.cos(a)*.07,.07*Math.sin(a),.052,.055,.055,red);
      }
      oval(group,2.418,.47,0,.027,.045,.045,gold);
    }else{
      // Velvet antlers with rounded tines, ear linings, bells and pompom.
      for(const side of [-1,1]){
        const horn=new THREE.Group();horn.position.set(.05,1.326,.52*side);
        horn.scale.z=side;group.add(horn);
        const branch=(a,b,r,R)=>stem(horn,a,b,r,R,0x915231);
        branch([0,-.07,0],[-.028,.184,.073],.043,.039);
        branch([-.028,.184,.073],[0,.33,.179],.039,.033);
        branch([0,.33,.179],[-.012,.491,.2],.033,.029);
        branch([-.014,.129,.058],[.067,.26,-.045],.034,.026);
        branch([0,.327,.174],[.05,.395,.309],.028,.025);
        branch([.05,.395,.309],[.067,.462,.328],.025,.022);
        branch([-.006,.327,.184],[-.114,.425,.127],.027,.023);
        oval(horn,.058,.036,.112,.048,.066,.144,0x9a5d37).rotation.x=-.48;
        oval(horn,.082,.04,.122,.033,.047,.109,0xffc6a0).rotation.x=-.48;
        oval(horn,.08,.223,-.04,.035,.045,.035,gold);
        oval(horn,.067,.415,.327,.038,.044,.038,red);
        oval(horn,0,.105,.047,.055,.034,.057,0x196449);
        oval(horn,0,.148,.061,.051,.021,.051,red);
      }
      oval(group,2.346,.462,0,.108,.117,.127,0xd31323);
      oval(group,2.437,.516,-.022,.012,.017,.027,0xff9084);
    }
    groups.set(skin,all);
  }
  return (skin,parked)=>{
    if(parked&&['winter','lunar'].includes(skin)&&!groups.has(skin))build(skin);
    for(const [key,objects] of groups)for(const obj of objects)obj.visible=parked&&skin===key;
  };
}
