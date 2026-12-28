/**
 * Make the showroom's load-time copy of the Highland GLB.
 * The original stays intact for Blender, attribution and the GLB fallback.
 * All live materials are selected by the sourceMaterial node attribute in
 * studio.js. No original image/texture is sampled in this renderer.
 */
import assert from 'node:assert/strict';

const padded=n=>(n+3)&~3;
const dims={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
const bytes={5123:2,5125:4,5126:4};
function parse(buffer){
  assert.equal(buffer.toString('ascii',0,4),'glTF');
  assert.equal(buffer.readUInt32LE(4),2);
  const end=20+buffer.readUInt32LE(12);
  const doc=JSON.parse(buffer.toString('utf8',20,end));
  const base=end+8;
  function array(id){
    const a=doc.accessors[id],b=doc.bufferViews[a.bufferView];
    const offset=base+(b.byteOffset||0)+(a.byteOffset||0);
    const size=bytes[a.componentType],dim=dims[a.type];
    assert.ok(!a.sparse&&size&&dim&&(!b.byteStride||b.byteStride===size*dim));
    // Integer views also compare floating-point components bit for bit.
    const Type=size===4?Uint32Array:Uint16Array;
    return new Type(buffer.buffer,buffer.byteOffset+offset,a.count*dim);
  }
  return {doc,array};
}

export function packVehicle(source){
  const original=parse(source);
  const {doc}=original;
  if(doc.meshes.length!==62 || !doc.nodes.filter(n=>n.mesh!=null).every(n=>n.extras?.sourceMaterial!=null)){
    console.warn('Custom model: using the source GLB without Highland-specific packing.');
    return source;
  }
  const out=structuredClone(doc);
  const blocks=[];
  let total=0,before=0,after=0,triangles=0;
  out.bufferViews=[];
  out.accessors=[];
  // Keep names and material slots so that the adaptation is easy to inspect.
  out.materials=out.materials.map(({name})=>({name}));
  for(const key of ['textures','samplers','images','extensionsUsed'])delete out[key];
  function store(data,type,componentType,box={}){
    const count=data.length/dims[type];
    const block=Buffer.alloc(padded(data.byteLength));
    block.set(new Uint8Array(data.buffer,data.byteOffset,data.byteLength));
    const bufferView=out.bufferViews.push({buffer:0,byteOffset:total,byteLength:data.byteLength})-1;
    blocks.push(block);
    total+=block.length;
    return out.accessors.push({bufferView,count,type,componentType,...box})-1;
  }
  for(const mesh of out.meshes){
    assert.equal(mesh.primitives.length,1);
    const part=mesh.primitives[0];
    const indices=original.array(part.indices);
    const count=doc.accessors[part.attributes.POSITION].count;
    const remap=new Int32Array(count).fill(-1);
    const used=[];
    for(const id of indices){
      assert.ok(id<count);
      if(remap[id]===-1){remap[id]=used.length;used.push(id);}
    }
    const Type=used.length<65536?Uint16Array:Uint32Array;
    part.indices=store(Type.from(indices,id=>remap[id]),'SCALAR',Type===Uint16Array?5123:5125);
    before+=count;
    after+=used.length;
    triangles+=indices.length/3;
    for(const [name,id] of Object.entries(part.attributes)){
      const {type,componentType}=doc.accessors[id];
      assert.equal(componentType,5126);
      const sourceArray=original.array(id),dim=dims[type];
      const dest=new Uint32Array(used.length*dim);
      for(let i=0;i<used.length;i++){
        const offset=used[i]*dim;
        for(let k=0;k<dim;k++)dest[i*dim+k]=sourceArray[offset+k];
      }
      const bounds={};
      if(name==='POSITION'){
        const coords=new Float32Array(dest.buffer);
        bounds.min=[Infinity,Infinity,Infinity];bounds.max=[-Infinity,-Infinity,-Infinity];
        for(let i=0;i<coords.length;i++){
          const a=i%3;
          bounds.min[a]=Math.min(bounds.min[a],coords[i]);
          bounds.max[a]=Math.max(bounds.max[a],coords[i]);
        }
      }
      part.attributes[name]=store(dest,type,componentType,bounds);
    }
  }
  out.buffers=[{byteLength:total}];
  out.asset.extras.displayPack={originalVertices:before,vertices:after,triangles};
  const json=Buffer.from(JSON.stringify(out));
  const prefix=Buffer.alloc(28+padded(json.length),32);
  prefix.write('glTF');prefix.writeUInt32LE(2,4);
  prefix.writeUInt32LE(prefix.length+total,8);
  prefix.writeUInt32LE(padded(json.length),12);prefix.write('JSON',16);
  prefix.set(json,20);
  prefix.writeUInt32LE(total,prefix.length-8);prefix.write('BIN\0',prefix.length-4);
  const packed=Buffer.concat([prefix,...blocks]);

  // Re-read both binaries as a consumer would and compare the complete
  // indexed triangle stream, including normals, tangents and UV attributes.
  const check=parse(packed);
  assert.deepEqual(check.doc.nodes,doc.nodes);
  for(const [i,mesh] of doc.meshes.entries()){
    const start=mesh.primitives[0],end=check.doc.meshes[i].primitives[0];
    const a=original.array(start.indices),b=check.array(end.indices);
    assert.equal(a.length,b.length);
    for(const [name,id] of Object.entries(start.attributes)){
      const from=original.array(id),to=check.array(end.attributes[name]),dim=dims[doc.accessors[id].type];
      for(let v=0;v<a.length;v++)for(let k=0;k<dim;k++){
        if(from[a[v]*dim+k]!==to[b[v]*dim+k])throw Error('Vertex mismatch: '+mesh.name+'/'+name);
      }
    }
  }
  console.log('已逐项比对 '+doc.meshes.length+' 个网格和 '+triangles+' 个三角面，部件顶点 '+before+' → '+after+'。');
  return packed;
}
