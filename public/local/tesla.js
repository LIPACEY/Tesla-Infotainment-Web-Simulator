/* Generated from src/ by tools/build-local.mjs. Three.js is licensed under the MIT License. */
(()=>{var Yg=Object.defineProperty;var ji=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Zg=(n,e)=>{for(var t in e)Yg(n,t,{get:e[t],enumerable:!0})};function af(n,e,t){let i=()=>n.clientWidth/n.getBoundingClientRect().width,s={...fi},r={...s};function a(m=!1){let p={yaw:+s.yaw.toFixed(3),pitch:+s.pitch.toFixed(3),zoom:+s.zoom.toFixed(3)};!m&&p.yaw===r.yaw&&p.pitch===r.pitch&&p.zoom===r.zoom||(Object.assign(r,p),t?.(p))}let o=new Map,c=null,l=null;function h(m){if(m.pointerType==="mouse"&&m.button!==0||e.classList.contains("is-fallback"))return;let p=e.closest("#screen"),M=p.getBoundingClientRect();if(!((m.clientX-M.left)*p.offsetWidth/M.width<=16)){if(n.setPointerCapture?.(m.pointerId),o.set(m.pointerId,{x:m.clientX,y:m.clientY}),o.size===1)c={id:m.pointerId,x:m.clientX,y:m.clientY,factor:i()},l=null;else if(o.size===2){let[y,x]=[...o.values()];l={dist:Math.max(1,Math.hypot(y.x-x.x,y.y-x.y)),zoom:s.zoom},c=null}e.classList.add("is-dragging"),m.preventDefault()}}function u(m){if(o.has(m.pointerId)){if(o.set(m.pointerId,{x:m.clientX,y:m.clientY}),l&&o.size===2){let[p,M]=[...o.values()],y=Math.max(1,Math.hypot(p.x-M.x,p.y-M.y));s.zoom=vo(l.zoom*(y/l.dist),ti.zoomMin,ti.zoomMax),a(),m.preventDefault();return}if(c&&c.id===m.pointerId){let p=c.factor,M=(m.clientX-c.x)*p,y=(m.clientY-c.y)*p;c.x=m.clientX,c.y=m.clientY,s.yaw-=M*.0062,s.pitch=vo(s.pitch+y*.0042,ti.pitchMin,ti.pitchMax),a(),m.preventDefault()}}}function d(m){if(o.has(m.pointerId)){o.delete(m.pointerId);try{n.releasePointerCapture?.(m.pointerId)}catch{}if(o.size===1){let[[p,M]]=[...o.entries()];c={id:p,x:M.x,y:M.y,factor:i()},l=null}else o.size===0&&(c=null,l=null,e.classList.remove("is-dragging"))}}function f(m){if(e.classList.contains("is-fallback"))return;m.preventDefault();let p=vo(m.deltaY,-160,160);s.zoom=vo(s.zoom*Math.exp(-p*.0014),ti.zoomMin,ti.zoomMax),a()}function g(){e.classList.contains("is-fallback")||v()}n.addEventListener("pointerdown",h),n.addEventListener("pointermove",u),n.addEventListener("pointerup",d),n.addEventListener("pointercancel",d),n.addEventListener("lostpointercapture",d),n.addEventListener("wheel",f,{passive:!1}),n.addEventListener("dblclick",g);function v(){s={...fi},a(!0)}return{resetView:v}}var fi,ti,vo,_l=ji(()=>{fi=Object.freeze({yaw:2.337,pitch:.404,zoom:1}),ti={pitchMin:.08,pitchMax:1.12,zoomMin:.82,zoomMax:1.72},vo=(n,e,t)=>Math.min(t,Math.max(e,n))});function Ji({skin:n,paint:e},t=!1){let i="./public/models/highland/",s=t?"wide":"parked";return e!=="silver"?i+"variants/"+n+"-"+e+"/"+s+".webp":i+(n==="standard"?s:n+(t?"-wide":""))+".webp"}var ks,Cn,hr=ji(()=>{ks={model:"./public/models/highland/highland.glb",modelCredits:"./public/models/highland/CREDITS.md",packedModel:"./public/local/highland.bin",localModel:"./public/local/highland.js",mapCredits:"./public/assets/map/SOURCES.md",cameras:{rear:"./public/assets/cameras/rear.webp",front:"./public/assets/cameras/front.webp",left:"./public/assets/cameras/left.webp",right:"./public/assets/cameras/right.webp"},covers:["./public/assets/covers/cover-neon-highway.svg","./public/assets/covers/cover-elevated-breeze.svg","./public/assets/covers/cover-starlight.svg","./public/assets/covers/cover-letters-south.svg","./public/assets/covers/cover-quiet-cabin.svg"]};Cn=[{id:"silver",name:"经典银",hex:"#aaaeb3",metalness:.72,roughness:.32,clearcoatRoughness:.12},{id:"pearl",name:"珍珠白",hex:"#e9edf2",metalness:.38,roughness:.25,clearcoatRoughness:.1},{id:"stealth",name:"星空灰",hex:"#555c65",metalness:.68,roughness:.3,clearcoatRoughness:.12},{id:"blue",name:"深海蓝",hex:"#1e4e7e",metalness:.68,roughness:.28,clearcoatRoughness:.1},{id:"red",name:"烈焰红",hex:"#b61921",metalness:.5,roughness:.26,clearcoatRoughness:.1}]});function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function an(n,e,t){return Math.max(e,Math.min(t,n))}function id(n,e){return(n%e+e)%e}function $1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function X1(n,e,t){return n!==e?(t-n)/(e-n):0}function Oa(n,e,t){return(1-t)*n+t*e}function q1(n,e,t,i){return Oa(n,e,1-Math.exp(-t*i))}function Y1(n,e=1){return e-Math.abs(id(n,e*2)-e)}function Z1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function K1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function j1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function J1(n,e){return n+Math.random()*(e-n)}function Q1(n){return n*(.5-Math.random())}function ev(n){n!==void 0&&(up=n);let e=up+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tv(n){return n*Nr}function nv(n){return n*Gr}function iv(n){return(n&n-1)===0&&n!==0}function sv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function av(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Fm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ov(){let n=Ga("canvas");return n.style.display="block",n}function Da(n){n in dp||(dp[n]=!0,console.warn(n))}function cv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function lv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Xl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bs.fromArray(n,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function bv(n,e,t,i,s,r,a,o){let c;if(e.side===In?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===xi,o),c===null)return null;Go.copy(o),Go.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:n}}function Wo(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Bo),n.getVertexPosition(c,zo),n.getVertexPosition(l,Ho);let h=bv(n,e,t,i,Bo,zo,Ho,Rp);if(h){let u=new U;us.getBarycoord(Rp,Bo,zo,Ho,u),s&&(h.uv=us.getInterpolatedAttribute(s,o,c,l,u,new Le)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,c,l,u,new Le)),a&&(h.normal=us.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};us.getNormal(Bo,zo,Ho,d.normal),h.face=d,h.barycoord=u}return h}function $r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=$r(n[t]);for(let s in i)e[s]=i[s]}return e}function wv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}function Hm(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rv(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function h_(n,e,t,i,s,r,a){let o=new qe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,x=g(M);x===null?p(o,c):x&&x.isColor&&(p(x,1),y=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===Zc)?(h===void 0&&(h=new dt(new Wa(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:$r(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(y.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Vs)),h.material.toneMapped=pt.getTransfer(x.colorSpace)!==Tt,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new dt(new Xr(2,2),new Zn({name:"BackgroundMaterial",uniforms:$r(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(Xo,zm(n)),i.buffers.color.setClear(Xo.r,Xo.g,Xo.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m}}function u_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,I,W,O,G){let Z=!1,D=u(O,W,I);r!==D&&(r=D,l(r.object)),Z=f(S,O,W,G),Z&&g(S,O,W,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(S,I,W,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,I,W){let O=W.wireframe===!0,G=i[S.id];G===void 0&&(G={},i[S.id]=G);let Z=G[I.id];Z===void 0&&(Z={},G[I.id]=Z);let D=Z[O];return D===void 0&&(D=d(c()),Z[O]=D),D}function d(S){let I=[],W=[],O=[];for(let G=0;G<t;G++)I[G]=0,W[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:O,object:S,attributes:{},index:null}}function f(S,I,W,O){let G=r.attributes,Z=I.attributes,D=0,J=W.getAttributes();for(let B in J)if(J[B].location>=0){let pe=G[B],Se=Z[B];if(Se===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),pe===void 0||pe.attribute!==Se||Se&&pe.data!==Se.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function g(S,I,W,O){let G={},Z=I.attributes,D=0,J=W.getAttributes();for(let B in J)if(J[B].location>=0){let pe=Z[B];pe===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let Se={};Se.attribute=pe,pe&&pe.data&&(Se.data=pe.data),G[B]=Se,D++}r.attributes=G,r.attributesNum=D,r.index=O}function v(){let S=r.newAttributes;for(let I=0,W=S.length;I<W;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let W=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;W[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),G[S]!==I&&(n.vertexAttribDivisor(S,I),G[S]=I)}function M(){let S=r.newAttributes,I=r.enabledAttributes;for(let W=0,O=I.length;W<O;W++)I[W]!==S[W]&&(n.disableVertexAttribArray(W),I[W]=0)}function y(S,I,W,O,G,Z,D){D===!0?n.vertexAttribIPointer(S,I,W,G,Z):n.vertexAttribPointer(S,I,W,O,G,Z)}function x(S,I,W,O){v();let G=O.attributes,Z=W.getAttributes(),D=I.defaultAttributeValues;for(let J in Z){let B=Z[J];if(B.location>=0){let se=G[J];if(se===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),se!==void 0){let pe=se.normalized,Se=se.itemSize,Xe=e.get(se);if(Xe===void 0)continue;let et=Xe.buffer,ie=Xe.type,de=Xe.bytesPerElement,Be=ie===n.INT||ie===n.UNSIGNED_INT||se.gpuType===Zu;if(se.isInterleavedBufferAttribute){let Q=se.data,me=Q.stride,ge=se.offset;if(Q.isInstancedInterleavedBuffer){for(let ve=0;ve<B.locationSize;ve++)p(B.location+ve,Q.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<B.locationSize;ve++)m(B.location+ve);n.bindBuffer(n.ARRAY_BUFFER,et);for(let ve=0;ve<B.locationSize;ve++)y(B.location+ve,Se/B.locationSize,ie,pe,me*de,(ge+Se/B.locationSize*ve)*de,Be)}else{if(se.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q,se.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Q=0;Q<B.locationSize;Q++)y(B.location+Q,Se/B.locationSize,ie,pe,Se*de,Se/B.locationSize*Q*de,Be)}}else if(D!==void 0){let pe=D[J];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(B.location,pe);break;case 3:n.vertexAttrib3fv(B.location,pe);break;case 4:n.vertexAttrib4fv(B.location,pe);break;default:n.vertexAttrib1fv(B.location,pe)}}}}M()}function P(){C();for(let S in i){let I=i[S];for(let W in I){let O=I[W];for(let G in O)h(O[G].object),delete O[G];delete I[W]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let W in I){let O=I[W];for(let G in O)h(O[G].object),delete O[G];delete I[W]}delete i[S.id]}function E(S){for(let I in i){let W=i[I];if(W[S.id]===void 0)continue;let O=W[S.id];for(let G in O)h(O[G].object),delete O[G];delete W[S.id]}}function C(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function d_(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function f_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Xn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==oi&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function p_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ui,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,y=M*4,x=p.clippingState||null;c.value=x,x=h(g,d,y,f);for(let P=0;P!==y;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function m_(n){let e=new WeakMap;function t(a,o){return o===Nh?a.mapping=Or:o===Dh&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Nh||o===Dh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new du(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function g_(n){let e=[],t=[],i=[],s=n,r=n-Rr+1+Ip.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Rr?c=Ip[a-n+Rr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,C=A>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(b,v*g*A),y.set(d,m*g*A);let S=[A,A,A,A,A,A];x.set(S,p*g*A)}let P=new Dt;P.setAttribute("position",new Ft(M,v)),P.setAttribute("uv",new Ft(y,m)),P.setAttribute("faceIndex",new Ft(x,p)),e.push(P),s>Rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kp(n,e,t){let i=new Hi(n,e,t);return i.texture.mapping=Zc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function v_(n,e,t){let i=new Float32Array(Xs),s=new U(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Up(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Op(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function sd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Nh||c===Dh,h=c===Or||c===Fr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Mc(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Mc(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function y_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Da("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function __(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let y=0,x=M.length;y<x;y+=3){let P=M[y+0],A=M[y+1],E=M[y+2];d.push(P,A,A,E,E,P)}}else if(g!==void 0){let M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let P=y+0,A=y+1,E=y+2;d.push(P,A,A,E,E,P)}}else return;let m=new(Fm(d)?xc:vc)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function M_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w_(n,e,t){let i=new WeakMap,s=new xt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*P*4*u),E=new mc(A,x,P,u);E.type=oi,E.needsUpdate=!0;let C=y*4;for(let S=0;S<u;S++){let I=m[S],W=p[S],O=M[S],G=x*P*4*S;for(let Z=0;Z<I.count;Z++){let D=Z*C;f===!0&&(s.fromBufferAttribute(I,Z),A[G+D+0]=s.x,A[G+D+1]=s.y,A[G+D+2]=s.z,A[G+D+3]=0),g===!0&&(s.fromBufferAttribute(W,Z),A[G+D+4]=s.x,A[G+D+5]=s.y,A[G+D+6]=s.z,A[G+D+7]=0),v===!0&&(s.fromBufferAttribute(O,Z),A[G+D+8]=s.x,A[G+D+9]=s.y,A[G+D+10]=s.z,A[G+D+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Le(x,P)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function S_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bp[s];if(r===void 0&&(r=new Float32Array(s),Bp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=zp[e];t===void 0&&(t=new Int32Array(e),zp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;Gp.set(i),n.uniformMatrix2fv(this.addr,!1,Gp),Jt(t,i)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;Vp.set(i),n.uniformMatrix3fv(this.addr,!1,Vp),Jt(t,i)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),Jt(t,i)}}function I_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function U_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fp.compareFunction=Um,r=Fp):r=Vm,t.setTexture2D(e||r,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wm,s)}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$m,s)}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gm,s)}function W_(n){switch(n){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return C_;case 35674:return R_;case 35675:return L_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return N_;case 35668:case 35672:return D_;case 35669:case 35673:return k_;case 5125:return U_;case 36294:return O_;case 36295:return F_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}function $_(n,e){n.uniform1fv(this.addr,e)}function X_(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function q_(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Y_(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Z_(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K_(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j_(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J_(n,e){n.uniform1iv(this.addr,e)}function Q_(n,e){n.uniform2iv(this.addr,e)}function eM(n,e){n.uniform3iv(this.addr,e)}function tM(n,e){n.uniform4iv(this.addr,e)}function nM(n,e){n.uniform1uiv(this.addr,e)}function iM(n,e){n.uniform2uiv(this.addr,e)}function sM(n,e){n.uniform3uiv(this.addr,e)}function rM(n,e){n.uniform4uiv(this.addr,e)}function aM(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vm,r[a])}function oM(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wm,r[a])}function cM(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$m,r[a])}function lM(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gm,r[a])}function hM(n){switch(n){case 5126:return $_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return K_;case 35676:return j_;case 5124:case 35670:return J_;case 35667:case 35671:return Q_;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return lM}}function Wp(n,e){n.seq.push(e),n.map[e.id]=e}function uM(n,e,t){let i=n.name,s=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wp(t,l===void 0?new fu(o,n,e):new pu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new mu(o),Wp(t,u)),t=u}}}function $p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function pM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function mM(n){pt._getMatrix(Xp,pt.workingColorSpace,n);let e=`mat3( ${Xp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case jc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+pM(n.getShaderSource(e),a)}else return s}function gM(n,e){let t=mM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vM(n,e){let t;switch(e){case E1:t="Linear";break;case C1:t="Reinhard";break;case R1:t="Cineon";break;case qu:t="ACESFilmic";break;case P1:t="AgX";break;case I1:t="Neutral";break;case L1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function xM(){pt.getLuminanceCoefficients(Yo);let n=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function _M(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function MM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ka(n){return n!==""}function Yp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gu(n){return n.replace(bM,SM)}function SM(n,e){let t=lt[e];if(t===void 0){let i=wM.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gu(t)}function Kp(n){return n.replace(TM,AM)}function AM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function EM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function CM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Fr:e="ENVMAP_TYPE_CUBE";break;case Zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function RM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function LM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:e="ENVMAP_BLENDING_MULTIPLY";break;case T1:e="ENVMAP_BLENDING_MIX";break;case A1:e="ENVMAP_BLENDING_ADD";break}return e}function PM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function IM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=EM(t),l=CM(t),h=RM(t),u=LM(t),d=PM(t),f=yM(t),g=_M(r),v=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ka).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(m=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?lt.tonemapping_pars_fragment:"",t.toneMapping!==ps?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,gM("linearToOutputTexel",t.outputColorSpace),xM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),a=gu(a),a=Yp(a,t),a=Zp(a,t),o=gu(o),o=Yp(o,t),o=Zp(o,t),a=Kp(a),o=Kp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+a,x=M+p+o,P=$p(s,s.VERTEX_SHADER,y),A=$p(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(I){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(A).trim(),Z=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,A);else{let J=qp(s,P,"vertex"),B=qp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+J+`
`+B)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||G==="")&&(D=!1);D&&(I.diagnostics={runnable:Z,programLog:W,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(A),C=new kr(s,v),b=MM(s,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,dM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}function DM(n,e,t,i,s,r,a){let o=new gc,c=new vu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,W,O){let G=W.fog,Z=O.geometry,D=b.isMeshStandardMaterial?W.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||D),B=J&&J.mapping===Zc?J.image.height:null,se=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Se=pe!==void 0?pe.length:0,Xe=0;Z.morphAttributes.position!==void 0&&(Xe=1),Z.morphAttributes.normal!==void 0&&(Xe=2),Z.morphAttributes.color!==void 0&&(Xe=3);let et,ie,de,Be;if(se){let Fe=gi[se];et=Fe.vertexShader,ie=Fe.fragmentShader}else et=b.vertexShader,ie=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),Be=c.getFragmentShaderID(b);let Q=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),ge=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,Ee=!!b.map,$=!!b.matcap,ae=!!J,N=!!b.aoMap,Me=!!b.lightMap,ne=!!b.bumpMap,be=!!b.normalMap,fe=!!b.displacementMap,Ve=!!b.emissiveMap,le=!!b.metalnessMap,L=!!b.roughnessMap,T=b.anisotropy>0,V=b.clearcoat>0,ee=b.dispersion>0,ce=b.iridescence>0,te=b.sheen>0,ze=b.transmission>0,Te=T&&!!b.anisotropyMap,Re=V&&!!b.clearcoatMap,tt=V&&!!b.clearcoatNormalMap,ue=V&&!!b.clearcoatRoughnessMap,He=ce&&!!b.iridescenceMap,Ye=ce&&!!b.iridescenceThicknessMap,Ze=te&&!!b.sheenColorMap,Y=te&&!!b.sheenRoughnessMap,he=!!b.specularMap,xe=!!b.specularColorMap,Ce=!!b.specularIntensityMap,k=ze&&!!b.transmissionMap,re=ze&&!!b.thicknessMap,X=!!b.gradientMap,z=!!b.alphaMap,q=b.alphaTest>0,oe=!!b.alphaHash,we=!!b.extensions,Je=ps;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Je=n.toneMapping);let gt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:ie,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:ge,instancingColor:ge&&O.instanceColor!==null,instancingMorph:ge&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:yn,alphaToCoverage:!!b.alphaToCoverage,map:Ee,matcap:$,envMap:ae,envMapMode:ae&&J.mapping,envMapCubeUVHeight:B,aoMap:N,lightMap:Me,bumpMap:ne,normalMap:be,displacementMap:d&&fe,emissiveMap:Ve,normalMapObjectSpace:be&&b.normalMapType===O1,normalMapTangentSpace:be&&b.normalMapType===nd,metalnessMap:le,roughnessMap:L,anisotropy:T,anisotropyMap:Te,clearcoat:V,clearcoatMap:Re,clearcoatNormalMap:tt,clearcoatRoughnessMap:ue,dispersion:ee,iridescence:ce,iridescenceMap:He,iridescenceThicknessMap:Ye,sheen:te,sheenColorMap:Ze,sheenRoughnessMap:Y,specularMap:he,specularColorMap:xe,specularIntensityMap:Ce,transmission:ze,transmissionMap:k,thicknessMap:re,gradientMap:X,opaque:b.transparent===!1&&b.blending===Pr&&b.alphaToCoverage===!1,alphaMap:z,alphaTest:q,alphaHash:oe,combine:b.combine,mapUv:Ee&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:Me&&v(b.lightMap.channel),bumpMapUv:ne&&v(b.bumpMap.channel),normalMapUv:be&&v(b.normalMap.channel),displacementMapUv:fe&&v(b.displacementMap.channel),emissiveMapUv:Ve&&v(b.emissiveMap.channel),metalnessMapUv:le&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:Te&&v(b.anisotropyMap.channel),clearcoatMapUv:Re&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:tt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&v(b.sheenRoughnessMap.channel),specularMapUv:he&&v(b.specularMap.channel),specularColorMapUv:xe&&v(b.specularColorMap.channel),specularIntensityMapUv:Ce&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:re&&v(b.thicknessMap.channel),alphaMapUv:z&&v(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(be||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Ee||z),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:me,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Ee&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===Tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kt,flipSided:b.side===In,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:we&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let S=g[b.type],I;if(S){let W=gi[S];I=Sv.clone(W.uniforms)}else I=b.uniforms;return I}function P(b,S){let I;for(let W=0,O=h.length;W<O;W++){let G=h[W];if(G.cacheKey===S){I=G,++I.usedTimes;break}}return I===void 0&&(I=new IM(n,S,b,r),h.push(I)),I}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function kM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function UM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||UM),i.length>1&&i.sort(d||Jp),s.length>1&&s.sort(d||Jp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function OM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Qp,n.set(i,[a])):s>=r.length?(a=new Qp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function FM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function BM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function HM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VM(n){let e=new FM,t=BM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new st,a=new st;function o(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,y=0,x=0,P=0,A=0,E=0;l.sort(HM);for(let b=0,S=l.length;b<S;b++){let I=l[b],W=I.color,O=I.intensity,G=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*O,u+=W.g*O,d+=W.b*O;else if(I.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(I.sh.coefficients[D],O);E++}else if(I.isDirectionalLight){let D=e.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,B=t.get(I);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=I.shadow.matrix,M++}i.directional[f]=D,f++}else if(I.isSpotLight){let D=e.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(W).multiplyScalar(O),D.distance=G,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,i.spot[v]=D;let J=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,J.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=Z,x++}v++}else if(I.isRectAreaLight){let D=e.get(I);D.color.copy(W).multiplyScalar(O),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=D,m++}else if(I.isPointLight){let D=e.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let J=I.shadow,B=t.get(I);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,B.shadowCameraNear=J.camera.near,B.shadowCameraFar=J.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=D,g++}else if(I.isHemisphereLight){let D=e.get(I);D.skyColor.copy(I.color).multiplyScalar(O),D.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[p]=D,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=E,i.version=zM++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function em(n){let e=new VM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function GM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new em(n),e.set(s,[o])):r>=a.length?(o=new em(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function XM(n,e,t){let i=new $a,s=new Le,r=new Le,a=new xt,o=new yu({depthPacking:U1}),c=new _u,l={},h=t.maxTextureSize,u={[xi]:In,[In]:xi,[Kt]:Kt},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:WM,fragmentShader:$M}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sm;let p=this.type;this.render=function(A,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),W=n.state;W.setBlending(fs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=p!==ki&&this.type===ki,G=p===ki&&this.type!==ki;for(let Z=0,D=A.length;Z<D;Z++){let J=A[Z],B=J.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let se=B.getFrameExtents();if(s.multiply(se),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,B.mapSize.y=r.y)),B.map===null||O===!0||G===!0){let Se=this.type!==ki?{minFilter:xn,magFilter:xn}:{};B.map!==null&&B.map.dispose(),B.map=new Hi(s.x,s.y,Se),B.map.texture.name=J.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let pe=B.getViewportCount();for(let Se=0;Se<pe;Se++){let Xe=B.getViewport(Se);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),W.viewport(a),B.updateMatrices(J,Se),i=B.getFrustum(),x(E,C,B.camera,J,this.type)}B.isPointLightShadow!==!0&&this.type===ki&&M(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,I)};function M(A,E){let C=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(E,null,C,f,v,null)}function y(A,E,C,b){let S=null,I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)S=I;else if(S=C.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let W=S.uuid,O=E.uuid,G=l[W];G===void 0&&(G={},l[W]=G);let Z=G[O];Z===void 0&&(Z=S.clone(),G[O]=Z,E.addEventListener("dispose",P)),S=Z}if(S.visible=E.visible,S.wireframe=E.wireframe,b===ki?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=n.properties.get(S);W.light=C}return S}function x(A,E,C,b,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ki)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let O=e.update(A),G=A.material;if(Array.isArray(G)){let Z=O.groups;for(let D=0,J=Z.length;D<J;D++){let B=Z[D],se=G[B.materialIndex];if(se&&se.visible){let pe=y(A,se,b,S);A.onBeforeShadow(n,A,E,C,O,pe,B),n.renderBufferDirect(C,null,O,pe,A,B),A.onAfterShadow(n,A,E,C,O,pe,B)}}}else if(G.visible){let Z=y(A,G,b,S);A.onBeforeShadow(n,A,E,C,O,Z,null),n.renderBufferDirect(C,null,O,Z,A,null),A.onAfterShadow(n,A,E,C,O,Z,null)}}let W=A.children;for(let O=0,G=W.length;O<G;O++)x(W[O],E,C,b,S)}function P(A){A.target.removeEventListener("dispose",P);for(let C in l){let b=l[C],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function YM(n,e){function t(){let k=!1,re=new xt,X=null,z=new xt(0,0,0,0);return{setMask:function(q){X!==q&&!k&&(n.colorMask(q,q,q,q),X=q)},setLocked:function(q){k=q},setClear:function(q,oe,we,Je,gt){gt===!0&&(q*=Je,oe*=Je,we*=Je),re.set(q,oe,we,Je),z.equals(re)===!1&&(n.clearColor(q,oe,we,Je),z.copy(re))},reset:function(){k=!1,X=null,z.set(-1,0,0,0)}}}function i(){let k=!1,re=!1,X=null,z=null,q=null;return{setReversed:function(oe){if(re!==oe){let we=e.get("EXT_clip_control");re?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);let Je=q;q=null,this.setClear(Je)}re=oe},getReversed:function(){return re},setTest:function(oe){oe?Q(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(oe){X!==oe&&!k&&(n.depthMask(oe),X=oe)},setFunc:function(oe){if(re&&(oe=qM[oe]),z!==oe){switch(oe){case Ah:n.depthFunc(n.NEVER);break;case Eh:n.depthFunc(n.ALWAYS);break;case Ch:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Lh:n.depthFunc(n.GEQUAL);break;case Ph:n.depthFunc(n.GREATER);break;case Ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}z=oe}},setLocked:function(oe){k=oe},setClear:function(oe){q!==oe&&(re&&(oe=1-oe),n.clearDepth(oe),q=oe)},reset:function(){k=!1,X=null,z=null,q=null,re=!1}}}function s(){let k=!1,re=null,X=null,z=null,q=null,oe=null,we=null,Je=null,gt=null;return{setTest:function(Fe){k||(Fe?Q(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Fe){re!==Fe&&!k&&(n.stencilMask(Fe),re=Fe)},setFunc:function(Fe,Ct,Mt){(X!==Fe||z!==Ct||q!==Mt)&&(n.stencilFunc(Fe,Ct,Mt),X=Fe,z=Ct,q=Mt)},setOp:function(Fe,Ct,Mt){(oe!==Fe||we!==Ct||Je!==Mt)&&(n.stencilOp(Fe,Ct,Mt),oe=Fe,we=Ct,Je=Mt)},setLocked:function(Fe){k=Fe},setClear:function(Fe){gt!==Fe&&(n.clearStencil(Fe),gt=Fe)},reset:function(){k=!1,re=null,X=null,z=null,q=null,oe=null,we=null,Je=null,gt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,P=null,A=null,E=new qe(0,0,0),C=0,b=!1,S=null,I=null,W=null,O=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,J=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=J>=1):B.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=J>=2);let se=null,pe={},Se=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),et=new xt().fromArray(Se),ie=new xt().fromArray(Xe);function de(k,re,X,z){let q=new Uint8Array(4),oe=n.createTexture();n.bindTexture(k,oe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<X;we++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,z,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(re+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return oe}let Be={};Be[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Ur),ne(!1),be(tp),Q(n.CULL_FACE),N(fs);function Q(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function me(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ge(k,re){return u[k]!==re?(n.bindFramebuffer(k,re),u[k]=re,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=re),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=re),!0):!1}function ve(k,re){let X=f,z=!1;if(k){X=d.get(re),X===void 0&&(X=[],d.set(re,X));let q=k.textures;if(X.length!==q.length||X[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,we=q.length;oe<we;oe++)X[oe]=n.COLOR_ATTACHMENT0+oe;X.length=q.length,z=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,z=!0);z&&n.drawBuffers(X)}function Ee(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let $={[$s]:n.FUNC_ADD,[c1]:n.FUNC_SUBTRACT,[l1]:n.FUNC_REVERSE_SUBTRACT};$[h1]=n.MIN,$[u1]=n.MAX;let ae={[d1]:n.ZERO,[f1]:n.ONE,[p1]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[_1]:n.SRC_ALPHA_SATURATE,[x1]:n.DST_COLOR,[g1]:n.DST_ALPHA,[m1]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[y1]:n.ONE_MINUS_DST_COLOR,[v1]:n.ONE_MINUS_DST_ALPHA,[M1]:n.CONSTANT_COLOR,[b1]:n.ONE_MINUS_CONSTANT_COLOR,[w1]:n.CONSTANT_ALPHA,[S1]:n.ONE_MINUS_CONSTANT_ALPHA};function N(k,re,X,z,q,oe,we,Je,gt,Fe){if(k===fs){v===!0&&(me(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),k!==o1){if(k!==m||Fe!==b){if((p!==$s||x!==$s)&&(n.blendEquation(n.FUNC_ADD),p=$s,x=$s),Fe)switch(k){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case np:n.blendFunc(n.ONE,n.ONE);break;case ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case np:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,y=null,P=null,A=null,E.set(0,0,0),C=0,m=k,b=Fe}return}q=q||re,oe=oe||X,we=we||z,(re!==p||q!==x)&&(n.blendEquationSeparate($[re],$[q]),p=re,x=q),(X!==M||z!==y||oe!==P||we!==A)&&(n.blendFuncSeparate(ae[X],ae[z],ae[oe],ae[we]),M=X,y=z,P=oe,A=we),(Je.equals(E)===!1||gt!==C)&&(n.blendColor(Je.r,Je.g,Je.b,gt),E.copy(Je),C=gt),m=k,b=!1}function Me(k,re){k.side===Kt?me(n.CULL_FACE):Q(n.CULL_FACE);let X=k.side===In;re&&(X=!X),ne(X),k.blending===Pr&&k.transparent===!1?N(fs):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let z=k.stencilWrite;o.setTest(z),z&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function be(k){k!==r1?(Q(n.CULL_FACE),k!==I&&(k===tp?n.cullFace(n.BACK):k===a1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),I=k}function fe(k){k!==W&&(D&&n.lineWidth(k),W=k)}function Ve(k,re,X){k?(Q(n.POLYGON_OFFSET_FILL),(O!==re||G!==X)&&(n.polygonOffset(re,X),O=re,G=X)):me(n.POLYGON_OFFSET_FILL)}function le(k){k?Q(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+Z-1),se!==k&&(n.activeTexture(k),se=k)}function T(k,re,X){X===void 0&&(se===null?X=n.TEXTURE0+Z-1:X=se);let z=pe[X];z===void 0&&(z={type:void 0,texture:void 0},pe[X]=z),(z.type!==k||z.texture!==re)&&(se!==X&&(n.activeTexture(X),se=X),n.bindTexture(k,re||Be[k]),z.type=k,z.texture=re)}function V(){let k=pe[se];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ye(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(k){et.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),et.copy(k))}function Y(k){ie.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function he(k,re){let X=l.get(re);X===void 0&&(X=new WeakMap,l.set(re,X));let z=X.get(k);z===void 0&&(z=n.getUniformBlockIndex(re,k.name),X.set(k,z))}function xe(k,re){let z=l.get(re).get(k);c.get(re)!==z&&(n.uniformBlockBinding(re,z,k.__bindingPointIndex),c.set(re,z))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,pe={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,P=null,A=null,E=new qe(0,0,0),C=0,b=!1,S=null,I=null,W=null,O=null,G=null,et.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:me,bindFramebuffer:ge,drawBuffers:ve,useProgram:Ee,setBlending:N,setMaterial:Me,setFlipSided:ne,setCullFace:be,setLineWidth:fe,setPolygonOffset:Ve,setScissorTest:le,activeTexture:L,bindTexture:T,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:ce,texImage2D:He,texImage3D:Ye,updateUBOMapping:he,uniformBlockBinding:xe,texStorage2D:tt,texStorage3D:ue,texSubImage2D:te,texSubImage3D:ze,compressedTexSubImage2D:Te,compressedTexSubImage3D:Re,scissor:Ze,viewport:Y,reset:Ce}}function tm(n,e,t,i){let s=ZM(i);switch(t){case Rm:return n*e;case Pm:return n*e;case Im:return n*e*2;case Ju:return n*e/s.components*s.byteLength;case Qu:return n*e/s.components*s.byteLength;case Nm:return n*e*2/s.components*s.byteLength;case ed:return n*e*2/s.components*s.byteLength;case Lm:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case td:return n*e*4/s.components*s.byteLength;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uh:case Fh:return Math.max(n,16)*Math.max(e,8)/4;case kh:case Oh:return Math.max(n,8)*Math.max(e,8)/2;case Bh:case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dc:case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dm:case su:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ru:case au:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ZM(n){switch(n){case zi:case Am:return{byteLength:1,components:1};case Va:case Em:case io:return{byteLength:2,components:1};case Ku:case ju:return{byteLength:2,components:4};case Ys:case Zu:case oi:return{byteLength:4,components:1};case Cm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function KM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):Ga("canvas")}function v(L,T,V){let ee=1,ce=le(L);if((ce.width>V||ce.height>V)&&(ee=V/Math.max(ce.width,ce.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let te=Math.floor(ee*ce.width),ze=Math.floor(ee*ce.height);u===void 0&&(u=g(te,ze));let Te=T?g(te,ze):u;return Te.width=te,Te.height=ze,Te.getContext("2d").drawImage(L,0,0,te,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+ze+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,T,V,ee,ce=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=T;if(T===n.RED&&(V===n.FLOAT&&(te=n.R32F),V===n.HALF_FLOAT&&(te=n.R16F),V===n.UNSIGNED_BYTE&&(te=n.R8)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.R8UI),V===n.UNSIGNED_SHORT&&(te=n.R16UI),V===n.UNSIGNED_INT&&(te=n.R32UI),V===n.BYTE&&(te=n.R8I),V===n.SHORT&&(te=n.R16I),V===n.INT&&(te=n.R32I)),T===n.RG&&(V===n.FLOAT&&(te=n.RG32F),V===n.HALF_FLOAT&&(te=n.RG16F),V===n.UNSIGNED_BYTE&&(te=n.RG8)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RG8UI),V===n.UNSIGNED_SHORT&&(te=n.RG16UI),V===n.UNSIGNED_INT&&(te=n.RG32UI),V===n.BYTE&&(te=n.RG8I),V===n.SHORT&&(te=n.RG16I),V===n.INT&&(te=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGB8UI),V===n.UNSIGNED_SHORT&&(te=n.RGB16UI),V===n.UNSIGNED_INT&&(te=n.RGB32UI),V===n.BYTE&&(te=n.RGB8I),V===n.SHORT&&(te=n.RGB16I),V===n.INT&&(te=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),V===n.UNSIGNED_INT&&(te=n.RGBA32UI),V===n.BYTE&&(te=n.RGBA8I),V===n.SHORT&&(te=n.RGBA16I),V===n.INT&&(te=n.RGBA32I)),T===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),T===n.RGBA){let ze=ce?jc:pt.getTransfer(ee);V===n.FLOAT&&(te=n.RGBA32F),V===n.HALF_FLOAT&&(te=n.RGBA16F),V===n.UNSIGNED_BYTE&&(te=ze===Tt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(L,T){let V;return L?T===null||T===Ys||T===Br?V=n.DEPTH24_STENCIL8:T===oi?V=n.DEPTH32F_STENCIL8:T===Va&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ys||T===Br?V=n.DEPTH_COMPONENT24:T===oi?V=n.DEPTH_COMPONENT32F:T===Va&&(V=n.DEPTH_COMPONENT16),V}function P(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=L.target;T.removeEventListener("dispose",A),C(T),T.isVideoTexture&&h.delete(T)}function E(L){let T=L.target;T.removeEventListener("dispose",E),S(T)}function C(L){let T=i.get(L);if(T.__webglInit===void 0)return;let V=L.source,ee=d.get(V);if(ee){let ce=ee[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(L),Object.keys(ee).length===0&&d.delete(V)}i.remove(L)}function b(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let V=L.source,ee=d.get(V);delete ee[T.__cacheKey],a.memory.textures--}function S(L){let T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let ce=0;ce<T.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[ee]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=L.textures;for(let ee=0,ce=V.length;ee<ce;ee++){let te=i.get(V[ee]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(V[ee])}i.remove(L)}let I=0;function W(){I=0}function O(){let L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function G(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Z(L,T){let V=i.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(V,L,T);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function D(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){ie(V,L,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function J(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){ie(V,L,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function B(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){de(V,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let se={[qs]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Ha]:n.MIRRORED_REPEAT},pe={[xn]:n.NEAREST,[Yu]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Ua]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Se={[F1]:n.NEVER,[W1]:n.ALWAYS,[B1]:n.LESS,[Um]:n.LEQUAL,[z1]:n.EQUAL,[G1]:n.GEQUAL,[H1]:n.GREATER,[V1]:n.NOTEQUAL};function Xe(L,T){if(T.type===oi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===Ua||T.magFilter===Cr||T.magFilter===vi||T.minFilter===Pn||T.minFilter===Ua||T.minFilter===Cr||T.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,se[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,se[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,se[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,pe[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,pe[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Cr&&T.minFilter!==vi||T.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function et(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A));let ee=T.source,ce=d.get(ee);ce===void 0&&(ce={},d.set(ee,ce));let te=G(T);if(te!==L.__cacheKey){ce[te]===void 0&&(ce[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[te].usedTimes++;let ze=ce[L.__cacheKey];ze!==void 0&&(ce[L.__cacheKey].usedTimes--,ze.usedTimes===0&&b(T)),L.__cacheKey=te,L.__webglTexture=ce[te].texture}return V}function ie(L,T,V){let ee=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=n.TEXTURE_3D);let ce=et(L,T),te=T.source;t.bindTexture(ee,L.__webglTexture,n.TEXTURE0+V);let ze=i.get(te);if(te.version!==ze.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);let Te=pt.getPrimaries(pt.workingColorSpace),Re=T.colorSpace===hs?null:pt.getPrimaries(T.colorSpace),tt=T.colorSpace===hs||Te===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ue=v(T.image,!1,s.maxTextureSize);ue=Ve(T,ue);let He=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type),Ze=y(T.internalFormat,He,Ye,T.colorSpace,T.isVideoTexture);Xe(ee,T);let Y,he=T.mipmaps,xe=T.isVideoTexture!==!0,Ce=ze.__version===void 0||ce===!0,k=te.dataReady,re=P(T,ue);if(T.isDepthTexture)Ze=x(T.format===zr,T.type),Ce&&(xe?t.texStorage2D(n.TEXTURE_2D,1,Ze,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ze,ue.width,ue.height,0,He,Ye,null));else if(T.isDataTexture)if(he.length>0){xe&&Ce&&t.texStorage2D(n.TEXTURE_2D,re,Ze,he[0].width,he[0].height);for(let X=0,z=he.length;X<z;X++)Y=he[X],xe?k&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Y.width,Y.height,He,Ye,Y.data):t.texImage2D(n.TEXTURE_2D,X,Ze,Y.width,Y.height,0,He,Ye,Y.data);T.generateMipmaps=!1}else xe?(Ce&&t.texStorage2D(n.TEXTURE_2D,re,Ze,ue.width,ue.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue.width,ue.height,He,Ye,ue.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,ue.width,ue.height,0,He,Ye,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xe&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Ze,he[0].width,he[0].height,ue.depth);for(let X=0,z=he.length;X<z;X++)if(Y=he[X],T.format!==Xn)if(He!==null)if(xe){if(k)if(T.layerUpdates.size>0){let q=tm(Y.width,Y.height,T.format,T.type);for(let oe of T.layerUpdates){let we=Y.data.subarray(oe*q/Y.data.BYTES_PER_ELEMENT,(oe+1)*q/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,oe,Y.width,Y.height,1,He,we)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Y.width,Y.height,ue.depth,He,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ze,Y.width,Y.height,ue.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Y.width,Y.height,ue.depth,He,Ye,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ze,Y.width,Y.height,ue.depth,0,He,Ye,Y.data)}else{xe&&Ce&&t.texStorage2D(n.TEXTURE_2D,re,Ze,he[0].width,he[0].height);for(let X=0,z=he.length;X<z;X++)Y=he[X],T.format!==Xn?He!==null?xe?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Y.width,Y.height,He,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ze,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?k&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Y.width,Y.height,He,Ye,Y.data):t.texImage2D(n.TEXTURE_2D,X,Ze,Y.width,Y.height,0,He,Ye,Y.data)}else if(T.isDataArrayTexture)if(xe){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Ze,ue.width,ue.height,ue.depth),k)if(T.layerUpdates.size>0){let X=tm(ue.width,ue.height,T.format,T.type);for(let z of T.layerUpdates){let q=ue.data.subarray(z*X/ue.data.BYTES_PER_ELEMENT,(z+1)*X/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,z,ue.width,ue.height,1,He,Ye,q)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,He,Ye,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,ue.width,ue.height,ue.depth,0,He,Ye,ue.data);else if(T.isData3DTexture)xe?(Ce&&t.texStorage3D(n.TEXTURE_3D,re,Ze,ue.width,ue.height,ue.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,He,Ye,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,ue.width,ue.height,ue.depth,0,He,Ye,ue.data);else if(T.isFramebufferTexture){if(Ce)if(xe)t.texStorage2D(n.TEXTURE_2D,re,Ze,ue.width,ue.height);else{let X=ue.width,z=ue.height;for(let q=0;q<re;q++)t.texImage2D(n.TEXTURE_2D,q,Ze,X,z,0,He,Ye,null),X>>=1,z>>=1}}else if(he.length>0){if(xe&&Ce){let X=le(he[0]);t.texStorage2D(n.TEXTURE_2D,re,Ze,X.width,X.height)}for(let X=0,z=he.length;X<z;X++)Y=he[X],xe?k&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,He,Ye,Y):t.texImage2D(n.TEXTURE_2D,X,Ze,He,Ye,Y);T.generateMipmaps=!1}else if(xe){if(Ce){let X=le(ue);t.texStorage2D(n.TEXTURE_2D,re,Ze,X.width,X.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,Ye,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ze,He,Ye,ue);m(T)&&p(ee),ze.__version=te.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function de(L,T,V){if(T.image.length!==6)return;let ee=et(L,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);let te=i.get(ce);if(ce.version!==te.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);let ze=pt.getPrimaries(pt.workingColorSpace),Te=T.colorSpace===hs?null:pt.getPrimaries(T.colorSpace),Re=T.colorSpace===hs||ze===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let tt=T.isCompressedTexture||T.image[0].isCompressedTexture,ue=T.image[0]&&T.image[0].isDataTexture,He=[];for(let z=0;z<6;z++)!tt&&!ue?He[z]=v(T.image[z],!0,s.maxCubemapSize):He[z]=ue?T.image[z].image:T.image[z],He[z]=Ve(T,He[z]);let Ye=He[0],Ze=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),he=y(T.internalFormat,Ze,Y,T.colorSpace),xe=T.isVideoTexture!==!0,Ce=te.__version===void 0||ee===!0,k=ce.dataReady,re=P(T,Ye);Xe(n.TEXTURE_CUBE_MAP,T);let X;if(tt){xe&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,re,he,Ye.width,Ye.height);for(let z=0;z<6;z++){X=He[z].mipmaps;for(let q=0;q<X.length;q++){let oe=X[q];T.format!==Xn?Ze!==null?xe?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q,0,0,oe.width,oe.height,Ze,oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q,he,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q,0,0,oe.width,oe.height,Ze,Y,oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q,he,oe.width,oe.height,0,Ze,Y,oe.data)}}}else{if(X=T.mipmaps,xe&&Ce){X.length>0&&re++;let z=le(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,re,he,z.width,z.height)}for(let z=0;z<6;z++)if(ue){xe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,He[z].width,He[z].height,Ze,Y,He[z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,he,He[z].width,He[z].height,0,Ze,Y,He[z].data);for(let q=0;q<X.length;q++){let we=X[q].image[z].image;xe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q+1,0,0,we.width,we.height,Ze,Y,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q+1,he,we.width,we.height,0,Ze,Y,we.data)}}else{xe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Ze,Y,He[z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,he,Ze,Y,He[z]);for(let q=0;q<X.length;q++){let oe=X[q];xe?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q+1,0,0,Ze,Y,oe.image[z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,q+1,he,Ze,Y,oe.image[z])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),te.__version=ce.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Be(L,T,V,ee,ce,te){let ze=r.convert(V.format,V.colorSpace),Te=r.convert(V.type),Re=y(V.internalFormat,ze,Te,V.colorSpace),tt=i.get(T),ue=i.get(V);if(ue.__renderTarget=T,!tt.__hasExternalTextures){let He=Math.max(1,T.width>>te),Ye=Math.max(1,T.height>>te);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,Re,He,Ye,T.depth,0,ze,Te,null):t.texImage2D(ce,te,Re,He,Ye,0,ze,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),be(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ce,ue.__webglTexture,0,ne(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ce,ue.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(L,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let ee=T.depthTexture,ce=ee&&ee.isDepthTexture?ee.type:null,te=x(T.stencilBuffer,ce),ze=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=ne(T);be(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,te,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,L)}else{let ee=T.textures;for(let ce=0;ce<ee.length;ce++){let te=ee[ce],ze=r.convert(te.format,te.colorSpace),Te=r.convert(te.type),Re=y(te.internalFormat,ze,Te,te.colorSpace),tt=ne(T);V&&be(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,Re,T.width,T.height):be(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,Re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(T.depthTexture);ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let ce=ee.__webglTexture,te=ne(T);if(T.depthTexture.format===Ir)be(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(T.depthTexture.format===zr)be(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ge(L){let T=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ee=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",ce)};ee.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=ee}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");me(T.__webglFramebuffer,L)}else if(V){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=n.createRenderbuffer(),Q(T.__webglDepthbuffer[ee],L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Q(T.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(L,T,V){let ee=i.get(L);T!==void 0&&Be(ee.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ge(L)}function Ee(L){let T=L.texture,V=i.get(L),ee=i.get(T);L.addEventListener("dispose",E);let ce=L.textures,te=L.isWebGLCubeRenderTarget===!0,ze=ce.length>1;if(ze||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=T.version,a.memory.textures++),te){V.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Te]=[];for(let Re=0;Re<T.mipmaps.length;Re++)V.__webglFramebuffer[Te][Re]=n.createFramebuffer()}else V.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)V.__webglFramebuffer[Te]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ze)for(let Te=0,Re=ce.length;Te<Re;Te++){let tt=i.get(ce[Te]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&be(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Te=0;Te<ce.length;Te++){let Re=ce[Te];V.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Te]);let tt=r.convert(Re.format,Re.colorSpace),ue=r.convert(Re.type),He=y(Re.internalFormat,tt,ue,Re.colorSpace,L.isXRRenderTarget===!0),Ye=ne(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,He,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,V.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)Be(V.__webglFramebuffer[Te][Re],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Re);else Be(V.__webglFramebuffer[Te],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Te=0,Re=ce.length;Te<Re;Te++){let tt=ce[Te],ue=i.get(tt);t.bindTexture(n.TEXTURE_2D,ue.__webglTexture),Xe(n.TEXTURE_2D,tt),Be(V.__webglFramebuffer,L,tt,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),m(tt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,ee.__webglTexture),Xe(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)Be(V.__webglFramebuffer[Re],L,T,n.COLOR_ATTACHMENT0,Te,Re);else Be(V.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,Te,0);m(T)&&p(Te),t.unbindTexture()}L.depthBuffer&&ge(L)}function $(L){let T=L.textures;for(let V=0,ee=T.length;V<ee;V++){let ce=T[V];if(m(ce)){let te=M(L),ze=i.get(ce).__webglTexture;t.bindTexture(te,ze),p(te),t.unbindTexture()}}}let ae=[],N=[];function Me(L){if(L.samples>0){if(be(L)===!1){let T=L.textures,V=L.width,ee=L.height,ce=n.COLOR_BUFFER_BIT,te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(L),Te=T.length>1;if(Te)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Re]);let tt=i.get(T[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,V,ee,0,0,V,ee,ce,n.NEAREST),c===!0&&(ae.length=0,N.length=0,ae.push(n.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(te),N.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Re]);let tt=i.get(T[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ne(L){return Math.min(s.maxSamples,L.samples)}function be(L){let T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ve(L,T){let V=L.colorSpace,ee=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==yn&&V!==hs&&(pt.getTransfer(V)===Tt?(ee!==Xn||ce!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=D,this.setTexture3D=J,this.setTextureCube=B,this.rebindTextures=ve,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=be}function jM(n,e){function t(i,s=hs){let r,a=pt.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===Ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Am)return n.BYTE;if(i===Em)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===Zu)return n.INT;if(i===Ys)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===io)return n.HALF_FLOAT;if(i===Rm)return n.ALPHA;if(i===Lm)return n.RGB;if(i===Xn)return n.RGBA;if(i===Pm)return n.LUMINANCE;if(i===Im)return n.LUMINANCE_ALPHA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===Nm)return n.RG;if(i===ed)return n.RG_INTEGER;if(i===td)return n.RGBA_INTEGER;if(i===cc||i===lc||i===hc||i===uc)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Uh||i===Oh||i===Fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bh||i===zh||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bh||i===zh)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vh||i===Gh||i===Wh||i===$h||i===Xh||i===qh||i===Yh||i===Zh||i===Kh||i===jh||i===Jh||i===Qh||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===nu||i===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dm||i===su||i===ru||i===au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function nb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,zm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===In&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===In&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,Gs.copy(x),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(Gs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ib(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let x=y.program;i.uniformBlockBinding(M,x)}function l(M,y){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let P=y.program;i.updateUBOMapping(M,P);let A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){let y=u();M.__bindingPointIndex=y;let x=n.createBuffer(),P=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],x=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,E=x.length;A<E;A++){let C=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=C.length;b<S;b++){let I=C[b];if(f(I,A,b,P)===!0){let W=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let Z=0;Z<O.length;Z++){let D=O[Z],J=v(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,W+G,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,y,x,P){let A=M.value,E=y+"_"+x;if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:P[E]=A.clone(),!0;{let C=P[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(M){let y=M.uniforms,x=0,P=16;for(let E=0,C=y.length;E<C;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,I=b.length;S<I;S++){let W=b[S],O=Array.isArray(W.value)?W.value:[W.value];for(let G=0,Z=O.length;G<Z;G++){let D=O[G],J=v(D),B=x%P,se=B%J.boundary,pe=B+se;x+=se,pe!==0&&P-pe<J.storage&&(x+=P-pe),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=J.storage}}}let A=x%P;return A>0&&(x+=P-A),M.__size=x,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}function Jo(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(Rc.fromBufferAttribute(a,s),Lc.fromBufferAttribute(a,r),t.distanceSqToSegment(Rc,Lc,vh,um)>i)return;vh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(vh);if(!(c<e.near||c>e.far))return{distance:c,point:um.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function mm(n,e,t,i,s,r,a){let o=Su.distanceSqToPoint(n);if(o<t){let c=new U;Su.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function rd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}function gm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function ob(n,e){let t=1-n;return t*t*e}function cb(n,e){return 2*(1-n)*n*e}function lb(n,e){return n*n*e}function Ba(n,e,t,i){return ob(n,e)+cb(n,t)+lb(n,i)}function hb(n,e){let t=1-n;return t*t*t*e}function ub(n,e){let t=1-n;return 3*t*t*n*e}function db(n,e){return 3*(1-n)*n*n*e}function fb(n,e){return n*n*n*e}function za(n,e,t,i,s){return hb(n,e)+ub(n,t)+db(n,i)+fb(n,s)}function Xm(n,e,t,i,s){let r,a;if(s===Lb(n,e,t,i)>0)for(r=e;r<t;r+=i)a=vm(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=vm(r,n[r],n[r+1],a);return a&&Qc(a,a.next)&&(Qa(a),a=a.next),a}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qc(t,t.next)||kt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ja(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Sb(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?gb(n,i,s,r):mb(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Qa(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=vb(js(n),e,t),ja(n,e,t,i,s,r,2)):a===2&&xb(n,e,t,i,s,r):ja(js(n),e,t,i,s,r,1);break}}}function mb(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Lr(s,o,r,c,a,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gb(n,e,t,i){let s=n.prev,r=n,a=n.next;if(kt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Iu(f,g,e,t,i),M=Iu(v,m,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Lr(o,h,c,u,l,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Lr(o,h,c,u,l,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Lr(o,h,c,u,l,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Lr(o,h,c,u,l,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vb(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Qc(s,r)&&qm(s,i,i.next,r)&&Ja(s,r)&&Ja(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Qa(i),Qa(i.next),i=n=r),i=i.next}while(i!==n);return js(i)}function xb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eb(a,o)){let c=Ym(a,o);a=js(a,a.next),c=js(c,c.next),ja(a,e,t,i,s,r,0),ja(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function yb(n,e,t,i){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Xm(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Ab(l));for(s.sort(_b),r=0;r<s.length;r++)t=Mb(s[r],t);return t}function _b(n,e){return n.x-e.x}function Mb(n,e){let t=bb(n,e);if(!t)return e;let i=Ym(t,n);return js(i,i.next),js(t,t.next)}function bb(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Lr(a<l?r:i,a,c,l,a<l?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Ja(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&wb(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function wb(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function Sb(n,e,t,i){let s=n;do s.z===0&&(s.z=Iu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tb(s)}function Tb(n){let e,t,i,s,r,a,o,c,l=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(a>1);return n}function Iu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ab(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Lr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Eb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Cb(n,e)&&(Ja(n,e)&&Ja(e,n)&&Rb(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Qc(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qc(n,e){return n.x===e.x&&n.y===e.y}function qm(n,e,t,i){let s=ac(kt(n,e,t)),r=ac(kt(n,e,i)),a=ac(kt(t,i,n)),o=ac(kt(t,i,e));return!!(s!==r&&a!==o||s===0&&rc(n,t,e)||r===0&&rc(n,i,e)||a===0&&rc(t,n,i)||o===0&&rc(t,e,i))}function rc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ac(n){return n>0?1:n<0?-1:0}function Cb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function Rb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ym(n,e){let t=new Nu(n.i,n.x,n.y),i=new Nu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function vm(n,e,t,i){let s=new Nu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Lb(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function xm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ym(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Ib(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Nb(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function oc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Db(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function _m(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function Zm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}function Ub(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return Vc;case"quaternion":return Wi;case"bool":case"boolean":return Ms;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ob(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ub(n.type);if(n.times===void 0){let t=[],i=[];Zm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var r1,tp,a1,Sm,$u,ki,xi,In,Kt,fs,Pr,np,ip,sp,o1,$s,c1,l1,h1,u1,d1,f1,p1,m1,Sh,Th,g1,v1,x1,y1,_1,M1,b1,w1,S1,Ah,Eh,Ch,Ur,Rh,Lh,Ph,Ih,Xu,T1,A1,ps,E1,C1,R1,qu,L1,P1,I1,rp,N1,Tm,Or,Fr,Nh,Dh,Zc,qs,Oi,Ha,xn,Yu,Cr,Pn,Ua,vi,zi,Am,Em,Va,Zu,Ys,oi,io,Ku,ju,Br,Cm,Rm,Lm,Xn,Pm,Im,Ir,zr,Ju,Qu,Nm,ed,td,cc,lc,hc,uc,kh,Uh,Oh,Fh,Bh,zh,Hh,Vh,Gh,Wh,$h,Xh,qh,Yh,Zh,Kh,jh,Jh,Qh,eu,tu,dc,nu,iu,Dm,su,ru,au,Hr,Vr,Vl,ap,op,cp,D1,km,Kc,so,k1,U1,nd,O1,hs,Nt,yn,jc,Tt,fr,lp,F1,B1,z1,Um,H1,V1,G1,W1,ou,hp,Fi,fc,gs,gn,up,Nr,Gr,Om,Le,ct,Gl,dp,pt,fp,pp,mp,gp,vp,pr,cu,uv,pc,dv,on,xt,lu,Hi,mc,hu,ci,U,$l,xp,Yn,Ri,ii,Ro,mr,gr,vr,ss,rs,Fs,Aa,Lo,Po,Bs,fv,Ea,ql,Bn,Li,Yl,Io,as,Zl,No,Kl,Wr,st,xr,si,pv,mv,os,Do,On,yp,_p,li,gc,gv,Mp,yr,Pi,ko,Ca,vv,xv,bp,wp,Sp,Tp,yv,_r,jl,Ut,ri,Ii,Jl,Ni,Mr,br,Ap,Ql,eh,th,nh,ih,sh,us,Bm,cs,Uo,qe,vn,_v,Nn,cn,$t,Oo,Ft,vc,xc,ut,Mv,$n,ah,wr,Fn,Ra,rn,Dt,Ep,zs,Fo,Cp,Bo,zo,Ho,oh,Vo,Rp,Go,dt,Wa,Sv,Tv,Av,Zn,yc,ls,Lp,Pp,Xt,Sr,Tr,uu,_c,du,ch,Ev,Cv,Ui,Hs,$o,$a,Xr,Lv,Pv,Iv,Nv,Dv,kv,Uv,Ov,Fv,Bv,zv,Hv,Vv,Gv,Wv,$v,Xv,qv,Yv,Zv,Kv,jv,Jv,Qv,ex,tx,nx,ix,sx,rx,ax,ox,cx,lx,hx,ux,dx,fx,px,mx,gx,vx,xx,yx,_x,Mx,bx,wx,Sx,Tx,Ax,Ex,Cx,Rx,Lx,Px,Ix,Nx,Dx,kx,Ux,Ox,Fx,Bx,zx,Hx,Vx,Gx,Wx,$x,Xx,qx,Yx,Zx,Kx,jx,Jx,Qx,ey,ty,ny,iy,sy,ry,ay,oy,cy,ly,hy,uy,dy,fy,py,my,gy,vy,xy,yy,_y,My,by,wy,Sy,Ty,Ay,Ey,Cy,Ry,Ly,Py,Iy,Ny,Dy,ky,Uy,Oy,Fy,By,zy,Hy,Vy,Gy,Wy,$y,Xy,qy,Yy,Zy,Ky,jy,Jy,Qy,e_,t_,n_,i_,s_,r_,a_,o_,c_,lt,De,gi,Xo,Vs,l_,vs,Rr,Ip,Xs,lh,Np,hh,uh,dh,fh,Ws,Ar,Dp,Mc,bc,Vm,Fp,Gm,Wm,$m,Bp,zp,Hp,Vp,Gp,fu,pu,mu,ph,kr,dM,fM,Xp,Yo,bM,wM,TM,NM,vu,xu,zM,yu,_u,WM,$M,qM,Mu,At,JM,Fa,QM,eb,bu,wu,Gs,tb,wc,Sc,Xa,wn,qa,nm,im,sm,sb,rm,Zo,mh,am,gh,Tc,Ya,Ac,om,rb,Ec,Zs,Er,cm,Ko,lm,ab,La,Pa,Cc,Ks,Rc,Lc,hm,Ia,jo,vh,um,qr,dm,fm,Yr,Pc,Za,pm,Su,Qo,ec,Ic,Zr,Kn,Ka,Tu,tc,xh,yh,_h,Au,Nc,Eu,Dc,Cu,kc,Ru,Uc,Lu,Pu,Oc,Kr,xs,nc,ic,Mh,sc,Fc,ys,pb,ms,eo,Pb,Bc,zc,jr,Vi,Tn,Hc,_s,Du,ku,Uu,jn,Ms,Vc,Gi,Ou,Wi,bs,$i,Gc,ds,Fu,Fb,Xi,Di,Bu,to,zu,Wc,Jr,$c,bh,Mm,bm,no,Hu,Xc,wm,Na,wh,Vu,Qr,Gu,qc,ws,Yc,ad,Bb,od,zb,Hb,Vb,Gb,Wb,$b,Xb,Wu,Rt,AS,ta=ji(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */r1=0,tp=1,a1=2,Sm=1,$u=2,ki=3,xi=0,In=1,Kt=2,fs=0,Pr=1,np=2,ip=3,sp=4,o1=5,$s=100,c1=101,l1=102,h1=103,u1=104,d1=200,f1=201,p1=202,m1=203,Sh=204,Th=205,g1=206,v1=207,x1=208,y1=209,_1=210,M1=211,b1=212,w1=213,S1=214,Ah=0,Eh=1,Ch=2,Ur=3,Rh=4,Lh=5,Ph=6,Ih=7,Xu=0,T1=1,A1=2,ps=0,E1=1,C1=2,R1=3,qu=4,L1=5,P1=6,I1=7,rp="attached",N1="detached",Tm=300,Or=301,Fr=302,Nh=303,Dh=304,Zc=306,qs=1e3,Oi=1001,Ha=1002,xn=1003,Yu=1004,Cr=1005,Pn=1006,Ua=1007,vi=1008,zi=1009,Am=1010,Em=1011,Va=1012,Zu=1013,Ys=1014,oi=1015,io=1016,Ku=1017,ju=1018,Br=1020,Cm=35902,Rm=1021,Lm=1022,Xn=1023,Pm=1024,Im=1025,Ir=1026,zr=1027,Ju=1028,Qu=1029,Nm=1030,ed=1031,td=1033,cc=33776,lc=33777,hc=33778,uc=33779,kh=35840,Uh=35841,Oh=35842,Fh=35843,Bh=36196,zh=37492,Hh=37496,Vh=37808,Gh=37809,Wh=37810,$h=37811,Xh=37812,qh=37813,Yh=37814,Zh=37815,Kh=37816,jh=37817,Jh=37818,Qh=37819,eu=37820,tu=37821,dc=36492,nu=36494,iu=36495,Dm=36283,su=36284,ru=36285,au=36286,Hr=2300,Vr=2301,Vl=2302,ap=2400,op=2401,cp=2402,D1=2500,km=0,Kc=1,so=2,k1=3200,U1=3201,nd=0,O1=1,hs="",Nt="srgb",yn="srgb-linear",jc="linear",Tt="srgb",fr=7680,lp=519,F1=512,B1=513,z1=514,Um=515,H1=516,V1=517,G1=518,W1=519,ou=35044,hp="300 es",Fi=2e3,fc=2001,gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],up=1234567,Nr=Math.PI/180,Gr=180/Math.PI;Om={DEG2RAD:Nr,RAD2DEG:Gr,generateUUID:qn,clamp:an,euclideanModulo:id,mapLinear:$1,inverseLerp:X1,lerp:Oa,damp:q1,pingpong:Y1,smoothstep:Z1,smootherstep:K1,randInt:j1,randFloat:J1,randFloatSpread:Q1,seededRandom:ev,degToRad:tv,radToDeg:nv,isPowerOfTwo:iv,ceilPowerOfTwo:sv,floorPowerOfTwo:rv,setQuaternionFromProperEuler:av,normalize:bt,denormalize:ai},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],P=s[2],A=s[5],E=s[8];return r[0]=a*v+o*M+c*P,r[3]=a*m+o*y+c*A,r[6]=a*p+o*x+c*E,r[1]=l*v+h*M+u*P,r[4]=l*m+h*y+u*A,r[7]=l*p+h*x+u*E,r[2]=d*v+f*M+g*P,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new ct;dp={};pt={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Tt&&(n.r=Bi(n.r),n.g=Bi(n.g),n.b=Bi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Tt&&(n.r=Dr(n.r),n.g=Dr(n.g),n.b=Dr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hs?jc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};fp=[.64,.33,.3,.6,.15,.06],pp=[.2126,.7152,.0722],mp=[.3127,.329],gp=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[yn]:{primaries:fp,whitePoint:mp,transfer:jc,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:pp,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:fp,whitePoint:mp,transfer:Tt,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:pp,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});cu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=Ga("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uv=0,pc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};dv=0,on=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=Pn,a=vi,o=Xn,c=zi,l=n.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=qn(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Tm;on.DEFAULT_ANISOTROPY=1;xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,P=(p+1)/2,A=(h+d)/4,E=(u+v)/4,C=(g+m)/4;return y>x&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=E/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=E/r,s=C/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lu=class extends gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new on(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends lu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mc=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hu=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,p*M);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let x=o*M;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new U,xp=new ci,Yn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),Lo.subVectors(this.max,Aa),mr.subVectors(e.a,Aa),gr.subVectors(e.b,Aa),vr.subVectors(e.c,Aa),ss.subVectors(gr,mr),rs.subVectors(vr,gr),Fs.subVectors(mr,vr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Fs.z,Fs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Fs.z,0,-Fs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Fs.y,Fs.x,0];return!Xl(t,mr,gr,vr,Lo)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,mr,gr,vr,Lo))?!1:(Po.crossVectors(ss,rs),t=[Po.x,Po.y,Po.z],Xl(t,mr,gr,vr,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Ro=new Yn,mr=new U,gr=new U,vr=new U,ss=new U,rs=new U,Fs=new U,Aa=new U,Lo=new U,Po=new U,Bs=new U;fv=new Yn,Ea=new U,ql=new U,Bn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(ql)),this.expandByPoint(Ea.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new U,Yl=new U,Io=new U,as=new U,Zl=new U,No=new U,Kl=new U,Wr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yl.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),as.copy(this.origin).sub(Yl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Io),o=as.dot(this.direction),c=-as.dot(Io),l=as.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yl).addScaledVector(Io,d),f}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,s,r){Zl.subVectors(t,e),No.subVectors(i,e),Kl.crossVectors(Zl,No);let a=this.direction.dot(Kl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,e);let c=o*this.direction.dot(No.crossVectors(as,No));if(c<0)return null;let l=o*this.direction.dot(Zl.cross(as));if(l<0||c+l>a)return null;let h=-o*as.dot(Kl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pv,e,mv)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),os.crossVectors(i,On),os.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),os.crossVectors(i,On)),os.normalize(),Do.crossVectors(On,os),s[0]=os.x,s[4]=Do.x,s[8]=On.x,s[1]=os.y,s[5]=Do.y,s[9]=On.y,s[2]=os.z,s[6]=Do.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],y=i[7],x=i[11],P=i[15],A=s[0],E=s[4],C=s[8],b=s[12],S=s[1],I=s[5],W=s[9],O=s[13],G=s[2],Z=s[6],D=s[10],J=s[14],B=s[3],se=s[7],pe=s[11],Se=s[15];return r[0]=a*A+o*S+c*G+l*B,r[4]=a*E+o*I+c*Z+l*se,r[8]=a*C+o*W+c*D+l*pe,r[12]=a*b+o*O+c*J+l*Se,r[1]=h*A+u*S+d*G+f*B,r[5]=h*E+u*I+d*Z+f*se,r[9]=h*C+u*W+d*D+f*pe,r[13]=h*b+u*O+d*J+f*Se,r[2]=g*A+v*S+m*G+p*B,r[6]=g*E+v*I+m*Z+p*se,r[10]=g*C+v*W+m*D+p*pe,r[14]=g*b+v*O+m*J+p*Se,r[3]=M*A+y*S+x*G+P*B,r[7]=M*E+y*I+x*Z+P*se,r[11]=M*C+y*W+x*D+P*pe,r[15]=M*b+y*O+x*J+P*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+v*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,y=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,x=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,P=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,A=t*M+i*y+s*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=M*E,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*E,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*E,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*E,e[4]=y*E,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*E,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*E,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*E,e[8]=x*E,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*E,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*E,e[12]=P*E,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*E,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*E,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=c*l,y=c*h,x=c*u,P=i.x,A=i.y,E=i.z;return s[0]=(1-(v+p))*P,s[1]=(f+x)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+y)*E,s[9]=(m-M)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),o=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let l=1/r,h=1/a,u=1/o;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Fi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(o===Fi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fc)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,f=(i+s)*h,g,v;if(o===Fi)g=(a+r)*u,v=-2*u;else if(o===fc)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xr=new U,si=new st,pv=new U(0,0,0),mv=new U(1,1,1),os=new U,Do=new U,On=new U,yp=new st,_p=new ci,li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";gc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gv=0,Mp=new U,yr=new ci,Pi=new st,ko=new U,Ca=new U,vv=new U,xv=new ci,bp=new U(1,0,0),wp=new U(0,1,0),Sp=new U(0,0,1),Tp={type:"added"},yv={type:"removed"},_r={type:"childadded",child:null},jl={type:"childremoved",child:null},Ut=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new li,i=new ci,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new ct}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(bp,e)}rotateY(e){return this.rotateOnAxis(wp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return Mp.copy(e).applyQuaternion(this.quaternion),this.position.add(Mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bp,e)}translateY(e){return this.translateOnAxis(wp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ko.copy(e):ko.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ca,ko,this.up):Pi.lookAt(ko,Ca,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Pi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yv),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,vv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,xv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new U(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ri=new U,Ii=new U,Jl=new U,Ni=new U,Mr=new U,br=new U,Ap=new U,Ql=new U,eh=new U,th=new U,nh=new xt,ih=new xt,sh=new xt,us=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Ii.subVectors(i,t),Jl.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Ii),c=ri.dot(Jl),l=Ii.dot(Ii),h=Ii.dot(Jl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,i),sh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Ii.subVectors(e,t),ri.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ri.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,i),br.subVectors(r,i),Ql.subVectors(e,i);let c=Mr.dot(Ql),l=br.dot(Ql);if(c<=0&&l<=0)return t.copy(i);eh.subVectors(e,s);let h=Mr.dot(eh),u=br.dot(eh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Mr,a);th.subVectors(e,r);let f=Mr.dot(th),g=br.dot(th);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(br,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ap.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ap,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(Mr,a).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Uo={h:0,s:0,l:0};qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=id(e,1),t=an(t,0,1),i=an(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rh(a,r,e+1/3),this.g=rh(a,r,e),this.b=rh(a,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=Bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return pt.fromWorkingColorSpace(vn.copy(this),e),Math.round(an(vn.r*255,0,255))*65536+Math.round(an(vn.g*255,0,255))*256+Math.round(an(vn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Nt){pt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Uo);let i=Oa(cs.h,Uo.h,t),s=Oa(cs.s,Uo.s,t),r=Oa(cs.l,Uo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new qe;qe.NAMES=Bm;_v=0,Nn=class extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=qn(),this.name="",this.blending=Pr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Th,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sh&&(i.blendSrc=this.blendSrc),this.blendDst!==Th&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cn=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$t=new U,Oo=new Le,Ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ou,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ou&&(e.usage=this.usage),e}},vc=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}},xc=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ut=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mv=0,$n=new st,ah=new Ut,wr=new U,Fn=new Yn,Ra=new Yn,rn=new U,Dt=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fm(e)?xc:vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Fn.min,Ra.min),Fn.expandByPoint(rn),rn.addVectors(Fn.max,Ra.max),Fn.expandByPoint(rn)):(Fn.expandByPoint(Ra.min),Fn.expandByPoint(Ra.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)rn.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(e,l),rn.add(wr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;let l=new U,h=new U,u=new U,d=new Le,f=new Le,g=new Le,v=new U,m=new U;function p(C,b,S){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(v),o[b].add(v),o[S].add(v),c[C].add(m),c[b].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,b=M.length;C<b;++C){let S=M[C],I=S.start,W=S.count;for(let O=I,G=I+W;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new U,x=new U,P=new U,A=new U;function E(C){P.fromBufferAttribute(s,C),A.copy(P);let b=o[C];y.copy(b),y.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(A,b);let I=x.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,b=M.length;C<b;++C){let S=M[C],I=S.start,W=S.count;for(let O=I,G=I+W;O<G;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ep=new st,zs=new Wr,Fo=new Bn,Cp=new U,Bo=new U,zo=new U,Ho=new U,oh=new U,Vo=new U,Rp=new U,Go=new U,dt=class extends Ut{constructor(e=new Dt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(oh.fromBufferAttribute(u,e),a?Vo.addScaledVector(oh,h):Vo.addScaledVector(oh.sub(t),h))}t.add(Vo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Fo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Fo,Cp)===null||zs.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Ep.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Ep),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,P=y;x<P;x+=3){let A=o.getX(x),E=o.getX(x+1),C=o.getX(x+2);s=Wo(this,p,e,i,l,h,u,A,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Wo(this,a,e,i,l,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,P=y;x<P;x+=3){let A=x,E=x+1,C=x+2;s=Wo(this,p,e,i,l,h,u,A,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=m,y=m+1,x=m+2;s=Wo(this,a,e,i,l,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Wa=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(v,m,p,M,y,x,P,A,E,C,b){let S=x/E,I=P/C,W=x/2,O=P/2,G=A/2,Z=E+1,D=C+1,J=0,B=0,se=new U;for(let pe=0;pe<D;pe++){let Se=pe*I-O;for(let Xe=0;Xe<Z;Xe++){let et=Xe*S-W;se[v]=et*M,se[m]=Se*y,se[p]=G,l.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[p]=A>0?1:-1,h.push(se.x,se.y,se.z),u.push(Xe/E),u.push(1-pe/C),J+=1}}for(let pe=0;pe<C;pe++)for(let Se=0;Se<E;Se++){let Xe=d+Se+Z*pe,et=d+Se+Z*(pe+1),ie=d+(Se+1)+Z*(pe+1),de=d+(Se+1)+Z*pe;c.push(Xe,et,de),c.push(et,ie,de),B+=6}o.addGroup(f,B,b),f+=B,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Sv={clone:$r,merge:Sn},Tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tv,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yc=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new U,Lp=new Le,Pp=new Le,Xt=class extends yc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Lp,Pp),t.subVectors(Pp,Lp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,Tr=1,uu=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Sr,Tr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Sr,Tr,e,t);r.layers=this.layers,this.add(r);let a=new Xt(Sr,Tr,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Sr,Tr,e,t);o.layers=this.layers,this.add(o);let c=new Xt(Sr,Tr,e,t);c.layers=this.layers,this.add(c);let l=new Xt(Sr,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_c=class extends on{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},du=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _c(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Wa(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:fs});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=Pn),new uu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ch=new U,Ev=new U,Cv=new ct,Ui=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ch.subVectors(i,t).cross(Ev.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cv.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Bn,$o=new U,$a=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],y=s[14],x=s[15];if(i[0].setComponents(c-r,d-l,m-f,x-p).normalize(),i[1].setComponents(c+r,d+l,m+f,x+p).normalize(),i[2].setComponents(c+a,d+h,m+g,x+M).normalize(),i[3].setComponents(c-a,d-h,m-g,x-M).normalize(),i[4].setComponents(c-o,d-u,m-v,x-y).normalize(),t===Fi)i[5].setComponents(c+o,d+u,m+v,x+y).normalize();else if(t===fc)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Xr=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let y=M+l*p,x=M+l*(p+1),P=M+1+l*(p+1),A=M+1+l*p;f.push(y,x,A),f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,py=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,my=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,by=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Uy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Oy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$y=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ky=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,o_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:Lv,alphahash_pars_fragment:Pv,alphamap_fragment:Iv,alphamap_pars_fragment:Nv,alphatest_fragment:Dv,alphatest_pars_fragment:kv,aomap_fragment:Uv,aomap_pars_fragment:Ov,batching_pars_vertex:Fv,batching_vertex:Bv,begin_vertex:zv,beginnormal_vertex:Hv,bsdfs:Vv,iridescence_fragment:Gv,bumpmap_pars_fragment:Wv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Yv,color_fragment:Zv,color_pars_fragment:Kv,color_pars_vertex:jv,color_vertex:Jv,common:Qv,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ax,colorspace_pars_fragment:ox,envmap_fragment:cx,envmap_common_pars_fragment:lx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:bx,envmap_vertex:dx,fog_vertex:fx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:xx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:_x,lights_pars_begin:Mx,lights_toon_fragment:wx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Ex,lights_physical_pars_fragment:Cx,lights_fragment_begin:Rx,lights_fragment_maps:Lx,lights_fragment_end:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:kx,map_fragment:Ux,map_pars_fragment:Ox,map_particle_fragment:Fx,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:$x,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:Zx,normal_pars_vertex:Kx,normal_vertex:jx,normalmap_pars_fragment:Jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:ey,clearcoat_pars_fragment:ty,iridescence_pars_fragment:ny,opaque_fragment:iy,packing:sy,premultiplied_alpha_fragment:ry,project_vertex:ay,dithering_fragment:oy,dithering_pars_fragment:cy,roughnessmap_fragment:ly,roughnessmap_pars_fragment:hy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:dy,shadowmap_vertex:fy,shadowmask_pars_fragment:py,skinbase_vertex:my,skinning_pars_vertex:gy,skinning_vertex:vy,skinnormal_vertex:xy,specularmap_fragment:yy,specularmap_pars_fragment:_y,tonemapping_fragment:My,tonemapping_pars_fragment:by,transmission_fragment:wy,transmission_pars_fragment:Sy,uv_pars_fragment:Ty,uv_pars_vertex:Ay,uv_vertex:Ey,worldpos_vertex:Cy,background_vert:Ry,background_frag:Ly,backgroundCube_vert:Py,backgroundCube_frag:Iy,cube_vert:Ny,cube_frag:Dy,depth_vert:ky,depth_frag:Uy,distanceRGBA_vert:Oy,distanceRGBA_frag:Fy,equirect_vert:By,equirect_frag:zy,linedashed_vert:Hy,linedashed_frag:Vy,meshbasic_vert:Gy,meshbasic_frag:Wy,meshlambert_vert:$y,meshlambert_frag:Xy,meshmatcap_vert:qy,meshmatcap_frag:Yy,meshnormal_vert:Zy,meshnormal_frag:Ky,meshphong_vert:jy,meshphong_frag:Jy,meshphysical_vert:Qy,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:c_},De={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},gi={basic:{uniforms:Sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Sn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Sn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Sn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Sn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Sn([De.points,De.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Sn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Sn([De.common,De.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Sn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Sn([De.sprite,De.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Sn([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Sn([De.lights,De.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};gi.physical={uniforms:Sn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};Xo={r:0,b:0,g:0},Vs=new li,l_=new st;vs=class extends yc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rr=4,Ip=[.125,.215,.35,.446,.526,.582],Xs=20,lh=new vs,Np=new qe,hh=null,uh=0,dh=0,fh=!1,Ws=(1+Math.sqrt(5))/2,Ar=1/Ws,Dp=[new U(-Ws,Ar,0),new U(Ws,Ar,0),new U(-Ar,0,Ws),new U(Ar,0,Ws),new U(0,Ws,-Ar),new U(0,Ws,Ar),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hh,uh,dh),this._renderer.xr.enabled=fh,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:io,format:Xn,colorSpace:yn,depthBuffer:!1},s=kp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(r)),this._blurMaterial=v_(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,i,s){let o=new Xt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Np),h.toneMapping=ps,h.autoClear=!1;let f=new cn({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new dt(new Wa,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Np),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let y=this._cubeSize;qo(s,M*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Or||e.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Up());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;qo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dp[(s-r-1)%Dp.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Xs;m>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);let p=[],M=0;for(let E=0;E<Xs;++E){let C=E/v,b=Math.exp(-C*C/2);p.push(b),E===0?M+=b:E<m&&(M+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let x=this._sizeLods[s],P=3*x*(s>y-Rr?s-y+Rr:0),A=4*(this._cubeSize-x);qo(t,P,A,3*x,2*x),c.setRenderTarget(t),c.render(u,lh)}};bc=class extends on{constructor(e,t,i,s,r,a,o,c,l,h=Ir){if(h!==Ir&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ir&&(i=Ys),i===void 0&&h===zr&&(i=Br),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vm=new on,Fp=new bc(1,1),Gm=new mc,Wm=new hu,$m=new _c,Bp=[],zp=[],Hp=new Float32Array(16),Vp=new Float32Array(9),Gp=new Float32Array(4);fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hM(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);uM(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};dM=37297,fM=0;Xp=new ct;Yo=new U;bM=/^[ \t]*#include +<([\w\d./]+)>/gm;wM=new Map;TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NM=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xu(e),t.set(e,i)),i}},xu=class{constructor(e){this.id=NM++,this.code=e,this.usedTimes=0}};zM=0;yu=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=k1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$M=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;qM={[Ah]:Eh,[Ch]:Ph,[Rh]:Ih,[Ur]:Lh,[Eh]:Ah,[Ph]:Ch,[Ih]:Rh,[Lh]:Ur};Mu=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},JM={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(JM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new on,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:QM,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Xr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=new bu,m=t.getContextAttributes(),p=null,M=null,y=[],x=[],P=new Le,A=null,E=new Xt;E.viewport=new xt;let C=new Xt;C.viewport=new xt;let b=[E,C],S=new Mu,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let de=y[ie];return de===void 0&&(de=new Fa,y[ie]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ie){let de=y[ie];return de===void 0&&(de=new Fa,y[ie]=de),de.getGripSpace()},this.getHand=function(ie){let de=y[ie];return de===void 0&&(de=new Fa,y[ie]=de),de.getHandSpace()};function O(ie){let de=x.indexOf(ie.inputSource);if(de===-1)return;let Be=y[de];Be!==void 0&&(Be.update(ie.inputSource,ie.frame,l||a),Be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let ie=0;ie<y.length;ie++){let de=x[ie];de!==null&&(x[ie]=null,y[ie].disconnect(de))}I=null,W=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Hi(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Be=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?zr:Ir,Be=m.stencil?Br:Ys);let me={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Hi(d.textureWidth,d.textureHeight,{format:Xn,type:zi,depthTexture:new bc(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(ie){for(let de=0;de<ie.removed.length;de++){let Be=ie.removed[de],Q=x.indexOf(Be);Q>=0&&(x[Q]=null,y[Q].disconnect(Be))}for(let de=0;de<ie.added.length;de++){let Be=ie.added[de],Q=x.indexOf(Be);if(Q===-1){for(let ge=0;ge<y.length;ge++)if(ge>=x.length){x.push(Be),Q=ge;break}else if(x[ge]===null){x[ge]=Be,Q=ge;break}if(Q===-1)break}let me=y[Q];me&&me.connect(Be)}}let D=new U,J=new U;function B(ie,de,Be){D.setFromMatrixPosition(de.matrixWorld),J.setFromMatrixPosition(Be.matrixWorld);let Q=D.distanceTo(J),me=de.projectionMatrix.elements,ge=Be.projectionMatrix.elements,ve=me[14]/(me[10]-1),Ee=me[14]/(me[10]+1),$=(me[9]+1)/me[5],ae=(me[9]-1)/me[5],N=(me[8]-1)/me[0],Me=(ge[8]+1)/ge[0],ne=ve*N,be=ve*Me,fe=Q/(-N+Me),Ve=fe*-N;if(de.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ve),ie.translateZ(fe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),me[10]===-1)ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let le=ve+fe,L=Ee+fe,T=ne-Ve,V=be+(Q-Ve),ee=$*Ee/L*le,ce=ae*Ee/L*le;ie.projectionMatrix.makePerspective(T,V,ee,ce,le,L),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function se(ie,de){de===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(de.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let de=ie.near,Be=ie.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(Be=v.depthFar)),S.near=C.near=E.near=de,S.far=C.far=E.far=Be,(I!==S.near||W!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,W=S.far),E.layers.mask=ie.layers.mask|2,C.layers.mask=ie.layers.mask|4,S.layers.mask=E.layers.mask|C.layers.mask;let Q=ie.parent,me=S.cameras;se(S,Q);for(let ge=0;ge<me.length;ge++)se(me[ge],Q);me.length===2?B(S,E,C):S.projectionMatrix.copy(E.projectionMatrix),pe(ie,S,Q)};function pe(ie,de,Be){Be===null?ie.matrix.copy(de.matrixWorld):(ie.matrix.copy(Be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(de.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Gr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ie){c=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Se=null;function Xe(ie,de){if(h=de.getViewerPose(l||a),g=de,h!==null){let Be=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Q=!1;Be.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let ge=0;ge<Be.length;ge++){let ve=Be[ge],Ee=null;if(f!==null)Ee=f.getViewport(ve);else{let ae=u.getViewSubImage(d,ve);Ee=ae.viewport,ge===0&&(e.setRenderTargetTextures(M,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(M))}let $=b[ge];$===void 0&&($=new Xt,$.layers.enable(ge),$.viewport=new xt,b[ge]=$),$.matrix.fromArray(ve.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ve.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),ge===0&&(S.matrix.copy($.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push($)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")){let ge=u.getDepthInformation(Be[0]);ge&&ge.isValid&&ge.texture&&v.init(e,ge,s.renderState)}}for(let Be=0;Be<y.length;Be++){let Q=x[Be],me=y[Be];Q!==null&&me!==void 0&&me.update(Q,de,l||a)}Se&&Se(ie,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let et=new Hm;et.setAnimationLoop(Xe),this.setAnimationLoop=function(ie){Se=ie},this.dispose=function(){}}},Gs=new li,tb=new st;wc=class{constructor(e={}){let{canvas:t=ov(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=ps,this.toneMappingExposure=1;let x=this,P=!1,A=0,E=0,C=null,b=-1,S=null,I=new xt,W=new xt,O=null,G=new qe(0),Z=0,D=t.width,J=t.height,B=1,se=null,pe=null,Se=new xt(0,0,D,J),Xe=new xt(0,0,D,J),et=!1,ie=new $a,de=!1,Be=!1,Q=new st,me=new st,ge=new U,ve=new xt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function ae(){return C===null?B:1}let N=i;function Me(R,F){return t.getContext(R,F)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",z,!1),t.addEventListener("webglcontextrestored",q,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){let F="webgl2";if(N=Me(F,R),N===null)throw Me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ne,be,fe,Ve,le,L,T,V,ee,ce,te,ze,Te,Re,tt,ue,He,Ye,Ze,Y,he,xe,Ce,k;function re(){ne=new y_(N),ne.init(),xe=new jM(N,ne),be=new f_(N,ne,e,xe),fe=new YM(N,ne),be.reverseDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),Ve=new b_(N),le=new kM,L=new KM(N,ne,fe,le,be,xe,Ve),T=new m_(x),V=new x_(x),ee=new Rv(N),Ce=new u_(N,ee),ce=new __(N,ee,Ve,Ce),te=new S_(N,ce,ee,Ve),Ze=new w_(N,be,L),ue=new p_(le),ze=new DM(x,T,V,ne,be,Ce,ue),Te=new nb(x,le),Re=new OM,tt=new GM(ne),Ye=new h_(x,T,V,fe,te,f,c),He=new XM(x,te,be),k=new ib(N,Ve,be,fe),Y=new d_(N,ne,Ve),he=new M_(N,ne,Ve),Ve.programs=ze.programs,x.capabilities=be,x.extensions=ne,x.properties=le,x.renderLists=Re,x.shadowMap=He,x.state=fe,x.info=Ve}re();let X=new wu(x,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(D,J,!1))},this.getSize=function(R){return R.set(D,J)},this.setSize=function(R,F,K=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,J=F,t.width=Math.floor(R*B),t.height=Math.floor(F*B),K===!0&&(t.style.width=R+"px",t.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(D*B,J*B).floor()},this.setDrawingBufferSize=function(R,F,K){D=R,J=F,B=K,t.width=Math.floor(R*K),t.height=Math.floor(F*K),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,F,K,j){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,F,K,j),fe.viewport(I.copy(Se).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(Xe)},this.setScissor=function(R,F,K,j){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,F,K,j),fe.scissor(W.copy(Xe).multiplyScalar(B).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){fe.setScissorTest(et=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){pe=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(R=!0,F=!0,K=!0){let j=0;if(R){let H=!1;if(C!==null){let Ae=C.texture.format;H=Ae===td||Ae===ed||Ae===Qu}if(H){let Ae=C.texture.type,ke=Ae===zi||Ae===Ys||Ae===Va||Ae===Br||Ae===Ku||Ae===ju,Ge=Ye.getClearColor(),$e=Ye.getClearAlpha(),Pe=Ge.r,ye=Ge.g,Ie=Ge.b;ke?(g[0]=Pe,g[1]=ye,g[2]=Ie,g[3]=$e,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Pe,v[1]=ye,v[2]=Ie,v[3]=$e,N.clearBufferiv(N.COLOR,0,v))}else j|=N.COLOR_BUFFER_BIT}F&&(j|=N.DEPTH_BUFFER_BIT),K&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",z,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Re.dispose(),tt.dispose(),le.dispose(),T.dispose(),V.dispose(),te.dispose(),Ce.dispose(),k.dispose(),ze.dispose(),X.dispose(),X.removeEventListener("sessionstart",mn),X.removeEventListener("sessionend",wi),Gn.stop()};function z(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=Ve.autoReset,F=He.enabled,K=He.autoUpdate,j=He.needsUpdate,H=He.type;re(),Ve.autoReset=R,He.enabled=F,He.autoUpdate=K,He.needsUpdate=j,He.type=H}function oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function we(R){let F=R.target;F.removeEventListener("dispose",we),Je(F)}function Je(R){gt(R),le.remove(R)}function gt(R){let F=le.get(R).programs;F!==void 0&&(F.forEach(function(K){ze.releaseProgram(K)}),R.isShaderMaterial&&ze.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,K,j,H,Ae){F===null&&(F=Ee);let ke=H.isMesh&&H.matrixWorld.determinant()<0,Ge=mo(R,F,K,j,H);fe.setMaterial(j,ke);let $e=K.index,Pe=1;if(j.wireframe===!0){if($e=ce.getWireframeAttribute(K),$e===void 0)return;Pe=2}let ye=K.drawRange,Ie=K.attributes.position,Ue=ye.start*Pe,Ke=(ye.start+ye.count)*Pe;Ae!==null&&(Ue=Math.max(Ue,Ae.start*Pe),Ke=Math.min(Ke,(Ae.start+Ae.count)*Pe)),$e!==null?(Ue=Math.max(Ue,0),Ke=Math.min(Ke,$e.count)):Ie!=null&&(Ue=Math.max(Ue,0),Ke=Math.min(Ke,Ie.count));let Oe=Ke-Ue;if(Oe<0||Oe===1/0)return;Ce.setup(H,j,Ge,K,$e);let wt,Qe=Y;if($e!==null&&(wt=ee.get($e),Qe=he,Qe.setIndex(wt)),H.isMesh)j.wireframe===!0?(fe.setLineWidth(j.wireframeLinewidth*ae()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(H.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),fe.setLineWidth(Ne*ae()),H.isLineSegments?Qe.setMode(N.LINES):H.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else H.isPoints?Qe.setMode(N.POINTS):H.isSprite&&Qe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Qe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Qe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ne=H._multiDrawStarts,_t=H._multiDrawCounts,je=H._multiDrawCount,St=$e?ee.get($e).bytesPerElement:1,Et=le.get(j).currentProgram.getUniforms();for(let vt=0;vt<je;vt++)Et.setValue(N,"_gl_DrawID",vt),Qe.render(Ne[vt]/St,_t[vt])}else if(H.isInstancedMesh)Qe.renderInstances(Ue,Oe,H.count);else if(K.isInstancedBufferGeometry){let Ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,_t=Math.min(K.instanceCount,Ne);Qe.renderInstances(Ue,Oe,_t)}else Qe.render(Ue,Oe)};function Fe(R,F,K){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,cr(R,F,K),R.side=xi,R.needsUpdate=!0,cr(R,F,K),R.side=Kt):cr(R,F,K)}this.compile=function(R,F,K=null){K===null&&(K=R),p=tt.get(K),p.init(F),y.push(p),K.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==K&&R.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let j=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ae=H.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){let Ge=Ae[ke];Fe(Ge,K,H),j.add(Ge)}else Fe(Ae,K,H),j.add(Ae)}),y.pop(),p=null,j},this.compileAsync=function(R,F,K=null){let j=this.compile(R,F,K);return new Promise(H=>{function Ae(){if(j.forEach(function(ke){le.get(ke).currentProgram.isReady()&&j.delete(ke)}),j.size===0){H(R);return}setTimeout(Ae,10)}ne.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ct=null;function Mt(R){Ct&&Ct(R)}function mn(){Gn.stop()}function wi(){Gn.start()}let Gn=new Hm;Gn.setAnimationLoop(Mt),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(R){Ct=R,X.setAnimationLoop(R),R===null?Gn.stop():Gn.start()},X.addEventListener("sessionstart",mn),X.addEventListener("sessionend",wi),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,F,C),p=tt.get(R,y.length),p.init(F),y.push(p),me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ie.setFromProjectionMatrix(me),Be=this.localClippingEnabled,de=ue.init(this.clippingPlanes,Be),m=Re.get(R,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){let Ae=x.xr.getDepthSensingMesh();Ae!==null&&ar(Ae,F,-1/0,x.sortObjects)}ar(R,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(se,pe),$=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$&&Ye.addToRenderList(m,R),this.info.render.frame++,de===!0&&ue.beginShadows();let K=p.state.shadowsArray;He.render(K,R,F),de===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,H=m.transmissive;if(p.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(H.length>0)for(let ke=0,Ge=Ae.length;ke<Ge;ke++){let $e=Ae[ke];po(j,H,R,$e)}$&&Ye.render(R);for(let ke=0,Ge=Ae.length;ke<Ge;ke++){let $e=Ae[ke];di(m,R,$e,$e.viewport)}}else H.length>0&&po(j,H,R,F),$&&Ye.render(R),di(m,R,F);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,F),Ce.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],de===!0&&ue.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ar(R,F,K,j){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){j&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let ke=te.update(R),Ge=R.material;Ge.visible&&m.push(R,ke,Ge,K,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){let ke=te.update(R),Ge=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ve.copy(ke.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(Ge)){let $e=ke.groups;for(let Pe=0,ye=$e.length;Pe<ye;Pe++){let Ie=$e[Pe],Ue=Ge[Ie.materialIndex];Ue&&Ue.visible&&m.push(R,ke,Ue,K,ve.z,Ie)}}else Ge.visible&&m.push(R,ke,Ge,K,ve.z,null)}}let Ae=R.children;for(let ke=0,Ge=Ae.length;ke<Ge;ke++)ar(Ae[ke],F,K,j)}function di(R,F,K,j){let H=R.opaque,Ae=R.transmissive,ke=R.transparent;p.setupLightsView(K),de===!0&&ue.setGlobalState(x.clippingPlanes,K),j&&fe.viewport(I.copy(j)),H.length>0&&or(H,F,K),Ae.length>0&&or(Ae,F,K),ke.length>0&&or(ke,F,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function po(R,F,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Hi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?io:zi,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[j.id],ke=j.viewport||I;Ae.setSize(ke.z,ke.w);let Ge=x.getRenderTarget();x.setRenderTarget(Ae),x.getClearColor(G),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),$&&Ye.render(K);let $e=x.toneMapping;x.toneMapping=ps;let Pe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),de===!0&&ue.setGlobalState(x.clippingPlanes,j),or(R,K,j),L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ie=0,Ue=F.length;Ie<Ue;Ie++){let Ke=F[Ie],Oe=Ke.object,wt=Ke.geometry,Qe=Ke.material,Ne=Ke.group;if(Qe.side===Kt&&Oe.layers.test(j.layers)){let _t=Qe.side;Qe.side=In,Qe.needsUpdate=!0,pa(Oe,K,j,wt,Qe,Ne),Qe.side=_t,Qe.needsUpdate=!0,ye=!0}}ye===!0&&(L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae))}x.setRenderTarget(Ge),x.setClearColor(G,Z),Pe!==void 0&&(j.viewport=Pe),x.toneMapping=$e}function or(R,F,K){let j=F.isScene===!0?F.overrideMaterial:null;for(let H=0,Ae=R.length;H<Ae;H++){let ke=R[H],Ge=ke.object,$e=ke.geometry,Pe=j===null?ke.material:j,ye=ke.group;Ge.layers.test(K.layers)&&pa(Ge,F,K,$e,Pe,ye)}}function pa(R,F,K,j,H,Ae){R.onBeforeRender(x,F,K,j,H,Ae),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(x,F,K,j,R,Ae),H.transparent===!0&&H.side===Kt&&H.forceSinglePass===!1?(H.side=In,H.needsUpdate=!0,x.renderBufferDirect(K,F,j,H,R,Ae),H.side=xi,H.needsUpdate=!0,x.renderBufferDirect(K,F,j,H,R,Ae),H.side=Kt):x.renderBufferDirect(K,F,j,H,R,Ae),R.onAfterRender(x,F,K,j,H,Ae)}function cr(R,F,K){F.isScene!==!0&&(F=Ee);let j=le.get(R),H=p.state.lights,Ae=p.state.shadowsArray,ke=H.state.version,Ge=ze.getParameters(R,H.state,Ae,F,K),$e=ze.getProgramCacheKey(Ge),Pe=j.programs;j.environment=R.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(R.isMeshStandardMaterial?V:T).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Pe===void 0&&(R.addEventListener("dispose",we),Pe=new Map,j.programs=Pe);let ye=Pe.get($e);if(ye!==void 0){if(j.currentProgram===ye&&j.lightsStateVersion===ke)return ga(R,Ge),ye}else Ge.uniforms=ze.getUniforms(R),R.onBeforeCompile(Ge,x),ye=ze.acquireProgram(Ge,$e),Pe.set($e,ye),j.uniforms=Ge.uniforms;let Ie=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=ue.uniform),ga(R,Ge),j.needsLights=va(R),j.lightsStateVersion=ke,j.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.directionalShadowMap.value=H.state.directionalShadowMap,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotShadowMap.value=H.state.spotShadowMap,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMap.value=H.state.pointShadowMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=ye,j.uniformsList=null,ye}function ma(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=kr.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function ga(R,F){let K=le.get(R);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function mo(R,F,K,j,H){F.isScene!==!0&&(F=Ee),L.resetTextureUnits();let Ae=F.fog,ke=j.isMeshStandardMaterial?F.environment:null,Ge=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:yn,$e=(j.isMeshStandardMaterial?V:T).get(j.envMap||ke),Pe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ye=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ie=!!K.morphAttributes.position,Ue=!!K.morphAttributes.normal,Ke=!!K.morphAttributes.color,Oe=ps;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=x.toneMapping);let wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Qe=wt!==void 0?wt.length:0,Ne=le.get(j),_t=p.state.lights;if(de===!0&&(Be===!0||R!==S)){let Yt=R===S&&j.id===b;ue.setState(j,R,Yt)}let je=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==_t.state.version||Ne.outputColorSpace!==Ge||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==$e||j.fog===!0&&Ne.fog!==Ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==Pe||Ne.vertexTangents!==ye||Ne.morphTargets!==Ie||Ne.morphNormals!==Ue||Ne.morphColors!==Ke||Ne.toneMapping!==Oe||Ne.morphTargetsCount!==Qe)&&(je=!0):(je=!0,Ne.__version=j.version);let St=Ne.currentProgram;je===!0&&(St=cr(j,F,H));let Et=!1,vt=!1,Vt=!1,mt=St.getUniforms(),hn=Ne.uniforms;if(fe.useProgram(St.program)&&(Et=!0,vt=!0,Vt=!0),j.id!==b&&(b=j.id,vt=!0),Et||S!==R){fe.buffers.depth.getReversed()?(Q.copy(R.projectionMatrix),lv(Q),hv(Q),mt.setValue(N,"projectionMatrix",Q)):mt.setValue(N,"projectionMatrix",R.projectionMatrix),mt.setValue(N,"viewMatrix",R.matrixWorldInverse);let Zt=mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,ge.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&mt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&mt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,vt=!0,Vt=!0)}if(H.isSkinnedMesh){mt.setOptional(N,H,"bindMatrix"),mt.setOptional(N,H,"bindMatrixInverse");let Yt=H.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),mt.setValue(N,"boneTexture",Yt.boneTexture,L))}H.isBatchedMesh&&(mt.setOptional(N,H,"batchingTexture"),mt.setValue(N,"batchingTexture",H._matricesTexture,L),mt.setOptional(N,H,"batchingIdTexture"),mt.setValue(N,"batchingIdTexture",H._indirectTexture,L),mt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(N,"batchingColorTexture",H._colorsTexture,L));let En=K.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Ze.update(H,K,St),(vt||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,mt.setValue(N,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(hn.envMap.value=$e,hn.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),vt&&(mt.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&lr(hn,Vt),Ae&&j.fog===!0&&Te.refreshFogUniforms(hn,Ae),Te.refreshMaterialUniforms(hn,j,B,J,p.state.transmissionRenderTarget[R.id]),kr.upload(N,ma(Ne),hn,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(kr.upload(N,ma(Ne),hn,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&mt.setValue(N,"center",H.center),mt.setValue(N,"modelViewMatrix",H.modelViewMatrix),mt.setValue(N,"normalMatrix",H.normalMatrix),mt.setValue(N,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Yt=j.uniformsGroups;for(let Zt=0,Wn=Yt.length;Zt<Wn;Zt++){let go=Yt[Zt];k.update(go,St),k.bind(go,St)}}return St}function lr(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function va(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,F,K){le.get(R.texture).__webglTexture=F,le.get(R.depthTexture).__webglTexture=K;let j=le.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,F){let K=le.get(R);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,K=0){C=R,A=F,E=K;let j=!0,H=null,Ae=!1,ke=!1;if(R){let $e=le.get(R);if($e.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if($e.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if($e.__hasExternalTextures)L.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ie=R.depthTexture;if($e.__boundDepthTexture!==Ie){if(Ie!==null&&le.has(Ie)&&(R.width!==Ie.image.width||R.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let Pe=R.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ke=!0);let ye=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ye[F])?H=ye[F][K]:H=ye[F],Ae=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?H=le.get(R).__webglMultisampledFramebuffer:Array.isArray(ye)?H=ye[K]:H=ye,I.copy(R.viewport),W.copy(R.scissor),O=R.scissorTest}else I.copy(Se).multiplyScalar(B).floor(),W.copy(Xe).multiplyScalar(B).floor(),O=et;if(fe.bindFramebuffer(N.FRAMEBUFFER,H)&&j&&fe.drawBuffers(R,H),fe.viewport(I),fe.scissor(W),fe.setScissorTest(O),Ae){let $e=le.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,$e.__webglTexture,K)}else if(ke){let $e=le.get(R.texture),Pe=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.__webglTexture,K||0,Pe)}b=-1},this.readRenderTargetPixels=function(R,F,K,j,H,Ae,ke){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ge=Ge[ke]),Ge){fe.bindFramebuffer(N.FRAMEBUFFER,Ge);try{let $e=R.texture,Pe=$e.format,ye=$e.type;if(!be.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-j&&K>=0&&K<=R.height-H&&N.readPixels(F,K,j,H,xe.convert(Pe),xe.convert(ye),Ae)}finally{let $e=C!==null?le.get(C).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,F,K,j,H,Ae,ke){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ge=Ge[ke]),Ge){let $e=R.texture,Pe=$e.format,ye=$e.type;if(!be.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=R.width-j&&K>=0&&K<=R.height-H){fe.bindFramebuffer(N.FRAMEBUFFER,Ge);let Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),N.readPixels(F,K,j,H,xe.convert(Pe),xe.convert(ye),0);let Ue=C!==null?le.get(C).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ue);let Ke=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cv(N,Ke,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.deleteBuffer(Ie),N.deleteSync(Ke),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,F=null,K=0){R.isTexture!==!0&&(Da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,R=arguments[1]);let j=Math.pow(2,-K),H=Math.floor(R.image.width*j),Ae=Math.floor(R.image.height*j),ke=F!==null?F.x:0,Ge=F!==null?F.y:0;L.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,ke,Ge,H,Ae),fe.unbindTexture()},this.copyTextureToTexture=function(R,F,K=null,j=null,H=0){R.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],F=arguments[2],H=arguments[3]||0,K=null);let Ae,ke,Ge,$e,Pe,ye,Ie,Ue,Ke,Oe=R.isCompressedTexture?R.mipmaps[H]:R.image;K!==null?(Ae=K.max.x-K.min.x,ke=K.max.y-K.min.y,Ge=K.isBox3?K.max.z-K.min.z:1,$e=K.min.x,Pe=K.min.y,ye=K.isBox3?K.min.z:0):(Ae=Oe.width,ke=Oe.height,Ge=Oe.depth||1,$e=0,Pe=0,ye=0),j!==null?(Ie=j.x,Ue=j.y,Ke=j.z):(Ie=0,Ue=0,Ke=0);let wt=xe.convert(F.format),Qe=xe.convert(F.type),Ne;F.isData3DTexture?(L.setTexture3D(F,0),Ne=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),Ne=N.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let _t=N.getParameter(N.UNPACK_ROW_LENGTH),je=N.getParameter(N.UNPACK_IMAGE_HEIGHT),St=N.getParameter(N.UNPACK_SKIP_PIXELS),Et=N.getParameter(N.UNPACK_SKIP_ROWS),vt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ye);let Vt=R.isDataArrayTexture||R.isData3DTexture,mt=F.isDataArrayTexture||F.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let hn=le.get(R),En=le.get(F),Yt=le.get(hn.__renderTarget),Zt=le.get(En.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Yt.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Wn=0;Wn<Ge;Wn++)Vt&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,le.get(R).__webglTexture,H,ye+Wn),R.isDepthTexture?(mt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,le.get(F).__webglTexture,H,Ke+Wn),N.blitFramebuffer($e,Pe,Ae,ke,Ie,Ue,Ae,ke,N.DEPTH_BUFFER_BIT,N.NEAREST)):mt?N.copyTexSubImage3D(Ne,H,Ie,Ue,Ke+Wn,$e,Pe,Ae,ke):N.copyTexSubImage2D(Ne,H,Ie,Ue,Ke+Wn,$e,Pe,Ae,ke);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mt?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ne,H,Ie,Ue,Ke,Ae,ke,Ge,wt,Qe,Oe.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,H,Ie,Ue,Ke,Ae,ke,Ge,wt,Oe.data):N.texSubImage3D(Ne,H,Ie,Ue,Ke,Ae,ke,Ge,wt,Qe,Oe):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Ie,Ue,Ae,ke,wt,Qe,Oe.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Ie,Ue,Oe.width,Oe.height,wt,Oe.data):N.texSubImage2D(N.TEXTURE_2D,H,Ie,Ue,Ae,ke,wt,Qe,Oe);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),N.pixelStorei(N.UNPACK_SKIP_PIXELS,St),N.pixelStorei(N.UNPACK_SKIP_ROWS,Et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,vt),H===0&&F.generateMipmaps&&N.generateMipmap(Ne),fe.unbindTexture()},this.copyTextureToTexture3D=function(R,F,K=null,j=null,H=0){return R.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,R=arguments[2],F=arguments[3],H=arguments[4]||0),Da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,F,K,j,H)},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,fe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}},Sc=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new U,qa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nm=new U,im=new xt,sm=new xt,sb=new U,rm=new st,Zo=new U,mh=new Bn,am=new st,gh=new Wr,Tc=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rp,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(s),e.ray.intersectsSphere(mh)!==!1&&(am.copy(s).invert(),gh.copy(e.ray).applyMatrix4(am),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===N1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;im.fromBufferAttribute(s.attributes.skinIndex,e),sm.fromBufferAttribute(s.attributes.skinWeight,e),nm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=sm.getComponent(r);if(a!==0){let o=im.getComponent(r);rm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(sb.copy(nm).applyMatrix4(rm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ya=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ac=class extends on{constructor(e=null,t=1,i=1,s,r,a,o,c,l=xn,h=xn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},om=new st,rb=new st,Ec=class n{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:rb;om.multiplyMatrices(o,t[r]),om.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ac(t,e,e,Xn,oi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ya),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Zs=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new st,cm=new st,Ko=[],lm=new Yn,ab=new st,La=new dt,Pa=new Bn,Cc=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ab)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),lm.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Pa.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),cm.multiplyMatrices(i,Er),La.matrixWorld=cm,La.raycast(e,Ko);for(let a=0,o=Ko.length;a<o;a++){let c=Ko[a];c.instanceId=r,c.object=this,t.push(c)}Ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ac(new Float32Array(s*this.count),s,this.count,Ju,oi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Ks=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rc=new U,Lc=new U,hm=new st,Ia=new Wr,jo=new Bn,vh=new U,um=new U,qr=class extends Ut{constructor(e=new Dt,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Rc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Rc.distanceTo(Lc);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;hm.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(hm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),M=h.getX(v+1),y=Jo(this,e,Ia,c,p,M);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=Jo(this,e,Ia,c,v,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=Jo(this,e,Ia,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Jo(this,e,Ia,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};dm=new U,fm=new U,Yr=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)dm.fromBufferAttribute(t,s),fm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dm.distanceTo(fm);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pc=class extends qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Za=class extends Nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pm=new st,Su=new Wr,Qo=new Bn,ec=new U,Ic=class extends Ut{constructor(e=new Dt,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;pm.copy(s).invert(),Su.copy(e.ray).applyMatrix4(pm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);ec.fromBufferAttribute(u,m),mm(ec,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)ec.fromBufferAttribute(u,g),mm(ec,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Zr=class extends on{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Le:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,s=[],r=[],a=[],o=new U,c=new st;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(an(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ka=class extends Kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tu=class extends Ka{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};tc=new U,xh=new rd,yh=new rd,_h=new rd,Au=class extends Kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(tc.subVectors(s[0],s[1]).add(s[0]),l=tc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(tc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),xh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),yh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),_h.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),yh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),_h.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(xh.calc(c),yh.calc(c),_h.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Nc=class extends Kn{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends Kn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y),za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dc=class extends Kn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends Kn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Kn{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends Kn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y),Ba(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(gm(o,c.x,l.x,h.x,u.x),gm(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:Tu,CatmullRomCurve3:Au,CubicBezierCurve:Nc,CubicBezierCurve3:Eu,EllipseCurve:Ka,LineCurve:Dc,LineCurve3:Cu,QuadraticBezierCurve:kc,QuadraticBezierCurve3:Ru,SplineCurve:Uc}),Pu=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this}},Oc=class extends Pu{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Dc(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new kc(this.currentPoint.clone(),new Le(e,t),new Le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Nc(this.currentPoint.clone(),new Le(e,t),new Le(i,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Uc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Ka(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kr=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new Le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xs=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function M(){let x=new U,P=new U,A=0,E=(t-e)/i;for(let C=0;C<=r;C++){let b=[],S=C/r,I=S*(t-e)+e;for(let W=0;W<=s;W++){let O=W/s,G=O*c+o,Z=Math.sin(G),D=Math.cos(G);P.x=I*Z,P.y=-S*i+m,P.z=I*D,u.push(P.x,P.y,P.z),x.set(Z,E,D).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-S),b.push(g++)}v.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let S=v[b][C],I=v[b+1][C],W=v[b+1][C+1],O=v[b][C+1];(e>0||b!==0)&&(h.push(S,I,O),A+=3),(t>0||b!==r-1)&&(h.push(I,W,O),A+=3)}l.addGroup(p,A,0),p+=A}function y(x){let P=g,A=new Le,E=new U,C=0,b=x===!0?e:t,S=x===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let I=g;for(let W=0;W<=s;W++){let G=W/s*c+o,Z=Math.cos(G),D=Math.sin(G);E.x=b*D,E.y=m*S,E.z=b*Z,u.push(E.x,E.y,E.z),d.push(0,S,0),A.x=Z*.5+.5,A.y=D*.5*S+.5,f.push(A.x,A.y),g++}for(let W=0;W<s;W++){let O=P+W,G=I+W;x===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nc=new U,ic=new U,Mh=new U,sc=new us,Fc=class extends Dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Nr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:m,c:p}=sc;if(v.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),sc.getNormal(Mh),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let y=(M+1)%3,x=u[M],P=u[y],A=sc[h[M]],E=sc[h[y]],C=`${x}_${P}`,b=`${P}_${x}`;b in d&&d[b]?(Mh.dot(d[b].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(E.x,E.y,E.z)),d[b]=null):C in d||(d[C]={index0:l[M],index1:l[y],normal:Mh.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:m}=d[g];nc.fromBufferAttribute(o,v),ic.fromBufferAttribute(o,m),f.push(nc.x,nc.y,nc.z),f.push(ic.x,ic.y,ic.z)}this.setAttribute("position",new ut(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ys=class extends Oc{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Oc().fromJSON(s))}return this}},pb={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Xm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(i&&(r=yb(n,e,r,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return ja(r,a,t,o,c,f,0),a}};ms=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];xm(e),ym(i,e);let a=e.length;t.forEach(xm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ym(i,t[c]);let o=pb.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};eo=class n extends Dt{constructor(e=new ys([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Pb,y,x=!1,P,A,E,C;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,P=p.computeFrenetFrames(h,!1),A=new U,E=new U,C=new U),d||(m=0,f=0,g=0,v=0);let b=o.extractPoints(l),S=b.shape,I=b.holes;if(!ms.isClockWise(S)){S=S.reverse();for(let $=0,ae=I.length;$<ae;$++){let N=I[$];ms.isClockWise(N)&&(I[$]=N.reverse())}}let O=ms.triangulateShape(S,I),G=S;for(let $=0,ae=I.length;$<ae;$++){let N=I[$];S=S.concat(N)}function Z($,ae,N){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ae,N)}let D=S.length,J=O.length;function B($,ae,N){let Me,ne,be,fe=$.x-ae.x,Ve=$.y-ae.y,le=N.x-$.x,L=N.y-$.y,T=fe*fe+Ve*Ve,V=fe*L-Ve*le;if(Math.abs(V)>Number.EPSILON){let ee=Math.sqrt(T),ce=Math.sqrt(le*le+L*L),te=ae.x-Ve/ee,ze=ae.y+fe/ee,Te=N.x-L/ce,Re=N.y+le/ce,tt=((Te-te)*L-(Re-ze)*le)/(fe*L-Ve*le);Me=te+fe*tt-$.x,ne=ze+Ve*tt-$.y;let ue=Me*Me+ne*ne;if(ue<=2)return new Le(Me,ne);be=Math.sqrt(ue/2)}else{let ee=!1;fe>Number.EPSILON?le>Number.EPSILON&&(ee=!0):fe<-Number.EPSILON?le<-Number.EPSILON&&(ee=!0):Math.sign(Ve)===Math.sign(L)&&(ee=!0),ee?(Me=-Ve,ne=fe,be=Math.sqrt(T)):(Me=fe,ne=Ve,be=Math.sqrt(T/2))}return new Le(Me/be,ne/be)}let se=[];for(let $=0,ae=G.length,N=ae-1,Me=$+1;$<ae;$++,N++,Me++)N===ae&&(N=0),Me===ae&&(Me=0),se[$]=B(G[$],G[N],G[Me]);let pe=[],Se,Xe=se.concat();for(let $=0,ae=I.length;$<ae;$++){let N=I[$];Se=[];for(let Me=0,ne=N.length,be=ne-1,fe=Me+1;Me<ne;Me++,be++,fe++)be===ne&&(be=0),fe===ne&&(fe=0),Se[Me]=B(N[Me],N[be],N[fe]);pe.push(Se),Xe=Xe.concat(Se)}for(let $=0;$<m;$++){let ae=$/m,N=f*Math.cos(ae*Math.PI/2),Me=g*Math.sin(ae*Math.PI/2)+v;for(let ne=0,be=G.length;ne<be;ne++){let fe=Z(G[ne],se[ne],Me);Q(fe.x,fe.y,-N)}for(let ne=0,be=I.length;ne<be;ne++){let fe=I[ne];Se=pe[ne];for(let Ve=0,le=fe.length;Ve<le;Ve++){let L=Z(fe[Ve],Se[Ve],Me);Q(L.x,L.y,-N)}}}let et=g+v;for(let $=0;$<D;$++){let ae=d?Z(S[$],Xe[$],et):S[$];x?(E.copy(P.normals[0]).multiplyScalar(ae.x),A.copy(P.binormals[0]).multiplyScalar(ae.y),C.copy(y[0]).add(E).add(A),Q(C.x,C.y,C.z)):Q(ae.x,ae.y,0)}for(let $=1;$<=h;$++)for(let ae=0;ae<D;ae++){let N=d?Z(S[ae],Xe[ae],et):S[ae];x?(E.copy(P.normals[$]).multiplyScalar(N.x),A.copy(P.binormals[$]).multiplyScalar(N.y),C.copy(y[$]).add(E).add(A),Q(C.x,C.y,C.z)):Q(N.x,N.y,u/h*$)}for(let $=m-1;$>=0;$--){let ae=$/m,N=f*Math.cos(ae*Math.PI/2),Me=g*Math.sin(ae*Math.PI/2)+v;for(let ne=0,be=G.length;ne<be;ne++){let fe=Z(G[ne],se[ne],Me);Q(fe.x,fe.y,u+N)}for(let ne=0,be=I.length;ne<be;ne++){let fe=I[ne];Se=pe[ne];for(let Ve=0,le=fe.length;Ve<le;Ve++){let L=Z(fe[Ve],Se[Ve],Me);x?Q(L.x,L.y+y[h-1].y,y[h-1].x+N):Q(L.x,L.y,u+N)}}}ie(),de();function ie(){let $=s.length/3;if(d){let ae=0,N=D*ae;for(let Me=0;Me<J;Me++){let ne=O[Me];me(ne[2]+N,ne[1]+N,ne[0]+N)}ae=h+m*2,N=D*ae;for(let Me=0;Me<J;Me++){let ne=O[Me];me(ne[0]+N,ne[1]+N,ne[2]+N)}}else{for(let ae=0;ae<J;ae++){let N=O[ae];me(N[2],N[1],N[0])}for(let ae=0;ae<J;ae++){let N=O[ae];me(N[0]+D*h,N[1]+D*h,N[2]+D*h)}}i.addGroup($,s.length/3-$,0)}function de(){let $=s.length/3,ae=0;Be(G,ae),ae+=G.length;for(let N=0,Me=I.length;N<Me;N++){let ne=I[N];Be(ne,ae),ae+=ne.length}i.addGroup($,s.length/3-$,1)}function Be($,ae){let N=$.length;for(;--N>=0;){let Me=N,ne=N-1;ne<0&&(ne=$.length-1);for(let be=0,fe=h+m*2;be<fe;be++){let Ve=D*be,le=D*(be+1),L=ae+Me+Ve,T=ae+ne+Ve,V=ae+ne+le,ee=ae+Me+le;ge(L,T,V,ee)}}}function Q($,ae,N){c.push($),c.push(ae),c.push(N)}function me($,ae,N){ve($),ve(ae),ve(N);let Me=s.length/3,ne=M.generateTopUV(i,s,Me-3,Me-2,Me-1);Ee(ne[0]),Ee(ne[1]),Ee(ne[2])}function ge($,ae,N,Me){ve($),ve(ae),ve(Me),ve(ae),ve(N),ve(Me);let ne=s.length/3,be=M.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);Ee(be[0]),Ee(be[1]),Ee(be[3]),Ee(be[1]),Ee(be[2]),Ee(be[3])}function ve($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function Ee($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ib(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lu[s.type]().fromJSON(s)),new n(i,e.options)}},Pb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Le(r,a),new Le(o,c),new Le(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Le(a,1-c),new Le(l,1-u),new Le(d,1-g),new Le(v,1-p)]:[new Le(o,1-c),new Le(h,1-u),new Le(f,1-g),new Le(m,1-p)]}};Bc=class n extends Dt{constructor(e=new ys([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;ms.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];ms.isClockWise(M)===!0&&(g[m]=M.reverse())}let v=ms.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){let M=v[m],y=M[0]+u,x=M[1]+u,P=M[2]+u;i.push(y,x,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Nb(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};zc=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],y=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-y),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let y=h[p][M+1],x=h[p][M],P=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(y,x,A),(p!==i-1||c<Math.PI)&&f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},jr=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vi=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Vi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Hc=class extends Nn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};_s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Du=class extends _s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ap,endingEnd:ap}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case op:r=e,o=2*t-i;break;case cp:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case op:a=e,c=2*i-t;break;case cp:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+M*a[l+P]+y*a[c+P]+x*a[u+P];return r}},ku=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Uu=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Du(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Db(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Vr;Ms=class extends jn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Hr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;Vc=class extends jn{};Vc.prototype.ValueTypeName="color";Gi=class extends jn{};Gi.prototype.ValueTypeName="number";Ou=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ci.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wi=class extends jn{InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;bs=class extends jn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Hr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;$i=class extends jn{};$i.prototype.ValueTypeName="vector";Gc=class{constructor(e="",t=-1,i=[],s=D1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Ob(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=kb(c);c=_m(c,1,h),l=_m(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,v){if(f.length!==0){let m=[],p=[];Zm(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let y=d[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new Gi(".morphTargetInfluence["+v+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";i($i,f+".position",d,"pos",s),i(Wi,f+".quaternion",d,"rot",s),i($i,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};ds={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Fb=new Fu,Xi=class{constructor(e){this.manager=e!==void 0?e:Fb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";Di={},Bu=class extends Error{constructor(e,t){super(e),this.response=t}},to=class extends Xi{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ds.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:i,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Di[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let A=0,E=h.length;A<E;A++){let C=h[A];C.onProgress&&C.onProgress(P)}p.enqueue(x),M()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Bu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ds.add(e,l);let h=Di[e];delete Di[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Di[e];if(h===void 0)throw this.manager.itemError(e),l;delete Di[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},zu=class extends Xi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ds.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ga("img");function c(){h(),ds.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}},Wc=class extends Xi{constructor(e){super(e)}load(e,t,i,s){let r=new on,a=new zu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Jr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$c=class extends Jr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bh=new st,Mm=new U,bm=new U,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bm),t.updateMatrixWorld(),bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hu=class extends no{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xc=class extends Jr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wm=new st,Na=new U,wh=new U,Vu=class extends no{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Na.setFromMatrixPosition(e.matrixWorld),i.position.copy(Na),wh.copy(i.position),wh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wh),i.updateMatrixWorld(),s.makeTranslation(-Na.x,-Na.y,-Na.z),wm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wm)}},Qr=class extends Jr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gu=class extends no{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qc=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ws=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yc=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ds.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ds.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ds.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(e,c),r.manager.itemStart(e)}},ad="\\[\\]\\.:\\/",Bb=new RegExp("["+ad+"]","g"),od="[^"+ad+"]",zb="[^"+ad.replace("\\.","")+"]",Hb=/((?:WC+[\/:])*)/.source.replace("WC",od),Vb=/(WCOD+)?/.source.replace("WCOD",zb),Gb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),Wb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),$b=new RegExp("^"+Hb+Vb+Gb+Wb+"$"),Xb=["material","materials","bones","map"],Wu=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bb,"")}static parseTrackName(e){let t=$b.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Wu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];AS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function ld(n,e){if(e===km)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===so||e===Kc){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===so)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Km=ji(()=>{ta()});function qb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Kb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),n.DefaultMaterial}function Js(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function qi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jb(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Jb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qb(n){let e,t=n.extensions&&n.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dd(t.attributes):e=n.indices+":"+dd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+dd(n.targets[i]);return e}function dd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Od(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function e2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function n2(n,e,t){let i=e.attributes,s=new Yn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){let h=Od(na[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Od(na[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function eg(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=Ud[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return pt.workingColorSpace!==yn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),qi(n,e),n2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jb(n,e.targets,t):n})}var el,ft,fd,pd,md,gd,vd,xd,yd,_d,Md,bd,wd,Sd,Td,Ad,Ed,Cd,Rd,Ld,tg,ro,jm,Pd,Id,Nd,Dd,tl,Yb,kd,Jn,na,Jm,Qm,hd,Ud,Ss,Zb,ud,t2,Fd,ng=ji(()=>{ta();Km();el=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ld(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ws.extractUrlBase(e);a=ws.resolveURL(l,this.path)}else a=ws.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new to(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tg){try{a[ft.KHR_BINARY_GLTF]=new Pd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new pd;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new Id(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new Nd;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new Dd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fd=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],yn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Qr(h),l.distance=u;break;case"spot":l=new Xc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},pd=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(e,t,i){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},gd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(o,o)}return Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Nt)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(o[0],o[1],o[2],yn),Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(o[0],o[1],o[2],yn),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Nt)),Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ed=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rd=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ld=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let v=new st,m=new U,p=new ci,M=new U(1,1,1),y=new Cc(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,v.compose(m,p,M));for(let x in c)if(x==="_COLOR_0"){let P=c[x];y.instanceColor=new Zs(P.array,P.itemSize,P.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Ut.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},tg="glTF",ro=12,jm={JSON:1313821514,BIN:5130562},Pd=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ro,r=new DataView(e,ro),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===jm.JSON){let l=new Uint8Array(e,ro+a,o);this.content=i.decode(l)}else if(c===jm.BIN){let l=ro+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Ud[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ud[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=na[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},o,l,yn,d)})})}},Nd=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Dd=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},tl=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,M=1-m,y=p-d+u;for(let x=0;x!==o;x++){let P=a[v+x+o],A=a[v+x+c]*h,E=a[g+x+o],C=a[g+x]*h;r[x]=M*P+y*A+m*E+p*C}return r}},Yb=new ci,kd=class extends tl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Yb.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jm={9728:xn,9729:Pn,9984:Yu,9985:Ua,9986:Cr,9987:vi},Qm={33071:Oi,33648:Ha,10497:qs},hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zb={CUBICSPLINE:void 0,LINEAR:Vr,STEP:Hr},ud={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};t2=new st,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new Wc(this.options.manager):this.textureLoader=new Yc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Js(r,o,s),qi(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ws.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=hd[s.type],o=na[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ft(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=hd[s.type],l=na[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(M);y||(v=new l(o,p*f,s.count*f/h),y=new Xa(v,f/h),t.cache.add(M,y)),m=new qa(y,c,d%f/h,g)}else o===null?v=new l(s.count*c):v=new l(o,d,s.count*c),m=new Ft(v,c,g);if(s.sparse!==void 0){let p=hd.SCALAR,M=na[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,P=new M(a[1],y,s.sparse.count*p),A=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=P.length;E<C;E++){let b=P[E];if(m.setX(b,A[E*c]),c>=2&&m.setY(b,A[E*c+1]),c>=3&&m.setZ(b,A[E*c+2]),c>=4&&m.setW(b,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Jm[d.magFilter]||Pn,h.minFilter=Jm[d.minFilter]||vi,h.wrapS=Qm[d.wrapS]||qs,h.wrapT=Qm[d.wrapT]||qs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xn&&h.minFilter!==Pn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new on(v);m.needsUpdate=!0,d(m)}),t.load(ws.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),qi(u,a),u.userData.mimeType=a.mimeType||e2(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Za,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Ks,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Vi}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],yn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kt);let h=r.alphaMode||ud.OPAQUE;if(h===ud.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ud.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==cn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==cn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==cn){let u=r.emissiveFactor;o.emissive=new qe().setRGB(u[0],u[1],u[2],yn)}return r.emissiveTexture!==void 0&&a!==cn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),qi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Js(s,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return eg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Qb(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=eg(new Dt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Kb(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,M=l[f];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Tc(v,M):new dt(v,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Jn.TRIANGLE_STRIP?p.geometry=ld(p.geometry,Kc):m.mode===Jn.TRIANGLE_FAN&&(p.geometry=ld(p.geometry,so));else if(m.mode===Jn.LINES)p=new Yr(v,M);else if(m.mode===Jn.LINE_STRIP)p=new qr(v,M);else if(m.mode===Jn.LINE_LOOP)p=new Pc(v,M);else if(m.mode===Jn.POINTS)p=new Ic(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),m.extensions&&Js(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Js(s,u[0],r),u[0];let d=new At;r.extensions&&Js(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(Om.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),qi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new st;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ec(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let M=0,y=d.length;M<y;M++){let x=d[M],P=f[M],A=g[M],E=v[M],C=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let b=i._createAnimationTracks(x,P,A,E,C);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new Gc(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,t2)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ya:l.length>1?h=new At:l.length===1?h=l[0]:h=new Ut,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),qi(h,r),r.extensions&&Js(i,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new At;i.name&&(r.name=s.createUniqueName(i.name)),qi(r,i),i.extensions&&Js(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof on)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ss[r.path]===Ss.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ss[r.path]){case Ss.weights:l=Gi;break;case Ss.rotation:l=Wi;break;case Ss.position:case Ss.scale:l=$i;break;default:i.itemSize===1?l=Gi:l=$i;break}let h=s.interpolation!==void 0?Zb[s.interpolation]:Vr,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Ss[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Od(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Wi?kd:tl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function ig(){let n={value:new qe(.65,.66,.67)},e={value:1},t={value:.7},i={value:0},s={value:0},r=new Map;function a(d,f,g=!1){d===11&&f.startsWith("wheel-")&&(d=18),d===15&&!f.startsWith("headlights")&&(d=f.startsWith("seat-")?22:11),d===10&&!f.startsWith("headlights")&&(d=11),d===7&&f==="headlights"&&(d=20),d===11&&f.startsWith("door-")&&(d=21);let v=g?0:f==="lid"?1:f==="body-shell"||f==="taillights"?-1:0,m=v+":"+(g?"reflection":"car")+d;if(r.has(m))return r.get(m);let p=[5,7,8,20].includes(d),M=d===8?.91:d===20?.2:p?.82:1,y=new Zn({vertexShader:i2,fragmentShader:s2,side:Kt,uniforms:{paint:n,lamps:e,rear:t,lift:i,bonnet:s,lid:{value:v},opacity:{value:M},kind:{value:d},mirror:{value:+g}},transparent:p||g,depthWrite:!g&&![8,20].includes(d),toneMapped:!1});return y.forceSinglePass=!0,r.set(m,y),y}function o(d,f,g){n.value.copy(d).convertLinearToSRGB(),e.value=f,t.value=g}let c=document.createElement("canvas");c.width=1200,c.height=640;let l=c.getContext("2d"),h=(d,f,g,v,m,p,M)=>{l.filter="blur("+m+"px)",l.fillStyle="rgba(17,18,21,"+p+")",l.beginPath(),l.roundRect(d-g/2,f-v/2,g,v,M),l.fill()};h(600,320,888,340,25,.12,146),h(620,320,830,297,18,.24,126),h(600,320,808,275,14,.33,111),h(600,320,799,277,9,.68,102),h(602,320,799,261,6,.72,84),h(985,320,86,216,10,.29,38),h(976,320,116,218,12,.13,41);for(let d of[-1.437,1.437])for(let f of[-.81,.81])h(600+d*200,320+f*200,104,42,8,.61,27),h(600+d*200,320+f*200,82,35,4,.85,20);let u=new dt(new Xr(6,3.2),new cn({map:new Zr(c),transparent:!0,depthWrite:!1,toneMapped:!1}));return u.material.opacity=.955,u.material.map.colorSpace=Nt,u.rotation.x=-Math.PI/2,u.position.y=.002,u.renderOrder=1,{material:a,illuminate:o,plane:u,lift:i,bonnet:s}}var i2,s2,sg=ji(()=>{ta();i2=`
varying vec3 N, P, rest;
void main(){
  rest = position;
  P = (modelMatrix * vec4(position, 1.)).xyz;
  N = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`,s2=`
uniform vec3 paint;
uniform float kind, opacity, lamps, rear, mirror, lid, lift, bonnet;
varying vec3 N, P, rest;
float softbox(float x, float width){
  float t = x/width;
  return exp(-t*t);
}
void main(){
  // The original shell includes the rear deck. Clip the stationary and
  // rotating copies on the same seam, in the unarticulated coordinates.
  if (lid != 0. && lift > .005) {
    float z = abs(rest.z);
    bool onLid = rest.x < -2.048+.46*z*z && rest.y > .61+.074*z*z
              && z < .545+.055*smoothstep(.78,1.02,rest.y);
    if ((lid > 0.) != onLid) discard;
  }
  vec3 V = normalize(cameraPosition-P);
  vec3 n = normalize(N);
  if (dot(n,V)<0.) n = -n;
  vec3 R = reflect(-V,n);
  float h = abs(P.y);
  float facing = max(0.,dot(n,V));
  float edge = pow(1.-facing,3.);
  float side = abs(n.z);
  float y = R.y;
  float sky = .5+.5*n.y;
  vec3 rgb;
  float alpha = opacity;
  if (kind==9.) {
    // Metallic paint, horizon, overhead strip and two narrow edge lights.
    float rail = softbox(y-.28-.08*R.x,.34);
    float rim = softbox(y-.36-.1*R.x,.145);
    float ceiling = softbox(y-.93,.41);
    float floorLight = softbox(y+.68,.20);
    float panel = softbox(R.z+.55,.28) * smoothstep(.12,.8,y);
    float value = .09+.41*sky*sky+.22*ceiling+.15*floorLight;
    value += rail*(.22+side*.25) + .105*panel;
    value *= .64+.36*smoothstep(.1,.94,h);
    value *= 1.-.2*softbox(y+.18,.21);
    rgb = paint * value + vec3(.022,.024,.026);
    rgb += (.28*rail+.13*rim)*(.21+.79*side)+.31*edge;
    rgb += .3*softbox(y-.86,.2)*softbox(R.x+.17,.37);
    // The ceiling reflection on the pillars still carries the base coat.
    // Keep the silver highlight without turning colored roofs two-tone.
    if (h>.98 && abs(P.z)<.895 && lid<.5) {
      float pale = smoothstep(.39,.65,min(paint.r,min(paint.g,paint.b)));
      vec3 roof = mix(paint*.82+.085,vec3(.75),pale);
      rgb = mix(rgb,max(rgb,roof+edge*.45),smoothstep(.98,1.05,h));
    }
    float topMask = smoothstep(1.1,1.65,P.x)*smoothstep(.56,.99,n.y);
    rgb=mix(rgb,paint*(.612+.145*(1.-smoothstep(1.1,2.3,P.x))),topMask*.76);
    rgb*=1.-.14*smoothstep(.56,.88,n.y)*smoothstep(.96,1.5,P.x);
    rgb*=1.-.145*smoothstep(.28,.85,n.x)*smoothstep(.3,.45,h)*(1.-smoothstep(.53,.8,h));
    rgb*=1.-.42*(1.-smoothstep(.27,.34,h))*smoothstep(.39,.78,side);
    rgb*=1.-.25*smoothstep(.35,.72,n.x)*(1.-smoothstep(.25,.43,h));
    rgb += .11*softbox(y+.54,.11)*side;
    rgb += .073*side*softbox(h-.77,.17);
    rgb += .14*softbox(h-.66,.11)*softbox(P.x-1.96,.42)*side;
    rgb += .14*softbox(y-.64,.13)*softbox(R.z-.83,.25)*smoothstep(.62,1.,n.y);
    // Character lines in the hood and shoulder, with a brighter lower lip.
    float az=abs(P.z);
    float hood=smoothstep(.70,1.15,P.x)*(1.-smoothstep(2.03,2.2,P.x))*smoothstep(.55,.76,n.y);
    float crease=az+.315*(P.x-1.36)-.612;
    rgb += hood*((.141-.064*smoothstep(-.5,.25,P.z))*softbox(crease,.03)-.06*softbox(crease-.059,.10));
    rgb += .32*softbox(az-.686,.24)*softbox(P.x-1.85,.36)*softbox(h-.715,.115);
    rgb += .26*softbox(h-.54,.08)*softbox(P.x-2.15,.21)*smoothstep(.25,.71,az);
    rgb += .208*softbox(h-.366,.15)*softbox(P.x-2.15,.26)*smoothstep(.32,.82,az);
    rgb += .26*softbox(h-.21,.029)*softbox(P.x-2.,.25)*side;
    rgb += .13*softbox(P.x-.55,.3)*smoothstep(.92,.98,az);
    rgb += .087*softbox(y-.75,.13)*softbox(P.z-.41,.38)*smoothstep(1.1,1.43,P.x)*smoothstep(.52,.87,n.y);
    // Long strip lights in the studio ceiling follow the rising belt line.
    // Mask them at the wheel arches and keep the rocker panel in deep shade.
    float along = smoothstep(.67,.905,side)*smoothstep(.60,.78,az)
                * (1.-smoothstep(1.04,1.62,abs(P.x)));
    float waist = h + .043*P.x;
    float door = along * (1.-smoothstep(.89,1.15,abs(P.x)));
    float shoulder = softbox(waist-.842,.133);
    float strip = softbox(waist-.731,.027);
    float sill = softbox(h-.334-.006*P.x,.022);
    rgb += along*(.21*shoulder+.088*strip);
    rgb *= 1.-door*(.117*softbox(h-.53,.16)+.25*softbox(h-.23,.060));
    rgb += door*(.135*sill+.065*softbox(h-.348,.06));
    rgb += .11*softbox(az-.702,.117)*softbox(h-.785,.078)*softbox(P.x-1.25,.66);
    rgb -= .033*softbox(h-.505,.14)*smoothstep(1.71,2.13,P.x);
    rgb *= .72+.28*smoothstep(.07,.24,h);
    // Bend the long light around the front wing, with a sharp upper crease
    // and a broad, soft roll-off across the hood.
    float silver = smoothstep(.08,.48,min(paint.r,min(paint.g,paint.b)));
    float lowView = softbox(cameraPosition.y-1.17,2.0);
    float hoodFlash = softbox(P.z-.39,.21)*softbox(P.x-1.6,.52);
    rgb+=hood*((.146+.18*lowView)*hoodFlash+.102*softbox(crease-.018,.021));
    rgb+=hood*.17*softbox(P.z+.55,.091)*softbox(P.x-1.57,.3);
    rgb+=.089*softbox(h-.361,.092)*softbox(P.x-2.15,.13)*softbox(az-.65,.13);
    rgb*=1.-.069*hood*softbox(P.z+.03,.27);
    rgb+=.158*softbox(P.x-1.81,.51)*softbox(az-.847,.22)*softbox(h-.615,.18)*silver;
    rgb+=.055*smoothstep(.44,.77,n.x)*softbox(h-.43,.18);
    rgb+=.20*lowView*softbox(P.x-2.17,.23)*softbox(az-.716,.175)*softbox(h-.347,.152);
    rgb+=.092*softbox(P.x-2.13,.29)*softbox(h-.227,.031)*smoothstep(.38,.65,az);
    // Preserve the specular band above the door handles without clipping
    // the whole shoulder to white. Dark trim runs below the body line.
    float division = smoothstep(.699,.734,waist);
    float belt = along*(1.-smoothstep(.90,1.00,waist));
    rgb = mix(rgb,paint*(.31+softbox(waist-.645,.1)*.135)+.008,
              belt*silver*(1.-division)*softbox(waist-.673,.095)*.78);
    rgb*=1.-.46*belt*softbox(h-.267,.056);
    rgb+=.113*lowView*softbox(h-.78,.063)*softbox(P.x-1.245,.29)*softbox(az-.746,.132);
    rgb+=.075*belt*softbox(h-.329,.024);
    rgb = rgb - .67*max(vec3(0.),rgb-.798);
    // The upper camera sees a much darker bumper than the low side view.
    float highView = smoothstep(1.4,3.63,cameraPosition.y);
    float bumper = smoothstep(1.84,2.23,P.x)*(1.-smoothstep(.51,.615,h));
    float lip = softbox(h-.217,.022)*softbox(az-.54,.26);
    rgb *= 1.-highView*bumper*(.337-.13*lip);
    rgb += highView*lip*.245*smoothstep(1.8,2.12,P.x);
    rgb *= 1.-highView*.126*hood*(1.-.88*softbox(crease,.06));
    rgb += highView*hood*(.054*softbox(crease,.03)-.053*softbox(P.z-.59,.13));
    rgb *= 1.-.149*highView*belt*softbox(waist-.772,.131);
    rgb += .066*highView*softbox(P.x-.876,.125)*softbox(az-.97,.16)*smoothstep(.82,.94,h);
    rgb = min(rgb,vec3(.938,.941,.945));
  } else if(kind==5. || kind==7. || kind==8.) {
    // Laminated side glass / roof. Retain the dark cabin underneath.
    float shine = .064+.029*sky+.074*edge;
    shine += .038*softbox(y-.48,.34)+.21*side;
    shine += .135*side*softbox(R.x+.54,.4);
    shine += .079*softbox(R.z-.15,.53)*smoothstep(.18,.85,y);
    rgb = vec3(.955,.98,1.)*shine;
    if(kind==8.) {
      float roof = smoothstep(1.22,1.34,h);
      alpha = mix(.66+.065*softbox(cameraPosition.y-1.15,2.1),1.,roof);
      rgb+=.041+.051*softbox(R.x+.85,.12);
      float lowerGlass = smoothstep(.95,1.1,h);
      rgb-=.05*(1.-lowerGlass);
      rgb+=.049*softbox(P.z-.48,.221)*smoothstep(.72,1.22,h);
      rgb = mix(rgb,vec3(.105,.108,.12)+.045*softbox(R.x+.82,.3),roof);
    } else {
      // Satin reflection across both doors. The rear pane catches more of
      // the overhead light at the lower, full-screen camera angle.
      float low = softbox(cameraPosition.y-1.17,1.97);
      float wash = smoothstep(.876,1.365,h+.031*P.x);
      float gleam = softbox(P.x+.92-.49*(h-1.),.69);
      float pane = .228+.169*wash+.068*edge+.061*softbox(R.x+.55,.5)
                 + .043*softbox(P.x-.36,.52)+low*(.112+.158*gleam+.049*wash);
      float sheen = softbox(P.x+.91-.58*(h-1.),.43)*smoothstep(.94,1.22,h);
      rgb = vec3(.984,.995,1.)*(pane+.131*sheen);
      alpha = .903 + .062*low;
      if(cameraPosition.z*P.z<0.){ rgb=vec3(.122);alpha=.985; }
    }
  } else if(kind==22.) {
    rgb = vec3(.097,.10,.108)+.079*sky+.058*softbox(y-.26,.42);
  } else if(kind==20. && P.x>1.57) {
    // Clear lamp cover, two projector elements and the bent daytime strip.
    float z=abs(P.z);
    float offset=h-(.594+.118*(z-.47)+.55*pow(max(0.,z-.679),1.45));
    float drl=softbox(offset,.008)*smoothstep(.466,.522,z)*(1.-smoothstep(.777,.832,z));
    float optic=softbox(h-.652,.017)*(softbox(z-.728,.013)+softbox(z-.762,.019));
    float bevel=softbox(offset-.018,.004);
    float shine=.052+.036*sky+.075*edge+.144*softbox(y-.45,.19);
    rgb=vec3(.96,.98,1.)*shine+(.3+.66*lamps)*drl+.33*bevel+(.20+.91*lamps)*optic;
    alpha=.43+.41*max(drl,optic);
  } else if(kind==16.) {
    float f = .126+.138*sky+.036*softbox(y,.19)+.039*softbox(y-.49,.26);
    rgb = vec3(f*(.6+.4*smoothstep(.0,.3,h)));
  } else if (kind==12. || kind==18.) {
    float f = .121+.19*sky*sky+.092*softbox(y-.24,.52)+.12*edge;
    if(kind==18.) f *= .7;
    rgb = vec3(.968,.982,1.)*f;
  } else if(kind==13.) {
    rgb = vec3(.49+.29*sky,.016,.047) * (.59+rear*.53) + .13*softbox(y-.26,.28);
  } else if(kind==10. || kind==15. || kind==14.) {
    float f = .16+.39*sky+.35*softbox(y-.28,.38)+.38*edge;
    rgb = vec3(f);
    if(kind==15.) rgb += vec3(.64,.64,.64)*lamps;
    if(kind==14.) rgb = vec3(.67+.27*lamps);
    if(kind==10. && abs(P.z)<.08 && P.x>2.) rgb=vec3(.085);
    else if(P.x>1.55 && kind==10.) rgb+=.24;
  } else if(kind==21.) {
    rgb = vec3(.11+.078*sky);
    if(abs(P.z)>.852 && abs(P.z)<.955 && h>.73 && h<.88) rgb+=.32;
  } else if(kind==3.) {
    rgb = vec3(.40,.41,.42)*sky;
  } else {
    float f = .027+.074*sky*sky+.056*edge+.043*softbox(y-.22,.32);
    if(kind==4.){
      f += .054*sky;
      if(abs(P.z)>.81 && h>.69 && h<.89 && P.x<.1)f=.48+.17*sky;
      else if(h>.95)f+=.114;
    }
    rgb = vec3(.96,.98,1.)*f;
  }
  if (kind==11. && P.x>1.65 && h>.585 && h<.72 && abs(P.z)>.48 && abs(P.z)<.84) rgb+=.291;
  if (kind==11. && P.x>1.5 && abs(P.z)<.45 && h>.603 && mirror==0. && bonnet<.005) discard;
  if (mirror>0.) {
    alpha = .081*(1.-smoothstep(.0,1.95,h))+.013;
    rgb = .29*rgb+.237;
  }
  gl_FragColor = vec4(rgb, alpha);
}`});function ag(n,e){let t=document.createElement("canvas");t.width=t.height=768;let i=t.getContext("2d");i.translate(384,384);let s=(a,o,c,l)=>{i.beginPath(),i.arc(a,o,c,0,2*Math.PI),i.fillStyle=l,i.fill()};if(n==="lunar"){i.save(),i.rotate(Math.PI/4);let a=i.createLinearGradient(-225,-225,225,225);a.addColorStop(0,"#fc5543"),a.addColorStop(1,"#9e070b"),i.fillStyle=a,i.fillRect(-221,-221,442,442),i.strokeStyle="#f3b85e",i.lineWidth=11,i.strokeRect(-207,-207,414,414),i.lineWidth=3,i.strokeRect(-192,-192,384,384);for(let o=0;o<4;o++)i.lineWidth=6,i.strokeRect(125,125,67,67),i.strokeRect(147,147,45,45),i.rotate(Math.PI/2);i.restore(),i.textAlign="center",i.textBaseline="middle",i.font='bold 300px KaiTi, STKaiti, "Microsoft YaHei", serif',i.fillStyle="#ffdb8a",i.fillText("福",0,6)}else{let a=(o,c,l)=>{i.save(),i.translate(o,c),i.scale(l,l),i.strokeStyle="#e3f6ff",i.lineWidth=.085,i.lineCap="round";for(let h=0;h<6;h++)i.beginPath(),i.moveTo(0,0),i.lineTo(0,1),i.moveTo(-.21,.53),i.lineTo(0,.72),i.lineTo(.21,.53),i.moveTo(-.18,.27),i.lineTo(0,.41),i.lineTo(.18,.27),i.stroke(),i.rotate(Math.PI/3);i.restore()};a(0,0,e?202:248),a(-256,147,64),a(230,-161,83),s(-224,-188,19,"#fff"),s(252,166,16,"#fff"),s(-130,-224,9,"#fff")}let r=new Zr(t);return r.colorSpace=Nt,r.anisotropy=4,new cn({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1,side:Kt,alphaTest:.04})}function og(n,e){let t=new Map,i=new Map,s=new zc(1,24,16);function r(a){let o=a==="lunar",c=new At,l=[c];n.add(c);let h=(g,v,m,p=0,M=0,y=0)=>{if(!i.has(m)){let P=new Hc({color:m,shininess:m===Ts?49:24,emissive:m,emissiveIntensity:.13,specular:m===Ts?16764282:4342342,toneMapped:!1});i.set(m,P)}let x=new dt(v,i.get(m));return x.position.set(p,M,y),g.add(x),x};function u(g,v,m,p,M,y,x,P){let A=h(g,s,P,v,m,p);return A.scale.set(M,y,x),A}function d(g,v,m,p,M,y){let x=rg(...v),P=rg(...m),A=h(g,new xs(M,p,x.distanceTo(P),12),y);A.position.lerpVectors(x,P,.5),A.quaternion.setFromUnitVectors(A.up,P.clone().sub(x).normalize()),u(g,...m,M,M,M,y)}let f=[ag(a,!0),ag(a,!1)];for(let g of["hood","door-fl","door-fr"]){let v=e[g];if(!v)continue;let m=g==="hood",p=g==="door-fr"?1:-1;for(let M of[...v.children]){if(!M.isMesh||!M.name.startsWith("mesh:")||M.material.uniforms?.kind.value!==9)continue;let y=M.geometry.clone(),x=y.getAttribute("position"),P=[];for(let E=0;E<x.count;E++){let C=x.getX(E)+v.position.x,b=x.getY(E)+v.position.y,S=x.getZ(E)+v.position.z;m?P.push(.5-S/.78,.5-(C-1.66)/.76):P.push(.5-(C-.29)*p/.61,.5+(b-.615)/.61)}y.setAttribute("uv",new ut(P,2));let A=new dt(y,f[m?0:1]);A.renderOrder=6,v.add(A),l.push(A)}}if(o){for(let g of[-1,1]){let v=new At;v.position.set(-.27,1.635,g*.48),c.add(v),d(v,[0,-.305,0],[0,-.105,0],.038,.025,nl),u(v,0,0,0,.181,.141,.181,nl);for(let p=0;p<12;p++){let M=p*Math.PI/6,y=u(v,.083*Math.sin(M),0,.083*Math.cos(M),.062,.143,.115,ao);y.rotation.y=M}for(let p of[-1,1])h(v,new xs(.079,.079,.036,24),Ts,0,p*.142,0),h(v,new xs(.052,.052,.015,24),nl,0,p*.164,0);u(v,0,.181,0,.028,.032,.028,Ts);let m=new jr(.052,.009,8,28);h(v,m,Ts,0,.23,0).rotation.y=.55;for(let p=-2;p<=2;p++){let M=p*.027;d(v,[M,-.086,g*.113],[M,-.31,g*.228],.006,.012,p%2?Ts:ao)}}u(c,2.34,.471,0,.067,.087,.087,nl);for(let g=0;g<9;g++){let v=g*2*Math.PI/9;u(c,2.371,.47+Math.cos(v)*.07,.07*Math.sin(v),.052,.055,.055,ao)}u(c,2.418,.47,0,.027,.045,.045,Ts)}else{for(let g of[-1,1]){let v=new At;v.position.set(.05,1.326,.52*g),v.scale.z=g,c.add(v);let m=(p,M,y,x)=>d(v,p,M,y,x,9523761);m([0,-.07,0],[-.028,.184,.073],.043,.039),m([-.028,.184,.073],[0,.33,.179],.039,.033),m([0,.33,.179],[-.012,.491,.2],.033,.029),m([-.014,.129,.058],[.067,.26,-.045],.034,.026),m([0,.327,.174],[.05,.395,.309],.028,.025),m([.05,.395,.309],[.067,.462,.328],.025,.022),m([-.006,.327,.184],[-.114,.425,.127],.027,.023),u(v,.058,.036,.112,.048,.066,.144,10116407).rotation.x=-.48,u(v,.082,.04,.122,.033,.047,.109,16762528).rotation.x=-.48,u(v,.08,.223,-.04,.035,.045,.035,Ts),u(v,.067,.415,.327,.038,.044,.038,ao),u(v,0,.105,.047,.055,.034,.057,1664073),u(v,0,.148,.061,.051,.021,.051,ao)}u(c,2.346,.462,0,.108,.117,.127,13832995),u(c,2.437,.516,-.022,.012,.017,.027,16748676)}t.set(a,l)}return(a,o)=>{o&&["winter","lunar"].includes(a)&&!t.has(a)&&r(a);for(let[c,l]of t)for(let h of l)h.visible=o&&a===c}}var ao,nl,Ts,rg,cg=ji(()=>{ta();ao=12984615,nl=10163993,Ts=15246402,rg=(...n)=>new U(...n)});var lg={};Zg(lg,{createVehicleStage:()=>l2});function o2(n){let e=Object.entries(n.attributes);if(!n.index||n.groups.length||Object.keys(n.morphAttributes).length||e.some(([,l])=>l.isInterleavedBufferAttribute))return n.clone();let t=n.attributes.position.count,i=n.index.array,s=new Int32Array(t).fill(-1),r=new Uint32Array(t),a=new i.constructor(i.length),o=0;for(let l=0;l<i.length;l++){let h=i[l];s[h]===-1&&(r[o]=h,s[h]=o++),a[l]=s[h]}let c=new Dt;c.setIndex(new Ft(a,1));for(let[l,h]of e){let{array:u,itemSize:d,normalized:f}=h,g=new u.constructor(o*d);for(let v=0,m=0;v<o;v++){let p=r[v]*d;for(let M=0;M<d;M++)g[m++]=u[p+M]}c.setAttribute(l,new Ft(g,d,f))}return c}function c2(n,e,t){let i=new ys,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}async function l2({canvas:n,stage:e,hotspotsEl:t,savedView:i,theme:s="dark",onProgress:r,onReady:a}){let o=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1,c=s==="light",l=c?12.3:r2,h=e.closest(".wide-car")?1:0,u=c?new U(0,.5,0):a2,d=new wc({canvas:n,antialias:!0,alpha:!0,powerPreference:"default"}),f=d.getContext(),g=f.getExtension("WEBGL_debug_renderer_info"),v=/swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render|warp/i.test(g?f.getParameter(g.UNMASKED_RENDERER_WEBGL):f.getParameter(f.RENDERER));d.setPixelRatio(Math.min(window.devicePixelRatio||1,v?1:2)),d.setClearColor(0,0),d.outputColorSpace=Nt,d.toneMapping=qu,d.toneMappingExposure=c?.9:1.02,d.shadowMap.enabled=!1,d.shadowMap.type=$u;let m=new Sc,p=new Xt(36.355,1,.9,90),M=new vs(-307/84,307/84,289/84,-627/84,.1,40);M.up.set(1,0,0),M.position.set(0,10,0),M.lookAt(0,0,0);let y=new Xt(34,614/916,.2,80);y.position.set(-11,6.7,0),y.lookAt(1.7,0,0);let x=ig();m.add(x.plane);let P=new At;P.scale.y=-1,m.add(P);let A=new $c(16777215,6579815,2.2);m.add(A);let C=((z={})=>({yaw:Number.isFinite(z.yaw)?Bd(z.yaw,-6.5,6.5):fi.yaw,pitch:Number.isFinite(z.pitch)?Bd(z.pitch,ti.pitchMin,ti.pitchMax):fi.pitch,zoom:Number.isFinite(z.zoom)?Bd(z.zoom,ti.zoomMin,ti.zoomMax):fi.zoom}))(i),b={...C};function S(){let z=zn(l,9.94,h)/b.zoom,q=zn(b.pitch,Math.max(.045,b.pitch-.332),h),oe=b.yaw-.072*h;p.fov=zn(36.355,24.124,h),p.updateProjectionMatrix();let we=Math.cos(q);p.position.set(u.x+z*we*Math.sin(oe),u.y+z*Math.sin(q),u.z+z*we*Math.cos(oe)),p.lookAt(u)}let I=null,W,O={meshes:0,triangles:0},G=[],Z=[],D=[],J=[],B=[],se=null,pe=null,Se=0,Xe=null,et=null,ie=null,de=null,Be=null,Q=0,me=0,ge=.65,ve=new qe(Cn[0].hex),Ee=new qe(Cn[0].hex),$=Cn[0].metalness,ae=Cn[0].roughness,N=$,Me=ae,ne={gear:"P",doorsOpen:!1,frunkOpen:!1,trunkOpen:!1,chargePortOpen:!1,lightsAuto:!1,ambientOn:!1,ambientColor:"#54d8ef",paint:"silver"};function be(z){let q=I.getObjectByName(`part:${z}`);return q||(q=new At,q.name=`part:${z}`,I.add(q),q)}function fe(z){return new Promise((q,oe)=>{let we=document.createElement("script"),Je=()=>{delete window.Model3Highland,we.remove()};window.Model3Highland=async gt=>{Je();try{let Fe;if(Uint8Array.fromBase64)Fe=Uint8Array.fromBase64(gt);else{let Mt=atob(gt);Fe=new Uint8Array(Mt.length);for(let mn=0;mn<Fe.length;mn++)Fe[mn]=Mt.charCodeAt(mn)}let Ct=new Blob([Fe]).stream().pipeThrough(new DecompressionStream("gzip"));q(await z.parseAsync(await new Response(Ct).arrayBuffer(),""))}catch(Fe){oe(Fe)}},we.onerror=()=>{Je(),oe(new Error("未找到本地车型数据"))},we.src=ks.localModel,document.head.appendChild(we)})}async function Ve(z){if(location.protocol==="file:")return fe(z);if(ks.packedModel&&typeof DecompressionStream<"u")try{let q=await fetch(ks.packedModel);if(!q.ok)throw new Error(String(q.status));let oe=q.body.pipeThrough(new DecompressionStream("gzip")),we=await new Response(oe).arrayBuffer();return await z.parseAsync(we,"")}catch{}return new Promise((q,oe)=>{z.load(ks.model,q,we=>{let Je=we.total?we.loaded/we.total:Math.min(.95,we.loaded/1088e4);r?.({loaded:we.loaded,total:we.total||0,ratio:Je})},oe)})}async function le(){let z=await Ve(new el),q=z.parser.json.asset.extras?.displayPack,oe=z.scene;await zd(),oe.updateMatrixWorld(!0),I=new At,I.name="model3-showroom-root",m.add(I);let we=[];oe.traverse(Pe=>{Pe.isMesh&&we.push(Pe)});let Je={};for(let Pe of we){let ye=Pe.userData?.partId;if(ye&&!Je[ye]){let Ie=be(ye);if(Je[ye]=Ie,ye.startsWith("door-")){let Ue=ye[5]==="r",Ke=ye.endsWith("l")?-1:1,Oe=new At;Oe.position.set(Ue?-.27:.91,.7,Ke*.89),Ie.add(Oe),Je[ye]=Oe,G.push({object:Oe,axis:"y",angle:Ke*1.04,stateKey:"doorsOpen"})}else if(ye==="hood"){let Ue=new At;Ue.position.set(1.055,.897,0),Ie.add(Ue),Je[ye]=Ue,G.push({object:Ue,axis:"z",angle:.86,stateKey:"frunkOpen"})}else if(ye==="steering-wheel"){let Ue=new At;Ue.position.set(.3633,.8624,-.375),Ie.add(Ue),Je[ye]=Ue}else if(ye.startsWith("wheel-")){let Ue=ye==="wheel-fl"||ye==="wheel-fr",Ke=ye==="wheel-fl"||ye==="wheel-rl"?-1:1,Oe=new At;Oe.position.set(Ue?1.437:-1.437,.345,Ke*.807),Ie.add(Oe),Je[ye]=Oe,Z.push(Oe)}}}I.updateMatrixWorld(!0);let gt=new st,Fe=0,Ct=0;se=new At,se.position.set(-1.914,1.046,0),se.visible=!1,I.add(se);let Mt=new At;Mt.position.copy(se.position).negate(),se.add(Mt);let mn=x.material(11,"depth",!0).clone();mn.colorWrite=!1,mn.transparent=!1,mn.depthWrite=!0;let wi=performance.now(),Gn=0,ar=0;for(let Pe of we){let ye=Pe.userData?.partId;if(!ye||!Je[ye])continue;let Ie=Array.isArray(Pe.material)?Pe.material[0]:Pe.material,Ue=Pe.userData?.sourceMaterial??Ie?.userData?.sourceMaterial,Ke=Je[ye];performance.now()-wi>=7&&(await zd(),wi=performance.now());let Oe=q?Pe.geometry:o2(Pe.geometry);Gn+=Pe.geometry.attributes.position.count,ar+=Oe.attributes.position.count,Oe.applyMatrix4(Pe.matrixWorld),gt.copy(Ke.matrixWorld).invert(),Oe.applyMatrix4(gt),Ue===11&&ye==="hood"&&Oe.translate(0,-.004,0),Oe.computeBoundingSphere();let wt=x.material(Ue,ye),Qe=new dt(Oe,wt);if(ye==="body-shell"||ye==="taillights"){Oe.computeBoundingBox();let je=Oe.boundingBox;je.min.x<-1.86&&je.max.y>.609&&je.max.z>-.6&&je.min.z<.6&&Mt.add(new dt(Oe,x.material(Ue,"lid")))}let Ne=new dt(Oe,x.material(Ue,ye,!0));Ne.matrixAutoUpdate=!1,Ne.matrix.copy(Ke.matrixWorld),Ne.renderOrder=-2;let _t=new dt(Oe,mn);_t.matrixAutoUpdate=!1,_t.matrix.copy(Ne.matrix),_t.renderOrder=-3,B.push({mirror:Ne,depth:_t,target:Ke}),P.add(_t,Ne),Qe.name=`mesh:${ye}:${Pe.name}`,Qe.userData.partId=ye,Qe.castShadow=!1,Qe.receiveShadow=!0,Qe.renderOrder=Ue===8?5:[5,7].includes(Ue)?3:0,Ke.add(Qe),Fe+=1,Ct+=Oe.index?Oe.index.count/3:Oe.attributes.position.count/3}let di=Pe=>new cn({color:Pe,side:Kt,toneMapped:!1}),po=di(1974049),or=di(5592408),pa=di(3487288),cr=di(6974060),ma=di(1513498),ga=new cn({vertexColors:!0,side:Kt,toneMapped:!1});for(let Pe of Z){let Ne=function(_t,je,St,Et){Oe.push(Math.cos(_t)*je,Math.sin(_t)*je,Ie+ye*St);let vt=Et*(1.092+.14*Math.sin(_t-.5)+.065*Math.cos(_t*3));wt.push(vt**2.2,vt**2.2,(vt*1.021)**2.2)},ye=Math.sign(Pe.position.z),Ie=ye*(Pe.position.x>0?.143:.151),Ue=(_t,je,St)=>{let Et=new dt(new Kr(_t,64),St);Et.position.z=Ie+ye*je,Pe.add(Et)};Ue(.263,0,ma),Ue(.259,5e-4,cr),Ue(.256,.001,pa),Ue(.251,.002,po),Ue(.041,.016,ma),Ue(.039,.017,or),Ue(.033,.018,pa);let Ke=new Dt,Oe=[],wt=[],Qe=[];for(let _t=0;_t<7;_t++){let je=ye*(_t*Math.PI*2/7+.13);for(let St=0;St<=6;St++){let Et=St/6,vt=.034+.214*Et,Vt=je+ye*(.122-.245*Et),mt=.805-.134*Et,hn=Oe.length/3,En=.55*Math.pow(Math.max(0,Math.cos(je-2.55)),10),Yt=.67*Math.pow(Math.max(0,Math.cos(je+2.94)),12);if(Ne(Vt,vt,.003,.132),Ne(Vt+ye*.065,vt,.011,.296),Ne(Vt+ye*.098,vt,.014,.58+En+Yt*.75),Ne(Vt+ye*.121,vt,.014,.366+.23*Yt),Ne(Vt+ye*mt*.59,vt,.014,.298+.25*En),Ne(Vt+ye*mt*.688,vt,.013,.207),Ne(Vt+ye*mt*.789,vt,.007,.072),Ne(Vt+ye*mt*.934,vt,.004,.197+En*Et),Ne(Vt+ye*mt*.965,vt,.004,.246+Yt*Et),St<6)for(let Zt=hn;Zt<hn+8;Zt++)Qe.push(Zt,Zt+1,Zt+9,Zt+9,Zt+1,Zt+10)}}Ke.setAttribute("position",new ut(Oe,3)),Ke.setAttribute("color",new ut(wt,3)),Ke.setIndex(Qe),Pe.add(new dt(Ke,ga))}O={meshes:Fe,triangles:Math.round(Ct),originalVertices:q?.originalVertices??Gn,vertices:ar},await zd(),I.updateMatrixWorld(!0);let mo=di(1513498),lr=di(2698031);pe=new At,pe.visible=!1,I.add(pe);{let Pe=[],ye=[],Ie=[],Ke=Qe=>Math.sign(Qe)*Math.pow(Math.abs(Qe),.41),Oe=(Qe,Ne,_t,je,St,Et=!1)=>{let vt=Pe.length/3;for(let Vt=0;Vt<80;Vt++){let mt=Vt*Math.PI*2/80,hn=Ke(Math.cos(mt)),En=Ke(Math.sin(mt)),Yt=Qe+Ne*hn,Zt=_t*(1-.226*hn)*En,Wn=Yt-1.24,go=Et?je:.862-.174*Wn-.128*Wn*Wn-.023*En*En-je,vl=St*(1+.084*En-.09*hn);if(Pe.push(Yt,go,Zt),ye.push(vl,vl*1.04,vl*1.13),vt){let xl=vt+Vt,yl=vt+(Vt+1)%80;Ie.push(xl-80,yl-80,yl,xl-80,yl,xl)}}};Oe(1.683,.521,.555,.021,.011),Oe(1.694,.422,.456,.014,.025),Oe(1.694,.397,.431,.006,.042),Oe(1.694,.389,.423,.009,.027),Oe(1.695,.379,.413,.024,.016),Oe(1.695,.362,.393,.065,.011),Oe(1.706,.317,.34,.441,.005,!0),Oe(1.706,.283,.322,.404,.009,!0),Oe(1.706,.26,.31,.398,.012,!0),Oe(1.706,0,0,.398,.009,!0);let wt=new Dt;wt.setAttribute("position",new ut(Pe,3)),wt.setAttribute("color",new ut(ye,3)),wt.setIndex(Ie),pe.add(new dt(wt,ga))}let va=(Pe,ye,Ie)=>{let Ue=new Dt,Ke=[],Oe=[];for(let[wt,Qe,Ne,_t=0]of ye)for(let je=0;je<=24;je++){let St=je/12-1,Et=Ke.length/3;Ke.push(wt+_t*St*St,Qe-.044*St*St,Ne*St),je<24&&Et>=25&&Oe.push(Et-25,Et,Et+1,Et+1,Et-24,Et-25)}Ue.setAttribute("position",new ut(Ke,3)),Ue.setIndex(Oe),Pe.add(new dt(Ue,Ie))};va(Mt,[[-2.04,1.064,.6,.144],[-2.23,1.013,.59,.153],[-2.33,.992,.59,.152],[-2.29,.922,.58,.143],[-2.23,.826,.555,.136],[-2.281,.65,.545,.101]],lr),va(Mt,[[-2.102,1.023,.53,.12],[-2.267,.961,.51,.123],[-2.212,.824,.505,.126],[-2.262,.68,.504,.104]],mo);for(let Pe of[-1,1]){let ye=[[-1.927,1.015],[-2.105,.964],[-2.168,.93],[-2.15,.81],[-2.175,.677],[-2.145,.695],[-2.084,.857]],Ie=new ys(ye.map(([Ke,Oe])=>new Le(Ke,Oe))),Ue=new dt(new eo(Ie,{depth:.044,bevelEnabled:!1}),lr);Ue.position.z=Pe*.546-.022,Mt.add(Ue)}let R=new At;R.visible=!1,I.add(R),se.userData.well=R,va(R,[[-1.86,1.088,.61],[-2.049,1.081,.61,.158],[-1.885,.5,.61],[-2.26,.505,.585,.1],[-2.333,.644,.551,.106]],mo),se.userData.struts=[];for(let Pe of[-1,1]){let ye=new ys([[-1.795,.505],[-1.795,.98],[-1.9,.96],[-2.045,.925],[-2.136,.875],[-2.183,.74],[-2.192,.546]].map(([wt,Qe])=>new Le(wt,Qe))),Ie=new dt(new eo(ye,{depth:.054,bevelEnabled:!1}),lr);Ie.position.z=Pe*.577-.027,R.add(Ie);let Ue=new U(-2.015,.854,Pe*.495),Ke=new U(-2.21,.967,Pe*.49),Oe=new dt(new xs(.016,.021,1,12),lr);R.add(Oe),se.userData.struts.push({start:Ue,end:Ke,strut:Oe})}let F=new At;F.position.set(-2.1,.805,-.825);let K=new U(-.3,.22,-.93).normalize();F.lookAt(F.position.clone().add(K)),I.add(F);let j=new dt(new Kr(.092,40),new Vi({color:527118,metalness:.65,roughness:.32}));j.position.z=.004,F.add(j),de=j;let H=new Vi({color:10352127,emissive:4971775,emissiveIntensity:2.6,metalness:.45,roughness:.25});et=new dt(new jr(.078,.0065,14,56),H),et.position.z=.012,et.scale.setScalar(.01),F.add(et),ie=new dt(new Kr(.068,40),new cn({color:7401471,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})),ie.position.z=.006,F.add(ie),Xe=new At,Xe.position.set(-.088,0,.028);let Ae=new Bc(c2(.176,.124,.03),8),ke=new Tn({color:ve.clone(),metalness:N,roughness:Me,clearcoat:1,clearcoatRoughness:.1,side:Kt,envMapIntensity:1.2});D.push(ke);let Ge=new dt(Ae,ke);Ge.position.x=.088,Ge.castShadow=!1,Xe.add(Ge);let $e=new Yr(new Fc(Ae),new Ks({color:10809343,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1}));$e.position.x=.088,Xe.add($e),F.add(Xe),Be=new Qr(6022399,0,2.2,2),Be.position.copy(F.position).add(K.clone().multiplyScalar(.28)),I.add(Be),W=og(I,Je),J.length=0,t?.querySelectorAll("[data-anchor]").forEach(Pe=>{let[ye,Ie,Ue]=Pe.dataset.anchor.split(",").map(Number);[ye,Ie,Ue].every(Number.isFinite)&&J.push({el:Pe,anchor:new U(ye,Ie,Ue)})}),I.updateMatrixWorld(!0)}function L(z){if(Object.entries(z).every(([oe,we])=>ne[oe]===we))return;ne={...ne,...z},W?.(ne.skin,ne.gear==="P"),te&&ne.gear!=="P"&&X(),k();let q=Cn.find(oe=>oe.id===ne.paint)||Cn[0];Ee.set(q.hex),$=q.metalness,ae=q.roughness,(!e.classList.contains("is-live")||!e.classList.contains("is-rendered"))&&(ve.copy(Ee),N=$,Me=ae),me=ne.lightsAuto?1:0}function T(){if(te)return;let z=Math.max(1,n.clientWidth||e.clientWidth||1),q=Math.max(1,n.clientHeight||e.clientHeight||1);z===ee&&q===ce||(ee=z,ce=q,d.setSize(z,q,!1),p.aspect=z/q,p.updateProjectionMatrix(),V&&e.classList.contains("is-live")&&!te&&!e.classList.contains("has-frames")&&!e.classList.contains("still-moving")&&(cancelAnimationFrame(ue),Ce=performance.now()+1100,re(performance.now())))}let V=!1,ee=0,ce=0,te=!1,ze=0,Te=0,Re=!1,tt=new ResizeObserver(T);tt.observe(n),T();let ue=0,He=performance.now(),Ye=0,Ze=!1,Y=0,he=0,xe=new U,Ce=performance.now()+1250;function k(){if(te){Re=!0;return}!V||Ze||!e.classList.contains("is-live")||e.classList.contains("has-frames")||e.classList.contains("still-moving")||(Ce=performance.now()+1100,ue||(ue=requestAnimationFrame(re)))}function re(z){if(Ze||(ue=0,te||!e.classList.contains("is-live")||e.classList.contains("has-frames")||d.getContext().isContextLost()))return;let q=z-Y;Y&&q<1600&&!document.hidden&&(q>72?he=Math.min(5,he+1):q<35&&(he=Math.max(0,he-1))),Y=z,!v&&!o&&(z<Ce||ne.gear==="P"&&ne.chargePortOpen)?ue=requestAnimationFrame(re):Y=0;let oe=Math.min(.05,Math.max(.001,(z-He)/1e3));He=z,Ye+=oe;let we=v||z>=Ce||o?1:1-Math.exp(-oe*9.5);if(b.yaw=zn(b.yaw,C.yaw,we),b.pitch=zn(b.pitch,C.pitch,we),b.zoom=zn(b.zoom,C.zoom,we),S(),I){for(let Fe of G){let Ct=ne[Fe.stateKey]?Fe.angle:0;Fe.object.rotation[Fe.axis]=zn(Fe.object.rotation[Fe.axis],Ct,we),Fe.stateKey==="frunkOpen"&&(x.bonnet.value=Fe.object.rotation.z,pe.visible=x.bonnet.value>.005)}ve.lerp(Ee,we),N=zn(N,$,we),Me=zn(Me,ae,we);for(let Fe of D)Fe.color.copy(ve),Fe.metalness=N,Fe.roughness=Me;let Je=ne.gear==="D"?-.62*oe:0;for(let Fe of Z)Fe.rotation.z+=Je;if(Se=zn(Se,ne.trunkOpen?1:0,we),se&&(x.lift.value=Se,se.visible=se.userData.well.visible=Se>.005,se.position.y=1.046+.217*Se,se.position.x=-1.914-.041*Se,se.rotation.z=-1.635*Se,se.visible)){se.updateMatrixWorld(!0);for(let{start:Fe,end:Ct,strut:Mt}of se.userData.struts)xe.copy(Ct).applyMatrix4(se.children[0].matrixWorld),Mt.position.lerpVectors(Fe,xe,.5),Mt.scale.y=Fe.distanceTo(xe),Mt.quaternion.setFromUnitVectors(Mt.up,xe.sub(Fe).normalize())}if(Q=zn(Q,ne.chargePortOpen?1:0,we),Xe){Xe.parent.visible=Q>.01,Xe.rotation.y=-1.95*Q;let Fe=.82+.18*Math.sin(Ye*4.2);et&&(et.scale.setScalar(.01+.99*Q),et.visible=Q>.01,et.material.emissiveIntensity=2.6*Fe),ie&&(ie.material.opacity=.68*Math.pow(Q,1.5)*Fe),de&&de.scale.setScalar(.7+.3*Q),Be&&(Be.intensity=2.8*Q*Fe)}me=zn(me,ne.lightsAuto?1:0,we);let gt=ne.gear==="R"?2.4:ne.lightsAuto?.8:.35;if(ge=zn(ge,gt,we),x.illuminate(ve,me,ge),P.visible=ne.gear==="P",P.visible){I.updateMatrixWorld(!0);for(let{mirror:Fe,depth:Ct,target:Mt}of B)Fe.matrix.copy(Mt.matrixWorld),Ct.matrix.copy(Mt.matrixWorld)}}if(d.render(m,ne.gear==="P"?p:ne.gear==="R"?M:y),e.classList.contains("is-rendered")||e.classList.add("is-rendered"),J.length&&I&&e.classList.contains("is-orbit")){let Je={width:ee,height:ce},gt=n.offsetLeft,Fe=n.offsetTop;for(let{el:Ct,anchor:Mt}of J){xe.copy(Mt).project(p);let mn=(xe.x*.5+.5)*Je.width,wi=(-xe.y*.5+.5)*Je.height,Gn=xe.z>-1&&xe.z<1&&mn>-60&&mn<Je.width+60&&wi>-40&&wi<Je.height+40;Ct.style.setProperty("--x",`${(mn+gt).toFixed(1)}px`),Ct.style.setProperty("--y",`${(wi+Fe).toFixed(1)}px`),Ct.classList.toggle("is-offscreen",!Gn)}}}function X(){if(clearTimeout(ze),Ze||!te)return;te=!1,e.classList.remove("held-pose");let z=ee,q=ce;T(),ee===z&&ce===q&&(Re||h!==Te)&&k()}return p.position.set(0,4,10),p.lookAt(u),S(),T(),await le(),d.compileAsync&&f.getExtension("KHR_parallel_shader_compile")&&!f.isContextLost()&&await d.compileAsync(m,p),V=!0,n.addEventListener("webglcontextrestored",k),He=performance.now(),k(),a?.(),{setState:L,setExpansion(z,q=!1){clearTimeout(ze);let oe=q&&(v||he>=2||te)&&e.classList.contains("is-rendered")&&e.classList.contains("requires-live");oe&&!te&&(Te=h,Re=!!ue,e.style.setProperty("--pose-from",String(Te)),e.style.setProperty("--pose-width",ee+"px"),e.classList.add("held-pose"),te=!0,cancelAnimationFrame(ue),ue=0,Y=0);let we=h!==z;h=z,!oe&&(te?v&&!q&&z!==Te&&e.classList.contains("requires-live")?ze=setTimeout(X,185):X():we&&k())},wake:k,isContextLost:()=>d.getContext().isContextLost(),setView(z){C={...z},k()},getView:()=>({...C}),getInfo:()=>({...O,anchorCount:J.length}),dispose(){Ze=!0,clearTimeout(ze),cancelAnimationFrame(ue),tt.disconnect(),n.removeEventListener("webglcontextrestored",k),d.dispose()}}}var r2,a2,Bd,zn,zd,hg=ji(()=>{ta();ng();sg();cg();hr();_l();r2=11.6,a2=new U(0,.54,0),Bd=(n,e,t)=>Math.min(t,Math.max(e,n)),zn=(n,e,t)=>n+(e-n)*t,zd=()=>globalThis.scheduler?.yield?.()??new Promise(n=>setTimeout(n,0))});_l();var Ml={railCN:'<rect x="5" y="2.5" width="14" height="16" rx="4"/><path d="M5 11.5h14M9 6h6M9 18.5l-3 3m9-3 3 3M8 20h8"/><path stroke-width="2.3" d="M9 15h.1M15 15h.1"/>',controlCN:'<rect x="1.5" y="6.5" width="21" height="11" rx="5.5" fill="currentColor" stroke="none"/><circle cx="16.5" cy="12" r="4.5" fill="#fafafa" stroke="none"/>',bellCN:'<path d="M3 18c5-4-1-14 9-14s4 10 9 14ZM9 21h6M12 2v2" stroke-width="1.6" fill="currentColor"/>',displayCN:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m5 10 2-2m-1 6 6-6"/>',micCN:'<rect x="8" y="2" width="8" height="13" rx="4" fill="currentColor" stroke="none"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4"/>',parkLights:'<path stroke-width="1.24" d="M9 8a4 4 0 1 0 0 8ZM15 8a4 4 0 1 1 0 8ZM1 6l3 1M1 12h1m-1 6 3-1M20 7l3-1m-1 6h1m-3 5 3 1"/>',beamCN:'<path stroke-width="1.4" d="M10 6q11-3 11 6t-11 6ZM1 10l6-3M1 13l6-3M1 16l6-3M1 19l6-3"/>',autoBeam:'<path stroke-width="1.6" d="M10 5q12-1 12 7t-12 7ZM1 5h6M1 9h6M1 13h6M1 17h6m5-2 3-7 3 7m-5-2h4"/>',foldCN:'<path d="m2 19 17-2q3-.2 2-4l-2-4q-1-2-4-2L9 5Q5 4 4 9l-1 5q-.3 2 3 4.6M1 19h7" stroke-width="2.05"/>',windowLockCN:'<path d="M3 19v-7l5-7h13v14ZM4 13h5m10 0h2m-10-3 6 6m0-6-6 6"/>',childLockCN:'<path d="m5 21-1-10 3-1q-1-7 5-7t5 7l3 1-1 10Z" fill="currentColor" stroke="none"/><path d="m8 13 4-2 4 2m-6 5 2-6 2 6M12 9v4" stroke="white" stroke-width="1.45"/><circle cx="12" cy="8" r="2.2" fill="white" stroke="none"/>',gloveCN:'<rect x="3" y="5" width="18" height="10" rx="2"/><path d="M5 7h14M9 18l3 3 3-3"/>',recordCN:'<rect x="2" y="4" width="19" height="14" rx="2"/><circle cx="10" cy="11" r="3"/><circle cx="17" cy="8" r=".8" fill="currentColor"/><circle cx="19" cy="17" r="4.8" fill="#e64b46" stroke="#fafafa" stroke-width="1.5"/>',neutralCN:'<circle cx="12" cy="12" r="7.5"/><path stroke-width="1.3" d="M3 5q-5 7 0 14M21 5q5 7 0 14M9.5 15V9l5 6V9"/>',adjustmentCN:'<path d="M7 3v7M4 6l3-3 3 3M7 13v8m-3-3 3 3 3-3"/>',scheduleCN:'<circle cx="12" cy="13" r="8"/><path d="m3 6 3-3m12 0 3 3"/><path fill="currentColor" stroke="none" d="m13 6-5 8h3l-.5 6L16 11h-3Z"/>',wechatCN:'<circle fill="#71fe79" stroke="none" cx="12" cy="12" r="11.6"/><path stroke="#20232a" d="M7.7 11c-5.6 3.4 1.4 10.4 4.2 4.7 1.1-2.3-1.6-6 1.8-8.3 4.5-3.1 7.8 4.2 3.3 5.6"/>',rearCN:'<g stroke-width=".65" stroke="#bbb"><rect x=".7" y="2" width="22.6" height="15.8" rx=".8" fill="#4c4d4e"/><path fill="#838383" stroke="none" d="M1 2h22l-3 7H4Z"/><path fill="#222" d="M4 10h16v12H4Z"/><path fill="#aaa" d="M5 11h14v10H5Z"/><path d="M5 12h14" stroke="#fff"/></g>',recorderCN:'<rect fill="#989897" stroke="none" x=".6" y=".7" width="22.8" height="22.6" rx="3"/><path fill="#737574" d="M.6 12c10-3 14-1 22.8-6v14a3 3 0 0 1-3 3H4a3 3 0 0 1-3.4-3Z" stroke="none"/><circle cx="12" cy="12" r="6.8" fill="#292a2a" stroke="#414141" stroke-width=".75"/><ellipse cx="12" cy="10" rx="5" ry="3.9" fill="#444" stroke="#575757" stroke-width=".6"/><circle cx="19" cy="4" r="2" fill="#ff6b58" stroke="none"/>',energyCN:'<rect stroke="none" fill="#58af3f" x=".6" y=".7" width="22.8" height="22.6" rx="3"/><path fill="#77d559" stroke="none" d="m1 15 5-4 3 1 10-8 4 3v13q0 3-3 3H4q-3 0-3-3Z"/><path d="M2 18h20M4 15v7m5-7v7m5-12v12m5-12v12" stroke="white" opacity=".25" stroke-width=".6"/><path stroke="#eeffe2" d="m1.5 15 4.3-3.6 3.6 1.9 9.5-8.7 3.4 2.9" stroke-width="1.25"/>',calendarCN:'<rect stroke="none" fill="#fbfbfa" x=".6" y=".7" width="22.8" height="22.6" rx="3"/><path fill="#ff6956" stroke="none" d="M.6 5V4Q.6.7 4 .7h16q3.4 0 3.4 3.3v1Z"/><text x="12" y="17.7" text-anchor="middle" font-family="Arial" font-size="10" stroke="none" fill="#232326">'+new Date().getDate()+"</text>",messagesCN:'<g stroke="none"><path fill="#d6e8ff" d="M4 1h13q4 0 4 4v7q0 4-4 4H8l-5 5v-5q-3 0-3-4V5q0-4 4-4"/><path fill="#fff" d="M11 10h10q3 0 3 3v5q0 3-3 3v3l-4-3h-6q-3 0-3-3v-5q0-3 3-3"/><path stroke="#7e878e" stroke-dasharray=".15 2.6" stroke-width="1.4" d="M13 16h6"/></g>',theatreCN:'<g stroke="none"><rect fill="#777" x=".6" y="5" width="22.8" height="18" rx="3"/><path d="M.6 9h22.8v10q0 4-3 4H4q-3.4 0-3.4-4Z" fill="#4a4b4a"/><path fill="#fff" d="m9 10 8 4-8 4ZM1 1h4L3 4H0ZM8 1h4l-2 3H6Zm7 0h4l-2 3h-4Zm7 0h1v3h-3Z"/></g>',arcadeCN:'<g stroke="none"><rect x="1" y="16" width="22" height="6.7" rx="2.5" fill="#909091"/><path fill="#47484a" d="M1 19h22q0 4-2 4H3q-2 0-2-4Z"/><path stroke="#bcbec1" d="M9 7v10"/><circle cx="9" cy="5" r="4" fill="#fb6864"/><circle cx="8" cy="3.6" r="1.4" fill="#ffada5"/><rect x="16" y="14.5" width="5" height="2.7" rx="1" fill="#fa473c"/></g>',toyboxCN:'<g stroke="none"><path d="m9 1 2 3 4 .4-3 2.7.9 3.5L9 9l-3.4 2 1-4L3.5 5l3.7-1Z" fill="#ffd66a"/><path fill="#80dbaf" d="m17 7 5 3-3 5-5-3Z"/><circle cx="6" cy="15" r="4.4" fill="#ee9f60"/><rect x=".8" y="14" width="22.4" height="9" rx="2" fill="#969da6"/><rect x=".8" y="18.5" width="22.4" height="4.5" rx="1.5" fill="#73787f"/></g>',browserCN:'<g stroke="none"><rect fill="#595a60" x=".6" y=".6" width="22.8" height="22.8" rx="3"/><path fill="#87888a" d="M4 .6h16q3.4 0 3.4 3V6H.6V4q0-3.4 3.4-3.4"/><rect fill="white" x="4" y="10" width="16" height="2.8" rx="1.4"/><path fill="#95cab6" d="M5 15h4v3H5Z"/><path fill="#e7b766" d="M10 15h4v3h-4Z"/><path fill="#b1d8ef" d="M15 15h4v3h-4Z"/></g>',guideCN:'<rect fill="#e7e6df" stroke="none" x="2.2" y=".6" width="21" height="22.8" rx="2.8"/><path stroke="#989994" d="M.4 6h4M.4 12h4M.4 18h4M11.5 11h2v6h1.9M11.5 17h2"/><circle cx="13" cy="7" r="1.3" stroke="none" fill="#999"/>',podcastCN:'<rect fill="#b370e0" stroke="none" x=".6" y=".6" width="22.8" height="22.8" rx="3.9"/><path stroke="white" stroke-width="1" d="M8.7 18.8a8.4 8.4 0 1 1 6.6 0M9 15.5a5.5 5.5 0 1 1 6 0"/><g fill="white" stroke="none"><circle cx="12" cy="10.3" r="1.9"/><path d="M10 15a2 2 0 0 1 4 0l-.7 5.2a1.35 1.35 0 0 1-2.6 0Z"/></g>',cheyuCN:'<g stroke="none"><rect x=".5" y=".5" width="23" height="23" rx="4" fill="#9efbb7"/><path d="M2 20Q10 8 23 8v12q0 3-3 3H4Z" fill="#8de8ea"/><path d="m7 5 10 .3-3.7 3.2 4.5 5.1-6-3.6 1.6 3.6a2 2 0 1 0 .1 3l1.8 1.5a4.5 4.5 0 1 1-4-7.4Z" fill="#1f2a30"/></g>',childCN:'<g stroke="none"><path fill="#aaa" d="M3 9h18l-2 10-4 3H9l-4-3Z"/><circle fill="#dddcd6" cx="12" cy="6" r="5.5"/><path fill="#e6e5e3" d="M8 10h8l3 6-4 1v6H9v-6l-4-1Z"/><path stroke="#8d8d88" d="m7 11 5 7 5-7m-5 7v4"/></g>',powerCN:'<path d="M7.1 4.7a9 9 0 1 0 9.8 0M12 2v9.6" stroke-width="2.1"/>',seatCN:'<path d="M3 3q-2 4 2 15l3-1Q5 10 5 3ZM6 19q7-2 12-1 2 1 0 3H8Z" fill="currentColor" stroke="none"/><path d="M11 3q-1.7 2.4 0 4.6t0 4.6M15 3q-1.7 2.4 0 4.6t0 4.6M19 3q-1.7 2.4 0 4.6t0 4.6" stroke-width="1.4"/>',warmWipers:'<path d="M6 17 2 9Q5 7 7 7m11 10 4-8q-2-1-5-2M5 17l4-1m10 1-5-1m0 6-6-9M10 4q-1 2 0 3t0 3M13 3q-1 2 0 3t0 3M16 4q-1 2 0 3t0 3" stroke-width="1.45"/>',circulationCN:'<path d="M3 14V7Q3 4 6 4h12q3 0 3 3v9q0 3-3 3h-2M2 18h11m-3-3 3 3-3 3" stroke-width="1.8"/>',campCN:'<path d="m2 20 12-17M22 20 10 3M3 20H20M9 20l3-6 3 6" stroke-width="1.6"/>',flow0:'<circle cx="17.5" cy="5.5" r="2.5" fill="currentColor" stroke="none"/><path d="M16 10l-2.7 5H8l-3 5" stroke-width="2.6"/><path d="M4 9V5h4M4 5l5 5" stroke-width="1.6"/>',flow1:'<circle cx="17.5" cy="5.5" r="2.5" fill="currentColor" stroke="none"/><path d="M16 10l-2.7 5H8l-3 5" stroke-width="2.6"/><path d="M3 10h8m-3-3 3 3-3 3" stroke-width="1.6"/>',flow2:'<circle cx="17.5" cy="5.5" r="2.5" fill="currentColor" stroke="none"/><path d="M16 10l-2.7 5H8l-3 5" stroke-width="2.6"/><path d="M4 15l6-6m-6 2v4h4" stroke-width="1.6"/>',wiperCN:'<path d="M5 15 2.6 7a16 16 0 0 1 18.8 0L19 15M5 15l5-1m9 1-5-1M9 10l5 10" stroke-width="2.3"/>',heatedWheel:'<path d="M4 13a8 8 0 1 0 16 0ZM12 20v-4m-6-2 6 2 6-2M8 9c2-3-3-4 0-7m4 7c2-3-3-4 0-7m4 7c2-3-3-4 0-7" stroke-width="2"/>',fanCN:'<path fill="currentColor" stroke="none" d="M12 11C4 13 4-1 15 2q-4 1-3 9M13 12c-2-8 12-8 9 3q-1-4-9-3m-1 1c8-2 8 12-3 9q4-1 3-9m-1-1c2 8-12 8-9-3q1 4 9 3"/>',lockSolid:'<path fill="currentColor" stroke="none" d="M5 10h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M7 10V7a5 5 0 0 1 10 0v3" stroke-width="2.2"/>',unlockSolid:'<rect x="6.3" y="9.8" width="16.3" height="12.6" rx="2.2" stroke="none" fill="currentColor"/><path d="M10.5 10V6a4.3 4.3 0 1 0-8.6 0v3.1" stroke-width="2"/>',unplug:'<path d="M16 21c0-2.4-1.2-4.3-4.2-4.3H6.4a4.3 4.3 0 0 1 0-8.6h3.4" stroke-width="1.6"/><path fill="currentColor" stroke="none" d="M18.7 2.4v11.4h-3.4c-3.6 0-6.4-1.9-6.4-5.7s2.8-5.7 6.4-5.7Z"/><path d="M18 5.2h4.5M18 11h4.5" stroke-width="1.8"/>',safetyBelt:'<g fill="currentColor" stroke="none"><circle cx="12" cy="3.7" r="2.12"/><path d="M8.6 6.7a6.6 6.6 0 0 1 5.3-.7l-6.1 6.7.5-4.9ZM7.9 14.3l7.8-8.1c1.1 1.6 1.2 4.4 1.3 7.8a16 16 0 0 0-9.1.3ZM7 17a13.6 13.6 0 0 1 3-.7l1 5.9-2.1.3Zm6 5.2 1.2-5.9a12 12 0 0 1 2.8.7l-1.9 5.6Z"/></g><path d="M2.4 19c4.4-5.9 14.5-6.5 19.1-.7M18.9 3.7 7.6 15.4" stroke-width="1.45"/>',dualBattery:'<g stroke-width="1.45"><rect x="1.5" y="6.3" rx="1.6" width="17" height="10.6"/><path d="M5 4.6h2.6m5 0h2.6M21 10v7.4a2.2 2.2 0 0 1-2.2 2.2H7M4.4 11h3.3m-1.65-1.6v3.2m6.2-1.6h3.2"/></g>',personCN:'<circle cx="12" cy="7" r="4.8" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M3 21c.1-5.6 3.7-7.6 9-7.6s8.9 2 9 7.6Z"/>',airbagCN:'<circle cx="12" cy="12" r="10" stroke-width="1.3"/><path d="M5 5l14 14M4 15l3.6 2h5l2.8-2" stroke-width="1.35"/><g fill="currentColor" stroke="none"><circle cx="8" cy="11" r="3.5"/><circle cx="16.2" cy="7.8" r="1.95"/><path d="m16.6 11-1.7 4.1-1.9-.8 1.3-4.1z"/></g>',sentry:'<circle cx="12" cy="12" r="9.8" fill="none" stroke-width="1.7"/><circle class="sentry-core" cx="12" cy="12" r="6.3" stroke="none" fill="currentColor"/>',sunCN:'<circle cx="12" cy="12" r="5.4" stroke="none" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.3 4.3l2.1 2.1m11.2 11.2 2.1 2.1m0-15.4-2.1 2.1M6.4 17.6l-2.1 2.1" stroke-width="1.3"/>',phoneCN:'<path d="M4.1 1.4 7 1c.6 0 1.1.3 1.3.9l2 4.9c.2.5.2 1-.3 1.3l-2.2 2.1a17.6 17.6 0 0 0 6 6l2.1-2.2c.3-.5.8-.5 1.3-.3l4.9 2c.6.2.9.7.9 1.3l-.4 2.9c-.5 2.3-2.3 3.4-4 3.1C9.5 21.1 2.9 14.5 1 5.4.7 3.7 1.8 1.9 4.1 1.4Z" fill="currentColor" stroke="none"/>',search:'<circle cx="10.1" cy="10.1" r="7.1" stroke-width="1.8"/><path d="M15.5 15.5 21 21" stroke-width="2.1"/>',globe:'<circle cx="12" cy="12" r="10" stroke-width="1.2"/><path fill="currentColor" stroke="none" d="M6 4.2 10 3l1.5 1.7-2 .9.7 1.1-1.8.8L7.3 10l2.9.7 1 1.9 3.6.8 1.8 2.2-1.9 1.9-.8 3.8-2.1-.2-1.1-4.2-2.6-1.4-1.7-3.7L3 9.5ZM14 2.6l4.8 1.9 2.4 4.2-2 1.6-1.4-1-3.7-2.8 1-1.8Z"/>',signalCN:'<rect x="6.45" y="1.7" width="11.1" height="20.6" rx="1.9" stroke-width="1.4"/><g stroke="none" fill="currentColor"><circle cx="12" cy="6.6" r="1.55"/><circle cx="12" cy="12" r="1.55"/><circle cx="12" cy="17.4" r="1.55"/></g>',mapPin:'<path d="M12 23C10.7 17 4 13.2 4 8.7a8 8 0 1 1 16 0c0 4.5-6.7 8.3-8 14.3Zm0-11.3a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 1 0 0 6.2Z" fill="currentColor" fill-rule="evenodd" stroke="none"/>',circleBolt:'<circle cx="12" cy="12" r="11.3" fill="currentColor" stroke="none"/><path d="m13.4 4.7-6 8.2h4l-.9 6.3 6.1-8.7h-4Z" fill="#fff" stroke="none"/>',compassCN:'<path d="m12 2 9 19-9-4.4L3 21Z" fill="currentColor" stroke="none"/>',carFront:'<path d="M2.7 9.5 4.4 5q.4-1.2 1.8-1.4a42 42 0 0 1 11.6 0q1.4.2 1.8 1.4l1.7 4.5 1.4 2.3q.5.8.5 2V20q0 .8-.8.8H20q-.7 0-.7-.8v-1.2H4.7V20q0 .8-.7.8H1.6q-.8 0-.8-.8v-6.2q0-1.2.5-2Zm2.9-4L4.1 9.6q7.9-.7 15.8 0l-1.5-4.1q-6.4-1-12.8 0ZM2.3 12q0 2.5 5.2 2.4L5.8 13Zm19.4 0-3.5 1-1.7 1.4q5.2.1 5.2-2.4Z" fill-rule="evenodd" fill="currentColor" stroke="none"/><path d="M3.2 9.6 1.1 9m19.7.6 2.1-.6" stroke-width="1.55"/>',volume:'<path d="M2 9.8c0-.8.4-1.2 1.3-1.2h2.5l4.1-3.2q1.2-.9 1.2.6v12q0 1.5-1.2.6l-4.1-3.2H3.3c-.9 0-1.3-.4-1.3-1.2Z" fill="currentColor" stroke="none"/><g fill="none" stroke-width="1.5"><path d="M13.3 8.3q3.2 3.7 0 7.4"/><path d="M16.2 5.6q5.4 6.4 0 12.8" opacity=".72"/><path d="M19.05 3q7.4 9 0 18" opacity=".52"/></g>',windshield:'<path d="M2 5.5q10-5 20 0L18.5 19H5.6Z" stroke-width="1.9"/><path d="M9 21c.8-5-4.2-7.5-1.8-12M13 21c.8-5-4.2-7.5-1.8-12M17 21c.8-5-4.2-7.5-1.8-12" stroke-width="1.6"/>',rearDefog:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M9 21c.8-5-4.2-7.5-1.8-12M13 21c.8-5-4.2-7.5-1.8-12M17 21c.8-5-4.2-7.5-1.8-12" stroke-width="1.6"/>',lensCN:'<g stroke="none"><circle fill="#44474b" cx="12" cy="12" r="11.9"/><circle fill="#97999e" cx="12" cy="12" r="11"/><circle fill="#282933" cx="12" cy="12" r="10.3"/><circle fill="#814aca" cx="12" cy="12" r="9.5"/><circle fill="#463066" cx="12" cy="12" r="8.9"/><circle fill="#160f29" cx="12" cy="12" r="8.1"/><circle fill="#241842" cx="12" cy="12" r="6.4"/><circle fill="#080810" cx="12" cy="12" r="5"/><circle fill="#f5f5ff" cx="14.5" cy="9.3" r="2.1"/><circle fill="#6d4a8b" cx="9.1" cy="15.6" r="1.2"/></g><path d="M4.1 8.2q3.3-7.4 11-4.8" stroke="#d89afe" stroke-width="1.05"/>',bluetoothCN:'<rect x=".6" y=".6" width="22.8" height="22.8" rx="2.65" stroke="none" fill="#a9c4e7"/><path d="m5.9 7.5 11.8 8.8-6.4 3.1V4.6l6.4 3.1-11.8 8.8" stroke="#fff" stroke-linejoin="round" stroke-width="1.65"/>',qqCN:'<g stroke="none"><circle fill="#ffdb24" cx="12" cy="12" r="11.7"/><path d="M20 .5c-.6 5.6-5.9 5.7-5.6 9.3.3 2.3 3.7 4 2.6 8.4-.7 2.8-4.8 4.4-8 3-3.1-1.3-2.7-5.1.9-6.4 1.5-.6 3-.2 4.1.3L8.4 5.6c4.9-2.1 7-1.8 11.6-5.1Z" fill="#2ac77e"/><path d="M14.4 9.8c-1.7-.8-3.8-1.3-6-4.2 3.7.1 6.3-.8 10-3.2Z" fill="#5ae7a0"/></g>',appsCN:'<rect x="1.7" y="1.7" width="20.6" height="20.6" rx="3.7" stroke="#919395" stroke-width=".82"/><g fill="currentColor" stroke="none"><circle cx="6.7" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="17.3" cy="12" r="1.7"/></g>',navCN:'<rect x=".6" y=".6" width="22.8" height="22.8" rx="3.5" stroke="none" fill="#303238"/><path d="M1 9.5 23 21M2.5 18 13.1 1" stroke="#66676d" stroke-width="2.2"/><path d="M6 23.3 19.4.6" stroke="#a3b8ec" stroke-width="5.1" stroke-linecap="butt"/><path d="m15.85 6.7-2.4 10q-.3 1.1-1.1.3l-1.9-3-3.4-.6q-1.2-.25-.3-1.1l8.3-6.2q1-.7.8.6Z" fill="#ef533c" stroke="white" stroke-width="1"/>',cloudCN:'<circle fill="#ed3036" cx="12" cy="12" r="11.8" stroke="none"/><path d="M11 6.1c-3.9 1.1-6.4 5.4-4.2 9.3 2 3.8 7.6 4.4 10.5 1.3 3.6-3.9.1-9.1-4.4-7.6-2.9.9-4.9 5-1.6 5.7 3.7.9 3.5-3.2 2.2-5.1-1.3-1.8-1.1-5.1 2.4-4.3" stroke="#fff" stroke-width="1.78"/>'},bl=[["phone","电话","phoneCN"],["camera","摄像头","lensCN"],["bluetooth","蓝牙","bluetoothCN"],["qq","QQ 音乐","qqCN"],["apps","应用程序","appsCN"],["nav","导航","navCN"],["cloud","网易云音乐","cloudCN"]];var wl={tesla:'<path d="M3 5.6c2.9-2.2 5.9-2.3 9-.6 3.1-1.7 6.1-1.6 9 .6-2.1-.4-3.9-.2-5.5.7-.7.4-1.4 1-2.1 1.8-.5.6-1.1 1-1.4 1.5-.3-.5-.9-.9-1.4-1.5-.7-.8-1.4-1.4-2.1-1.8-1.6-.9-3.4-1.1-5.5-.7Z" fill="currentColor" stroke="none"/><path d="M10.2 9.5c1.2-.6 2.4-.6 3.6 0l-1.8 3.1-1.8-3.1Z" fill="currentColor" stroke="none"/><path d="M10.5 13.4h3l-.7 6.2c-.2 1.7-1.4 1.7-1.6 0l-.7-6.2Z" fill="currentColor" stroke="none"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronUp:'<path d="m6 15 6-6 6 6"/>',chevronRight:'<path d="m9 6 6 6-6 6"/>',chevronLeft:'<path d="m15 6-6 6 6 6"/>',arrowUp:'<path d="M12 20V5m0 0-6 6m6-6 6 6"/>',arrowDown:'<path d="M12 4v15m0 0-6-6m6 6 6-6"/>',arrowRight:'<path d="M4 12h15m0 0-6-6m6 6-6 6"/>',arrowLeft:'<path d="M20 12H5m0 0 6-6m-6 6 6 6"/>',arrowUpRight:'<path d="M7 17 17 7M8 7h9v9"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="m5 12.5 4.4 4.4L19 7.2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/>',more:'<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="15.3" r="1.2" fill="currentColor" stroke="none"/><path d="M12 16.2v1.8"/>',unlock:'<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.8a4 4 0 0 1 7.5-1.9"/><circle cx="12" cy="15.3" r="1.2" fill="currentColor" stroke="none"/><path d="M12 16.2v1.8"/>',signal:'<path d="M4 19v-3" stroke-width="2.2"/><path d="M9 19v-6" stroke-width="2.2"/><path d="M14 19V9" stroke-width="2.2"/><path d="M19 19V5" stroke-width="2.2"/>',wifi:'<path d="M3.5 9.2a13.3 13.3 0 0 1 17 0"/><path d="M6.6 12.6a8.5 8.5 0 0 1 10.8 0"/><path d="M9.5 15.8a4 4 0 0 1 5 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',wifiOff:'<path d="M3.5 9.2a13.3 13.3 0 0 1 3.2-1.7M10 8.2a13 13 0 0 1 10.5 1M6.6 12.6a8.5 8.5 0 0 1 2.4-1.4M14.4 11.2a8.5 8.5 0 0 1 3 1.4M9.5 15.8a4 4 0 0 1 5 0M12 19h0M4 4l16 16"/>',bluetooth:'<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',sun:'<circle cx="12" cy="12" r="4.1"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4"/>',cloudSun:'<path d="M8.2 9.6a4.6 4.6 0 0 1 8.8-1.3"/><path d="M4.6 8.4V7.2M2 8.4h9" opacity=".01"/><circle cx="8.3" cy="7.2" r="3.2"/><path d="M17.4 19.5H8.1a3.9 3.9 0 0 1-.6-7.7 5.4 5.4 0 0 1 10.3 1.1 3.3 3.3 0 0 1-.4 6.6Z"/>',moon:'<path d="M19.5 14.2A8.2 8.2 0 0 1 9.8 4.5a8.2 8.2 0 1 0 9.7 9.7Z"/>',battery:'<rect x="2.5" y="7.5" width="17" height="9" rx="2.4"/><path d="M22 10.5v3"/><rect x="5" y="10" width="9" height="4" rx="1" fill="currentColor" stroke="none"/>',car:'<path d="M4.5 14.5 6 9.8A2.5 2.5 0 0 1 8.4 8h7.2a2.5 2.5 0 0 1 2.4 1.8l1.5 4.7"/><path d="M3.5 14.5h17v3.2a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1v-.7H6.7v.7a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1v-3.2Z"/><path d="M6.5 14.6h1.2M16.3 14.6h1.2" stroke-width="2.2"/><path d="M7 18.7v1.1M17 18.7v1.1"/>',frunk:'<path d="M4 14.5 6 10a3 3 0 0 1 2.7-1.6h6.6A3 3 0 0 1 18 10l2 4.5"/><path d="M3.5 14.5h17v3.8h-17z"/><path d="m8 10 2.2-3.2h3.6L16 10"/><path d="M7 18.3v1.3M17 18.3v1.3"/>',trunk:'<path d="M3.5 15V9.2a2 2 0 0 1 2-2h5.8l2.5 2.8h4.7a2 2 0 0 1 2 2V15"/><path d="M3.5 15h17v3.6a.9.9 0 0 1-.9.9h-15.2a.9.9 0 0 1-.9-.9V15Z"/><path d="M8 15v-4.5M8 10.5 6 7.8M8 10.5l2-2.6"/><circle cx="7.2" cy="19.5" r="1.4"/><circle cx="16.8" cy="19.5" r="1.4"/>',door:'<path d="M5 20V5.2a1 1 0 0 1 1-1h8.5a3 3 0 0 1 2.6 1.5l2 3.6a3 3 0 0 1 .4 1.5V20"/><path d="M3.5 20h17"/><path d="M14 10.5h.01" stroke-width="3"/><path d="M8 8.5h6" opacity=".5"/>',chargePort:'<path d="M8 3.5h7v8.2a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3V3.5Z"/><path d="M10 3.5v4h3v-4"/><path d="M11.5 14.5V20a2.5 2.5 0 0 0 5 0v-2.5"/><path d="m17.5 16-1 1 1 1 1-1Z"/>',chargeBolt:'<path d="M13.2 2.8 5.4 13h5.2l-.8 8.2L18.6 11h-5.2l-.2-8.2Z"/>',plug:'<path d="M9 3v5M15 3v5"/><path d="M6.5 8h11v3.2a5.5 5.5 0 0 1-11 0V8Z"/><path d="M12 16.7V21"/>',steering:'<circle cx="12" cy="12" r="8.7"/><circle cx="12" cy="12" r="2.7"/><path d="M3.5 11.2h5.9M14.6 11.2h5.9M12 14.8v5.8"/>',gauge:'<path d="M4.2 16.8a8.6 8.6 0 1 1 15.6 0"/><path d="m12 13 3.6-3.8"/><circle cx="12" cy="13" r="1.6"/><path d="M5 19.5h14"/>',light:'<path d="M9.2 17.5H5.4a1.7 1.7 0 0 1-1.6-2.2l3-8.7A2.3 2.3 0 0 1 9 5.2h5a2.4 2.4 0 0 1 2.2 1.4l3 8.7a1.7 1.7 0 0 1-1.6 2.2h-3.8"/><circle cx="12" cy="12" r="2.7"/><path d="M9.2 17.5 8 20.2h8l-1.2-2.7M7 10.5l1.7-1M17 10.5l-1.7-1"/>',ambient:'<path d="m12 3 1.6 4.7L18.3 9l-4.7 1.6L12 15.3l-1.6-4.7L5.7 9l4.7-1.3L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/><path d="m5 15 .6 1.6L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.4L5 15Z"/>',seat:'<path d="M7 4.2c1.8-.6 3.5.2 3.8 2l1 6.3h5.7a1.7 1.7 0 0 1 1.7 1.8l-.3 3.7a1.7 1.7 0 0 1-1.7 1.5H10a2.8 2.8 0 0 1-2.7-2.3L5.7 7.6c-.2-1.6.1-2.8 1.3-3.4Z"/><path d="M7.7 15.2h10.1"/>',fan:'<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c-.8-2.6-.3-5.7 2-6.5 1.7-.6 3 .6 2.8 2.2-.2 1.8-2.5 3.5-4.8 4.3ZM13.6 12c2.6-.8 5.7-.3 6.5 2 .6 1.7-.6 3-2.2 2.8-1.8-.2-3.5-2.5-4.3-4.8ZM12 13.6c.8 2.6.3 5.7-2 6.5-1.7.6-3-.6-2.8-2.2.2-1.8 2.5-3.5 4.8-4.3ZM10.4 12c-2.6.8-5.7.3-6.5-2C3.3 8.3 4.5 7 6.1 7.2c1.8.2 3.5 2.5 4.3 4.8Z"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.2 4.8 12 7.6l2.8-2.8M9.2 19.2 12 16.4l2.8 2.8"/>',shield:'<path d="M12 3 5 6v5.2c0 4.2 2.8 7.2 7 9.8 4.2-2.6 7-5.6 7-9.8V6l-7-3Z"/><path d="m9 11.8 2.2 2.2 4-4.3"/>',pet:'<path d="M8.2 10.4c-1.5-.9-2.6-2.5-2-4.1.4-1.1 1.7-1.6 2.8-.8.9.6 1.5 1.7 2 2.9M15.8 10.4c1.5-.9 2.6-2.5 2-4.1-.4-1.1-1.7-1.6-2.8-.8-.9.6-1.5 1.7-2 2.9"/><path d="M7 13.4c-1.8.6-3 1.9-2.7 3.4.4 1.8 2.3 2.5 4 2.2.8-.2 1.5-.5 2.2-.9M17 13.4c1.8.6 3 1.9 2.7 3.4-.4 1.8-2.3 2.5-4 2.2-.8-.2-1.5-.5-2.2-.9"/><path d="M12 12.8c2.3-2.5 5.2-3 6.2-1.5.8 1.2-.2 2.8-2.2 3.6-1.2.5-2.6 1.2-4 2.3-1.4-1.1-2.8-1.8-4-2.3-2-.8-3-2.4-2.2-3.6 1-1.5 3.9-1 6.2 1.5Z"/>',sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/><path d="M4 12h4M12 12h8"/><circle cx="10" cy="12" r="2.1"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M12 2.7v2.5M12 18.8v2.5M2.7 12h2.5M18.8 12h2.5M5.4 5.4l1.8 1.8M16.8 16.8l1.8 1.8M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8"/>',wrench:'<path d="M14.7 6.3a4.8 4.8 0 0 0-5.9 7.3L3.6 18.8l1.6 1.6 5.2-5.2a4.8 4.8 0 0 0 7.3-5.9l-3.2 3.2-2.3-2.3 3.2-3.2-.7-.7Z"/>',eye:'<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',shieldCar:'<path d="M12 3 5 6v5.2c0 4.2 2.8 7.2 7 9.8 4.2-2.6 7-5.6 7-9.8V6l-7-3Z"/><path d="M8.5 12.2h7M12 8.7v7"/>',play:'<path d="M7.8 5.4c0-.9 1-1.5 1.8-1l9.2 5.8c.9.5.9 1.8 0 2.4l-9.2 5.8c-.8.5-1.8-.1-1.8-1V5.4Z" fill="currentColor" stroke="none"/>',pause:'<rect x="6.4" y="4.8" width="3.8" height="14.4" rx="1.3" fill="currentColor" stroke="none"/><rect x="13.8" y="4.8" width="3.8" height="14.4" rx="1.3" fill="currentColor" stroke="none"/>',prev:'<path d="M18.2 5.4v13.2L8.4 12l9.8-6.6Z" fill="currentColor" stroke="none"/><rect x="5" y="5.2" width="2.5" height="13.6" rx="1.2" fill="currentColor" stroke="none"/>',next:'<path d="M5.8 5.4v13.2L15.6 12 5.8 5.4Z" fill="currentColor" stroke="none"/><rect x="16.5" y="5.2" width="2.5" height="13.6" rx="1.2" fill="currentColor" stroke="none"/>',music:'<path d="M9 18V5.5l10-2v12"/><ellipse cx="6.3" cy="18.2" rx="2.9" ry="2.3"/><ellipse cx="16.3" cy="15.8" rx="2.9" ry="2.3"/>',note:'<path d="M9 18V5.5l10-2v12"/><ellipse cx="6.3" cy="18.2" rx="2.9" ry="2.3"/><ellipse cx="16.3" cy="16.2" rx="2.9" ry="2.3"/>',volume:'<path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5Z"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',list:'<path d="M8 6.5h12M8 12h12M8 17.5h12"/><circle cx="4.2" cy="6.5" r="1" fill="currentColor"/><circle cx="4.2" cy="12" r="1" fill="currentColor"/><circle cx="4.2" cy="17.5" r="1" fill="currentColor"/>',shuffle:'<path d="M3.5 7h3.2c4.5 0 5.7 10 10.3 10h3.5M17 14l3.5 3-3.5 3M3.5 17h3.2c1.5 0 2.8-1.1 4-2.7M13.2 9.7C14.3 8.5 15.4 7 18 7h2.5M17 4l3.5 3-3.5 3"/>',repeat:'<path d="m17 3.5 3.5 3.5L17 10.5"/><path d="M3.5 11V9a2 2 0 0 1 2-2h15M7 20.5 3.5 17 7 13.5"/><path d="M20.5 13v2a2 2 0 0 1-2 2h-15"/>',nav:'<path d="M12 2.8c3.8 0 6.9 3 6.9 6.8 0 5-6.9 11.6-6.9 11.6S5.1 14.6 5.1 9.6c0-3.8 3.1-6.8 6.9-6.8Z"/><path d="m9.3 9.9 5.7-2.2-2.2 5.7-1.4-2.1-2.1-1.4Z" fill="currentColor" stroke="none"/>',locate:'<circle cx="12" cy="12" r="6.2"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',search:'<circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.6 4.6"/>',home:'<path d="m3.5 10.7 8.5-7 8.5 7"/><path d="M5.6 9.3v10.4a1 1 0 0 0 1 1h3.2v-5.5h4.4v5.5h3.2a1 1 0 0 0 1-1V9.3"/><path d="M12 3.7 9.9 5.5h4.2L12 3.7Z" fill="currentColor" stroke="none"/>',briefcase:'<rect x="3.2" y="7.4" width="17.6" height="12.4" rx="2.2"/><path d="M8.5 7.4V5.8a1.8 1.8 0 0 1 1.8-1.8h3.4a1.8 1.8 0 0 1 1.8 1.8v1.6M3.5 12.5h17M10.2 12.5v2.2h3.6v-2.2"/>',coffee:'<path d="M4.5 8.5h12v5.6a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5V8.5Z"/><path d="M16.5 9.7h1.3a2.5 2.5 0 0 1 0 5h-1.3M7.2 5.2c0-1 1-1.4 1-2.4M11 5.2c0-1 1-1.4 1-2.4M8 21h7"/>',plane:'<path d="M21 3 3 10.5l6.3 2.2L11.5 19l2.8-3.6 4.4 1.6L21 3Z"/><path d="m9.3 12.7 4.9-4.4"/>',flag:'<path d="M5.5 21V4.2M5.5 4.8c4.4-2 6.8 2 11.5.3v8.4c-4.7 1.7-7.1-2.3-11.5-.3"/>',apps:'<rect x="3.3" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="3.3" y="13.5" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="13.5" width="7.2" height="7.2" rx="2.1"/>',grid:'<rect x="3.3" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="3.3" y="13.5" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="13.5" width="7.2" height="7.2" rx="2.1"/>',camera:'<path d="M3.2 8.2a2 2 0 0 1 2-2h2.1l1.3-2h6.8l1.3 2h2.1a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H5.2a2 2 0 0 1-2-2V8.2Z"/><circle cx="12" cy="12.9" r="3.6"/><circle cx="17.6" cy="9.2" r=".9" fill="currentColor" stroke="none"/>',video:'<rect x="2.8" y="6" width="12.5" height="12" rx="3"/><path d="m15.3 10.5 5.2-3v9l-5.2-3"/>',phone:'<path d="M6.3 3.5h3l1.5 4.2-2 1.5a12.8 12.8 0 0 0 5.9 5.9l1.5-2 4.3 1.5v3a2 2 0 0 1-2.2 2C10.8 19.1 4.9 13.2 3.4 5.7a2 2 0 0 1 2-2.2h.9Z"/>',hangup:'<path d="M3.2 15.2c0-3.3 3.9-5.4 8.8-5.4s8.8 2.1 8.8 5.4l-.5 2.2a1.4 1.4 0 0 1-1.6 1l-3-.6a1.4 1.4 0 0 1-1.1-1.4v-1.5a17 17 0 0 0-5.2 0v1.5a1.4 1.4 0 0 1-1.1 1.4l-3 .6a1.4 1.4 0 0 1-1.6-1l-.5-2.2Z" fill="currentColor" stroke="none"/>',calendar:'<rect x="3.4" y="5.2" width="17.2" height="15.4" rx="3"/><path d="M3.4 10h17.2M8 3.2v4M16 3.2v4"/><path d="M7.4 13.5h2M11 13.5h2M14.6 13.5h2M7.4 17h2M11 17h2"/>',user:'<circle cx="12" cy="8.2" r="4"/><path d="M4.2 20.2c.8-3.8 3.8-6 7.8-6s7 2.2 7.8 6"/>',lockSmall:'<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',mouse:'<rect x="7" y="2.8" width="10" height="18.4" rx="5"/><path d="M12 6.5v3.2"/>',rotate:'<path d="M3.8 12a8.2 8.2 0 1 0 2.5-5.9L3.5 8.6"/><path d="M3.5 4.2v4.4h4.4"/>',cameraSide:'<rect x="2.8" y="7" width="18.4" height="11" rx="3"/><path d="M6.2 11.2h2.1M6.2 14h2.1M11.2 12h1M14.5 12h4" opacity=".9"/>',trip:'<circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="5.5" r="2"/><path d="M7.5 18.5h5.2a3.3 3.3 0 0 0 0-6.6h-1.4a3.3 3.3 0 0 1 0-6.4h5.2"/>',leaf:'<path d="M20.5 3.5C11 3.5 4.5 8 4.5 14.2c0 2.2.8 4 2.1 5.3C8 13.6 12 10.3 17 9.2c-4 2-7.2 5.3-8.7 10.3 1.1.4 2.3.6 3.7.6 6.5 0 8.5-6.3 8.5-16.6Z"/>',parking:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M9.3 17V7.2h3.5a3.2 3.2 0 0 1 0 6.4H9.3"/>',headlights:'<path d="M10 6c-3 1.5-5 4-6.2 7.2 1.2 1.2 2.7 2 4.5 2.4L14 6.8C12.7 6.2 11.4 5.9 10 6Z"/><path d="M15.8 7.6 11.6 15M18.2 9.3l-3.9 6.6M20.4 11.4 17.3 16"/>',mirror:'<path d="M5 15c0-4 2.3-7.8 5.7-9.3l1.5 3.3c-1.3 2.1-2.4 4.5-2.5 6.9L5 15Z"/><path d="M15 14.4c-.2-2.7-1.2-5.1-2.9-6.9l1.7-3c3 1.7 5.1 5.4 5.2 9.4l-4 .5Z"/><path d="M12.5 15.8v4.4M10.8 20.2h3.4"/>',lockSolid:'<rect x="4.8" y="10" width="14.4" height="10.8" rx="2.4" fill="currentColor" stroke="none"/><path d="M8 10V7.3a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="12" cy="15.2" r="1.45" fill="#f6f6f8" stroke="none"/>',unlockSolid:'<rect x="4.8" y="10" width="14.4" height="10.8" rx="2.4" fill="currentColor" stroke="none"/><path d="M8 10V7.3a4 4 0 0 1 7.4-2.1" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="12" cy="15.2" r="1.45" fill="#f6f6f8" stroke="none"/>',airbag:'<circle cx="12" cy="12" r="9.3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="8.3" r="2.05" fill="currentColor" stroke="none"/><path d="M7.9 16.9c.5-2.6 2-4 4.1-4s3.6 1.4 4.1 4" fill="currentColor" stroke="none"/><path d="M4.8 4.8 19.2 19.2" stroke="currentColor" stroke-width="1.7"/>',sentry:'<circle cx="12" cy="13" r="7.4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 8.8v4.4l2.8 1.7" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.8 5.2 6.7 3.8M19.2 5.2l-1.9-1.4M3.2 8.2l1.2-1.6M20.8 8.2l-1.2-1.6" stroke="currentColor" stroke-width="1.8"/>',carFront:'<path d="M3.2 15.4v3c0 .8.6 1.4 1.4 1.4h2c.8 0 1.4-.6 1.4-1.4v-.8h8v.8c0 .8.6 1.4 1.4 1.4h2c.8 0 1.4-.6 1.4-1.4v-3c0-2.1-.8-3.4-3-3.9l-1.5-3.7c-.6-1.3-1.8-2.3-3.6-2.3h-4.3c-1.8 0-3 1-3.6 2.3L5.9 11.5c-2.1.5-2.7 1.8-2.7 3.9Z" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/><path d="M7.9 11.3h8.2l1 2.8H6.9l1-2.8Z" fill="currentColor" stroke="none"/><circle cx="6.8" cy="15.2" r="1.05" fill="#f4f4f6" stroke="none"/><circle cx="17.2" cy="15.2" r="1.05" fill="#f4f4f6" stroke="none"/><path d="M9.3 19.9h5.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',railCar:'<g fill="none" stroke="currentColor" stroke-width=".82"><path d="M7.3 4Q7.4 1.6 12 1.45Q16.6 1.6 16.7 4L16.9 13L16.6 20Q16.4 22.55 12 22.55Q7.6 22.55 7.4 20L7.1 13Z"/><path d="M7.2 6Q12 4.55 16.8 6L15.8 9.8Q12 9.1 8.2 9.8ZM7.2 18.85Q12 20.25 16.8 18.85L15.85 16.55Q12 17.25 8.15 16.55ZM8.2 9.8v6.75m7.6 0V9.8M7.15 8.55l-1.8 1.1m11.5-1.1 1.8 1.1"/></g>',seatHeat:'<path d="M12.4 5.6c1.1-1.1 2.7-1 3.4.3l2.4 5.4h2.4c1 0 1.8.8 1.8 1.8v2.4c0 .9-.7 1.6-1.5 1.8l-6.3 1.1c-1.1.2-2.2-.4-2.6-1.4l-2.3-5.6c-.4-1-.2-2 .6-2.7Z" fill="currentColor" stroke="none"/><path d="M5.4 8.2c.9-.8.9-1.6 0-2.4M9.1 8.2c.9-.8.9-1.6 0-2.4M5.4 13.2c.9-.8.9-1.6 0-2.4M9.1 13.2c.9-.8.9-1.6 0-2.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',compassArrow:'<path d="M12 3.2 19 20l-7-3.7L5 20 12 3.2Z" fill="currentColor" stroke="none"/>',globe:'<circle cx="12" cy="12" r="8.6" fill="currentColor" stroke="none"/><path d="M3.6 12h16.8M12 3.4c2.5 2.5 3.8 5.3 3.8 8.6s-1.3 6.1-3.8 8.6c-2.5-2.5-3.8-5.3-3.8-8.6S9.5 5.9 12 3.4Z" fill="none" stroke="#f4f4f6" stroke-width="1.25"/>',layers:'<rect x="7.4" y="3.2" width="9.2" height="17.6" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="8" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="16" r="1" fill="currentColor"/>',mapPin:'<path d="M12 2.8c3.8 0 6.9 3 6.9 6.8 0 5-6.9 11.8-6.9 11.8S5.1 14.6 5.1 9.6c0-3.8 3.1-6.8 6.9-6.8Z" fill="currentColor" stroke="none"/><circle cx="12" cy="9.5" r="2.2" fill="#f4f4f6"/>',close:'<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',radioWave:'<rect x="5" y="2.8" width="14" height="18.4" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 16.8v-2.4M12 16.8v-5M15 16.8v-7.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',clock:'<circle cx="12" cy="12" r="8.6"/><path d="M12 7.3V12l3.1 2.1"/>'};function pi(n,e=""){let t=Ml[n]||wl[n]||wl.info;return`<svg class="ico${e?" "+e:""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${t}</svg>`}var Cw=Object.keys({...wl,...Ml});hr();hr();var Pt=[{id:"neon-highway",title:"霓虹公路",artist:"林夏",album:"Night Drive",duration:222,cover:"./public/assets/covers/cover-neon-highway.svg",accent:"#ff9167",lyrics:["晚风把城市调成慢速","霓虹落在挡风玻璃上","我们沿着光的方向","把今天留在后视镜里"]},{id:"elevated-breeze",title:"高架晚风",artist:"陈屿",album:"Elevated Breeze",duration:245,cover:"./public/assets/covers/cover-elevated-breeze.svg",accent:"#63d7d0",lyrics:["高架桥的灯一盏一盏亮起","车窗外的云慢慢退后","不必着急抵达","让晚风把心事带走"]},{id:"starlight",title:"星河漫游",artist:"MINA",album:"Starlight",duration:198,cover:"./public/assets/covers/cover-starlight.svg",accent:"#b69cff",lyrics:["越过银河的边界","把愿望交给星光","在每一次呼吸之间","漫游到更远的地方"]},{id:"letters-south",title:"南方来信",artist:"海边计划",album:"Letters South",duration:176,cover:"./public/assets/covers/cover-letters-south.svg",accent:"#ffbf86",lyrics:["潮水写下又擦去的名字","被风装进了信封","当你拆开这个黄昏","会听见南方的回声"]},{id:"quiet-cabin",title:"静音车厢",artist:"白噪电台",album:"Quiet Cabin",duration:312,cover:"./public/assets/covers/cover-quiet-cabin.svg",accent:"#a7cfdb",lyrics:["把世界的音量调低一点","只听见均匀的呼吸","在这一平方米的安静里","重新找回自己"]}],xa=[["wechat","微信小程序","wechatCN"],["rear","后屏幕","rearCN"],["nav","导航","navCN"],["camera","摄像头","lensCN"],["recorder","行车记录仪","recorderCN"],["energy","能量","energyCN"],["phone","电话","phoneCN"],["calendar","日历","calendarCN"],["messages","消息","messagesCN"],["theatre","剧场","theatreCN"],["arcade","游戏厅","arcadeCN"],["toybox","玩具箱","toyboxCN"],["browser","浏览器","browserCN"],["guide","手册","guideCN"],["bluetooth","蓝牙","bluetoothCN"],["qq","QQ音乐","qqCN"],["podcasts","Apple播客","podcastCN"],["cloud","网易云音乐","cloudCN"],["cheyu","车鱼视听","cheyuCN"],["child","智能儿童座椅","childCN"]].map(([n,e,t])=>({id:n,name:e,icon:t})),Sl={city:"上海 · 静安",temp:11,condition:"晴间多云",high:14,low:7,feels:9,aqi:52,aqiLabel:"良",wind:"东北风 2 级",humidity:"58%",hourly:[{time:"现在",temp:11,icon:"sun"},{time:"19:00",temp:10,icon:"cloudSun"},{time:"20:00",temp:10,icon:"moon"},{time:"21:00",temp:9,icon:"moon"},{time:"22:00",temp:8,icon:"moon"}],days:[{day:"今天",icon:"cloudSun",low:7,high:14},{day:"周六",icon:"sun",low:6,high:15},{day:"周日",icon:"sun",low:8,high:16},{day:"周一",icon:"cloudSun",low:9,high:14}]},Tl=[{id:"linxia",name:"林夏",initial:"夏",note:"最近通话 · 12 分钟前",phone:"138 **** 0521"},{id:"chenyu",name:"陈屿",initial:"屿",note:"常用联系人",phone:"139 **** 7716"},{id:"mama",name:"妈妈",initial:"妈",note:"常用联系人",phone:"136 **** 2088"},{id:"tesla",name:"Tesla 道路救援",initial:"T",note:"24 小时",phone:"400 *** 9100"}],xo=[{time:"17:30",end:"18:00",title:"接站",hf:"合肥南站",sh:"上海站",color:"amber",note:"行程提醒"},{time:"18:30",end:"20:00",title:"晚餐",hf:"包河苑",sh:"静安嘉里中心",color:"teal",note:"已预约 · 4 人"},{time:"21:30",end:"22:00",title:"回家充电",hf:"包河花园A区",sh:"静安寺",color:"violet",note:"已预约"}];var _a=[["dusk","暮色海岸"],["alley","巷口灯火"],["salt","追浪"],["sunrise","日照金山"],["cat","窗边的猫"],["stars","星河"],["forest","雾松"],["tide","晚霞剪影"],["rain","雨中街头"],["snow","粉雪"]],We=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),mi=(n,e,t="")=>typeof n=="string"&&Array.from(n.replace(/[\u0000-\u001f\u007f]/g,"").trim()).slice(0,e).join("")||t,Al=(n,e,t=0)=>Number.isInteger(n)&&n>=0&&n<=e?n:t,of=(n,e)=>Array.isArray(n)?[...new Set(n.map(t=>mi(t,32)).filter(Boolean))].slice(0,e):[],cf=n=>typeof n=="string"&&n.length<=11e4&&/^data:image\/(?:jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(n),lf=n=>_a.some(([e])=>n===e)||cf(n);function Qi(n){return cf(n)?n:"./public/assets/avatars/"+(lf(n)?n:"dusk")+".webp"}var It=n=>n.profiles.find(e=>e.name===n.profile)||n.profiles[0],El=n=>n.devices[n.device-1]||n.phone,yo=n=>It(n).contacts,Cl={hf:{home:"包河花园A区",work:"滨湖会展中心"},sh:{home:"静安寺",work:"静安嘉里中心"}};function hf(n){let e={};for(let t of["hf","sh"]){e[t]={};for(let i of["home","work"])e[t][i]=mi(n?.[t]?.[i],120,Cl[t][i])}return e}function ya(n,e="dusk",t="iPhone 15",i=!1){return{name:n,avatar:e,phone:t,number:"",saved:i,devices:[],device:0,places:hf(),contacts:Tl.map(s=>({...s}))}}function Us(){return{profile:"便利进出",profiles:[ya("便利进出","dusk","iPhone 15",!0),ya("林夏","cat","林夏的 iPhone"),ya("访客","alley","访客的手机")],vehicleName:"Model 3",networks:["Tesla Guest"],network:0,cellular:"4G",signal:4,wifi:!0,bluetooth:!0}}function Kg(n){if(!Array.isArray(n))return Tl.map(t=>({...t}));let e=new Set;return n.slice(0,24).flatMap((t,i)=>{let s=mi(t?.name,24),r=mi(t?.phone,26);if(!s||!r)return[];let a=typeof t.id=="string"&&/^[a-zA-Z0-9_-]{1,32}$/.test(t.id)?t.id:"contact"+i;for(;e.has(a);)a+="_";return e.add(a),[{id:a,name:s,phone:r,note:mi(t.note,32),initial:mi(t.initial,1,Array.from(s)[0])}]})}function uf(n){let e=Us(),t=[];for(let i of Array.isArray(n.profiles)?n.profiles.slice(0,8):[]){let s=mi(i?.name,24);if(!s||t.some(o=>o.name===s))continue;let r=mi(i.phone,32,"我的手机"),a=of(i.devices,7).filter(o=>o!==r);t.push({name:s,phone:r,devices:a,device:Al(i.device,a.length),avatar:lf(i.avatar)?i.avatar:_a[t.length][0],places:hf(i.places),number:mi(i.number,26),saved:i.saved===!0,contacts:Kg(i.contacts)})}n.profiles=t.length?t:e.profiles,n.profile=It(n).name,n.vehicleName=mi(n.vehicleName,24,e.vehicleName),n.networks=of(n.networks,8),n.network=Al(n.network,n.networks.length-1),n.cellular=["4G","5G","LTE"].includes(n.cellular)?n.cellular:"4G",n.signal=Al(n.signal,5,4),n.wifi=n.wifi!==!1&&n.networks.length>0,n.bluetooth=n.bluetooth!==!1}async function df(n,e,t){if(!n||n.size>12*1024*1024)throw Error("请选择 12 MB 以内的照片");if(!["image/jpeg","image/png","image/webp","image/avif","image/gif"].includes(n.type))throw Error("请选择 JPG、PNG、WebP、AVIF 或 GIF 图片");let i=URL.createObjectURL(n),s=new Image;try{let g=function(){let m=f();h=Math.max(m/2,Math.min(r-m/2,h)),u=Math.max(m/2,Math.min(a-m/2,u)),c.fillStyle="#dedfe3",c.fillRect(0,0,512,512),c.imageSmoothingQuality="high",c.drawImage(s,h-m/2,u-m/2,m,m,0,0,512,512)};s.src=i;try{await s.decode()}catch{throw Error("无法读取这张照片，请换一张图片")}let r=s.naturalWidth,a=s.naturalHeight;if(!r||!a||r*a>5e7)throw Error("请选择 5000 万像素以内的照片");if(e.open||document.getElementById("personalOptions").hidden||document.getElementById("parametersPanel").hidden)return;e.innerHTML=`<form method="dialog" class="crop-editor">
      <h2 id="personalHeading">调整头像</h2>
      <p>拖动照片调整位置，滑动下方滑块缩放。</p>
      <div class="crop-mask"><canvas id="cropCanvas" width="512" height="512" tabindex="0"
        aria-label="头像预览，拖动或使用方向键移动，按 Home 复位"></canvas></div>
      <div class="crop-zoom"><span>−</span><input type="range" id="cropZoom" aria-label="头像缩放" min="1" max="4" step="0.01" value="1"><span>＋</span>
      <button type="button" id="cropReset">复位</button></div>
      <footer><button type="button" data-dismiss>取消</button><button type="submit" id="cropApply">使用头像</button></footer></form>`;let o=e.querySelector("canvas"),c=o.getContext("2d",{alpha:!1}),l=e.querySelector("input"),h=r/2,u=a/2,d=null,f=()=>Math.min(r,a)/Number(l.value),v=()=>{l.value=1,h=r/2,u=a/2,g()};l.oninput=g,e.querySelector("#cropReset").onclick=v,o.ondblclick=v,o.onpointerdown=m=>{d||m.button!==0||(o.setPointerCapture(m.pointerId),d={id:m.pointerId,x:m.clientX,y:m.clientY})},o.onpointermove=m=>{if(d?.id!==m.pointerId)return;let p=f()/o.getBoundingClientRect().width;h-=(m.clientX-d.x)*p,u-=(m.clientY-d.y)*p,d.x=m.clientX,d.y=m.clientY,g()},o.onpointerup=o.onpointercancel=o.onlostpointercapture=m=>{d?.id===m.pointerId&&(d=null)},o.onkeydown=m=>{if(m.key==="Home"){v();return}let p={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[m.key];p&&(m.preventDefault(),h+=p[0]*f()/40,u+=p[1]*f()/40,g())},o.onwheel=m=>{m.preventDefault(),l.value=Number(l.value)-Math.sign(m.deltaY)*.14,g()},e.querySelector("[data-dismiss]").onclick=()=>e.close(),e.querySelector("form").onsubmit=m=>{m.preventDefault();let p=document.createElement("canvas");p.width=p.height=256;let M=p.getContext("2d");M.imageSmoothingQuality="high",M.drawImage(o,0,0,256,256);let y=p.toDataURL("image/jpeg",.88);y.length>11e4&&(y=p.toDataURL("image/jpeg",.7)),e.close(),t(y)},e.addEventListener("close",()=>{e.open||e.replaceChildren()},{once:!0}),g(),e.showModal()}finally{URL.revokeObjectURL(i)}}var Si=n=>document.getElementById(n),Rl=(n,e="")=>`<img class="driver-photo ${e}" src="${Qi(n)}" alt="" draggable="false">`,ni=(n,e,t="")=>`<button type="button" data-person="${n}" ${t}>${e}</button>`,Ti=(n,e,t,i,s="",r=!1)=>`<label class="personal-field">
    <span>${e}</span><input data-person-field="${n}" aria-label="${e}" autocomplete="off" spellcheck="false"
      type="${["number","tel"].includes(n)?"tel":"text"}" maxlength="${i}" placeholder="${s}" value="${We(t)}" ${r?"":"required"}></label>`,Ll=(n,e,t)=>`<button class="personal-switch" type="button" role="switch" aria-checked="${t}" data-person="${n}">${e}<i></i></button>`,_o=(n,e)=>ni(n,"＋ "+e,'class="add-item"'),ff=(n,e,t,i,s)=>`<div class="device-line">
  ${ni(t,`<strong>${We(n)}</strong><small>${s}</small>`,`data-i="${e}" aria-pressed="${i}"`)}
  ${ni("edit-"+t,"<span></span><span></span><span></span>",`class="paired-edit" aria-label="编辑 ${We(n)}" data-i="${e}"`)}</div>`;function jg(n,e,t){let i=e.places[t];return`<section>
    <h2>驾驶员资料 ${n.profiles.length<8?_o("new-driver","新增"):""}</h2>
    <div class="driver-strip">${n.profiles.map((s,r)=>ni("switch-driver",Rl(s.avatar)+"<span>"+We(s.name)+"</span>",`data-i="${r}" title="${We(s.name)}" aria-pressed="${e===s}"`)).join("")}</div>
    ${Ti("name","用户名",e.name,24)}
    ${Ll("show-photo","驻车显示头像和用户名",!e.saved)}
  </section>
  <section class="choose-photo">
    <h2>头像 ${ni("upload","上传图片",'class="add-item"')}</h2>
    <input type="file" id="avatarFile" hidden accept="image/jpeg,image/png,image/webp,image/avif,image/gif">
    <div class="portrait-choices">${_a.map(([s,r])=>ni("avatar",Rl(s),`data-avatar="${s}" title="${r}" aria-label="${r}" aria-pressed="${e.avatar===s}"`)).join("")}</div>
    <p>照片在本机裁剪，只保存缩略图。选择其他头像会替换当前头像。</p>
  </section>
  <section class="driver-places">
    <h2>常用地点<span>${t==="hf"?"合肥":t==="sh"?"上海":"附近"}</span></h2>
    ${i?["home","work"].map(s=>ni("place",`<span>${s==="home"?"住宅":"公司"}</span><b>${We(i[s])}</b><i>›</i>`,`data-slot="${s}"`)).join(""):"<p>切回合肥或上海离线地图，即可管理常用地点。</p>"}
  </section>
  <section>${Ti("vehicleName","车辆名称",n.vehicleName,24)}
    <p>在车机「控制 → 软件」中显示，所有驾驶员共用。</p>
  </section>
  ${n.profiles.length>1?ni("remove-driver","删除当前驾驶员",'class="remove-item"'):""}`}function Jg(n,e){let t=[e.phone,...e.devices];return`<section>
    <h2>手机<span class="personal-name">${We(e.name)}</span></h2>
    ${Ti("phone","手机名称",e.phone,32)}
    ${Ti("number","本机号码",e.number,26,"选填，仅用于模拟显示",!0)}
  </section>
  <section>
    ${Ll("bluetooth","蓝牙",n.bluetooth)}
    <div class="paired-list">${t.map((i,s)=>ff(i,s,"device",s===e.device&&n.bluetooth,(s?"媒体音频":"电话和媒体")+(s===e.device&&n.bluetooth?" · 已连接":""))).join("")}</div>
    ${e.devices.length<7?_o("new-device","添加蓝牙设备"):""}
  </section>
  <section>
    ${Ll("wifi","Wi-Fi",n.wifi)}
    <div class="paired-list">${n.networks.map((i,s)=>ff(i,s,"network",s===n.network&&n.wifi,s===n.network&&n.wifi?"已连接":"已保存")).join("")}</div>
    ${n.networks.length<8?_o("new-network","添加网络"):""}
  </section>
  <section><h2>移动网络<span id="signalPreview">${n.cellular} · ${n.signal} 格</span></h2>
    <div class="sim-choices">${["4G","5G","LTE"].map(i=>ni("cell",i,`aria-pressed="${n.cellular===i}"`)).join("")}</div>
    <label class="sim-level">信号强度<input type="range" min="0" max="5" value="${n.signal}" data-person-field="signal" aria-label="信号强度"></label>
    <p>手机和蓝牙设备跟随驾驶员。Wi-Fi 和移动网络由车辆共用。这里只改变演示画面，不扫描设备或读取密码。</p>
  </section>`}function Qg(n){return`<section>
    <h2>通讯录 ${n.contacts.length<24?_o("new-contact","新增联系人"):""}</h2>
    <div class="contact-owner">${Rl(n.avatar)}<div><strong>${We(n.name)}</strong><small>${We(n.phone)}</small></div></div>
    <div class="paired-list">${n.contacts.map((e,t)=>ni("edit-contact",`<i>${We(e.initial)}</i><span><strong>${We(e.name)}</strong><small>${We(e.phone)}</small></span><b>›</b>`,`class="contact-edit" data-i="${t}"`)).join("")}</div>
    <p>点击联系人可编辑姓名、号码和备注。通讯录只用于本机模拟通话，不会读取手机联系人。</p>
  </section>`}function Pl({state:n,onPersonal:e,roadMap:t}){let i=Si("personalOptions"),s=Si("paramTabs"),r=Si("personalDialog"),a=Si("prefStatus"),o="car",c=null,l=!0;function h(A=""){a.textContent=A||(l?"":"浏览器存储空间不足或已禁用，修改仅在本次打开时有效。"),a.hidden=!a.textContent}function u(A=!1){if(c=It(n),o==="car"){i.replaceChildren();return}let E=A?0:i.scrollTop;i.innerHTML=o==="driver"?jg(n,c,t.city):o==="devices"?Jg(n,c):Qg(c),i.scrollTop=E;let C=i.querySelector(".driver-strip [aria-pressed=true]");C&&(C.parentNode.scrollLeft=C.offsetLeft-C.parentNode.clientWidth/2+C.clientWidth/2)}function d(A="car"){if(["car","driver","devices","contacts"].includes(A)){o=A;for(let E of s.children)E.setAttribute("aria-pressed",String(E.dataset.page===o));Si("carParameters").hidden=o!=="car",i.hidden=o==="car",Si("defaultParameters").textContent=o==="car"?"恢复默认":o==="driver"?"还原资料":o==="devices"?"还原设备":"还原通讯录",h(),u(!0)}}function f(A=!0){l=e(),h(),A&&u()}function g(){o!=="car"&&!i.hidden&&c!==It(n)&&u(!0)}function v(A,E,C,b,S="保存"){r.innerHTML=`<form method="dialog" autocomplete="off">
      <h2 id="personalHeading">${We(A)}</h2>${E}
      <p class="dialog-error" role="alert" hidden></p>
      ${b?ni("remove","删除",'class="remove-item"'):""}
      <footer><button type="button" data-dismiss>取消</button><button type="submit">${S}</button></footer>
    </form>`;let I=r.querySelector("form");r.querySelector("[data-dismiss]").onclick=()=>r.close(),b&&(r.querySelector(".remove-item").onclick=()=>{r.close(),b()}),I.onsubmit=O=>{O.preventDefault();let G=Object.fromEntries([...I.querySelectorAll("input")].map(J=>[J.dataset.personField,J.value.trim()])),Z=[...I.querySelectorAll("[required]")].find(J=>!J.value.trim()),D=Z?"请填写"+Z.getAttribute("aria-label"):C(G);if(D){let J=r.querySelector(".dialog-error");J.textContent=D,J.hidden=!1,Z?.focus();return}r.close(),f()},r.showModal();let W=r.querySelector("input");W?.focus(),W?.select()}function m(A,E,C,b="删除"){v(A,`<p>${We(E)}</p>`,C,null,b),r.querySelector("[type=submit]").classList.add("destructive")}function p(){let A=It(n),E=Us();if(o==="driver")m("还原驾驶员资料？","自定义驾驶员、头像、常用地点、手机、蓝牙设备和通讯录将被示例资料替换，车辆名称也会还原。",()=>{n.profiles=E.profiles,n.profile=E.profile,n.vehicleName=E.vehicleName},"还原");else if(o==="devices")m("还原设备？","将还原当前驾驶员的手机及蓝牙设备，以及共享的 Wi-Fi 列表和移动网络。",()=>{let C=E.profiles.find(b=>b.name===A.name)||E.profiles[0];Object.assign(A,{phone:C.phone,number:"",devices:[],device:0}),Object.assign(n,{networks:E.networks,network:0,cellular:"4G",signal:4,wifi:!0,bluetooth:!0})},"还原");else if(o==="contacts")m("还原通讯录？","当前驾驶员的联系人将被示例通讯录替换。",()=>{A.contacts=E.profiles[0].contacts},"还原");else return!1;return!0}function M(A){let E=It(n),C=t.city,b=E.places[C];if(!b||!(A in b))return;let S=A==="home"?"住宅":"公司";r.innerHTML=`<form class="place-search" method="dialog" autocomplete="off">
      <h2 id="personalHeading">设置${S}</h2>
      <p>${C==="hf"?"合肥":"上海"} · 当前为${We(b[A])}</p>
      <input id="placeQuery" type="search" aria-label="搜索常用地点" placeholder="输入地名、车站或道路" maxlength="60">
      <div class="place-hits"></div>
      <footer><button type="button" data-dismiss>取消</button><button type="button" data-restore>恢复默认</button></footer>
    </form>`;let I=Si("placeQuery"),W=r.querySelector(".place-hits"),O;function G(D){!D||C!==t.city||(b[A]=D,r.close(),f())}function Z(){O=t.search(I.value).filter(D=>D.name.length<=120),W.innerHTML=O.map((D,J)=>`<button type="button" data-hit="${J}"><strong>${We(D.name)}</strong><small>${We(D.address)}</small></button>`).join("")||"<p>当前地图范围内没有匹配地点</p>",W.scrollTop=0}W.onclick=D=>{let J=D.target.closest("[data-hit]");J&&G(O[Number(J.dataset.hit)].name)},r.querySelector("[data-dismiss]").onclick=()=>r.close(),r.querySelector("[data-restore]").onclick=()=>G(Cl[C][A]),r.querySelector("form").onsubmit=D=>{D.preventDefault(),G(O[0]?.name)},I.oninput=D=>{D.isComposing||Z()},I.oncompositionend=Z,Z(),r.showModal(),I.focus()}function y(A,E){let C=It(n),b=A?n.networks:C.devices,S=A?E:E-1,I=E===void 0,W=!A&&E===0,O=A?"Wi-Fi 网络":W?"手机":"蓝牙设备",G=I?"":W?C.phone:b[S],Z=I||W?null:()=>m("删除"+O+"？","将移除“"+G+"”。",()=>{b.splice(S,1),A?(E===n.network&&(n.wifi=!1),E<=n.network&&(n.network=Math.max(0,n.network-1))):E===C.device?C.device=0:E<C.device&&C.device--});v((I?"添加":"编辑")+O,Ti("label",A?"网络名称":W?"手机名称":"设备名称",G,32),({label:D})=>{if(D!==G&&(b.includes(D)||!A&&D===C.phone))return"该名称已存在，请换一个名称";if(W){C.phone=D;return}I?(b.push(D),A?(n.network=b.length-1,n.wifi=!0):(C.device=b.length,n.bluetooth=!0)):b[S]=D},Z,I?"添加并连接":"保存")}function x(A){let E=It(n),C=E.contacts[A],b=C?()=>m("删除联系人？","将从当前驾驶员的通讯录移除“"+C.name+"”。",()=>{E.contacts.splice(A,1)}):null;v(C?"编辑联系人":"新增联系人",Ti("name","姓名",C?.name,24)+Ti("tel","电话号码",C?.phone,26)+Ti("note","备注",C?.note,32,"选填",!0),({name:S,tel:I,note:W})=>{let O={name:S,phone:I,note:W,initial:Array.from(S)[0]};C?Object.assign(C,O):E.contacts.push({...O,id:"c"+Date.now().toString(36)})},b)}s.onclick=A=>{let E=A.target.closest("[data-page]");E&&d(E.dataset.page)},i.onclick=A=>{let E=A.target.closest("[data-person]");if(!E)return;let C=E.dataset.i===void 0?void 0:Number(E.dataset.i),b=It(n);switch(E.dataset.person){case"switch-driver":n.profile=n.profiles[C].name;break;case"new-driver":return v("新增驾驶员",Ti("name","用户名","",24,"输入驾驶员名称"),({name:I})=>{if(n.profiles.some(O=>O.name===I))return"该驾驶员已存在";let W=_a.find(([O])=>!n.profiles.some(G=>G.avatar===O))[0];n.profiles.push(ya(I,W,I+"的手机")),n.profile=I},null,"新增并切换");case"remove-driver":return m("删除驾驶员？","“"+b.name+"”的头像、手机、蓝牙设备和通讯录将一并删除。",()=>{n.profiles.splice(n.profiles.indexOf(b),1),n.profile=n.profiles[0].name});case"place":return M(E.dataset.slot);case"show-photo":b.saved=!b.saved;break;case"avatar":b.avatar=E.dataset.avatar,b.saved=!1;break;case"upload":Si("avatarFile").click();return;case"bluetooth":n.bluetooth=!n.bluetooth;break;case"wifi":if(!n.networks.length)return y(!0);n.wifi=!n.wifi;break;case"cell":n.cellular=E.textContent;break;case"network":n.network=C,n.wifi=!0;break;case"device":b.device=C,n.bluetooth=!0;break;case"edit-network":case"new-network":return y(!0,C);case"edit-device":case"new-device":return y(!1,C);case"edit-contact":case"new-contact":return x(C);default:return}f(),[...i.querySelectorAll("[data-person]")].find(I=>I.dataset.person===E.dataset.person&&I.dataset.i===E.dataset.i&&I.dataset.avatar===E.dataset.avatar&&(E.dataset.person!=="cell"||I.textContent===E.textContent))?.focus({preventScroll:!0})},i.addEventListener("change",async A=>{let E=A.target;if(E.id!=="avatarFile")return;let C=E.files?.[0];if(!C)return;E.value="";let b=It(n);try{await df(C,r,S=>{n.profiles.includes(b)&&(b.avatar=S,b.saved=!1,f())})}catch(S){h(S.message||"无法读取图片，请重新选择")}});function P(A){let E=A.dataset.personField;if(!E)return;let C=It(n),b=A.value.trim(),S="";if(A.required&&!b?S="请填写"+A.getAttribute("aria-label"):E==="name"&&n.profiles.some(I=>I!==C&&I.name===b)?S="该驾驶员已存在":E==="phone"&&C.devices.includes(b)&&(S="设备名称已存在"),A.setAttribute("aria-invalid",String(!!S)),S){h(S);return}if(E==="name"){if(b===C.name){h();return}n.profile=C.name=b,C.saved=!1;let I=i.querySelector(".driver-strip [aria-pressed=true]");I.title=b,I.querySelector("span").textContent=b,i.querySelector('[data-person="show-photo"]').setAttribute("aria-checked","true")}else E==="vehicleName"?n.vehicleName=b:E==="signal"?(n.signal=Number(b),Si("signalPreview").textContent=n.cellular+" · "+n.signal+" 格"):E==="phone"?(C.phone=b,i.querySelector(".paired-list strong").textContent=b,i.querySelector(".paired-edit").setAttribute("aria-label","编辑 "+b)):E==="number"&&(C.number=b);f(!1)}return i.addEventListener("input",A=>{A.isComposing||P(A.target)}),i.addEventListener("compositionend",A=>P(A.target)),i.addEventListener("focusout",A=>{let E=A.target,C=E.dataset.personField;C&&(E.value=(C==="vehicleName"||C==="signal"?n:It(n))[C],E.getAttribute("aria-invalid")==="true"&&h("已保留原来的"+E.getAttribute("aria-label")),E.removeAttribute("aria-invalid"))}),i.addEventListener("keydown",A=>{A.key==="Enter"&&!A.isComposing&&A.target.dataset.personField&&A.target.blur()}),{select:d,reset:p,refresh:g,redraw:u}}function pf(n,e=n.battery){return Math.round(e*n.ratedRange/100)}var un=n=>pi(n,"ic"),Ma=[["quick","控制","controlCN"],["dynamics","动态","carFront"],["charging","充电","chargeBolt"],["assist","辅助驾驶","steering"],["locks","车锁","lockSolid"],["lights","车灯","sun"],["seats","座椅","seat"],["display","显示","displayCN"],["voice","语音","micCN"],["schedule","预约","scheduleCN"],["safety","安全","info"],["service","服务","wrench"],["software","软件","arrowDown"],["climate","空调","fanCN"]].map(([n,e,t])=>({id:n,label:e,icon:t})),nn=(n,e,t,i=!1,s="")=>`<button type="button" data-ctrl="${e}" data-value="${t}" ${s} aria-pressed="${!!i}">${n}</button>`,Gt=(n,e,t,i,s,r="")=>nn(`<span class="control-glyph">${un(e)}${t==="adjust"?un("adjustmentCN"):""}</span>${n}${r?"<small>"+r+"</small>":""}`,t,i,s),e0=(n,e,t)=>nn(n,"toggle",e,t[e]),gf=[["off",un("sun")+" 关","关闭车灯"],["parking",un("parkLights"),"驻车灯"],["on",un("beamCN"),"近光灯"],["auto","自动","自动车灯"]];function Mo(n,e,t){return t.map(i=>{let[s,r,a]=Array.isArray(i)?i:[i,i];return nn(r,"set",s,n[e]===s,`data-key="${e}" ${a?'aria-label="'+a+'"':""}`)}).join("")}function vf(n){let e=[["off",un("wiperCN")+" 关"],["auto","自动"],"I","II","III","IIII"],t=(i,s)=>Mo(n,i,s);return`<section class="quick-cn" aria-label="车辆控制">
    <div class="paired-row">
      <div class="cn-row light-row">${t("lights",gf)}</div>
      <div class="cn-row auto-lamp">${nn(un("autoBeam"),"toggle","autoHighBeam",n.autoHighBeam,'aria-label="自动远光灯"')}</div>
    </div>
    <div class="cn-row lock-row">
      ${Gt(n.mirrorsFolded?"展开后视镜":"折叠后视镜","foldCN","toggle","mirrorsFolded",n.mirrorsFolded)}
      ${Gt("儿童锁","childLockCN","toggle","childLock",n.childLock,n.childLock?"开":"关")}
      ${Gt("车窗锁","windowLockCN","toggle","windowLock",n.windowLock)}
      ${Gt(n.gloveOpen?"关闭手套箱":"手套箱","gloveCN","toggle","gloveOpen",n.gloveOpen)}
    </div>
    <div class="cn-row wiper-row">${t("wiper",e)}</div>
    <div class="six-controls">
      <div class="cn-row">${Gt("后视镜","foldCN","adjust","mirror")}${Gt("转向","steering","adjust","steer")}</div>
      <div class="cn-row">${Gt(n.recording?"正在录制":"开始录制","recordCN","toggle","recording",n.recording)}${Gt("哨兵","sentry","toggle","sentry",n.sentry)}</div>
      <div class="cn-row">${Gt("洗车","carFront","toggle","wash",n.wash)}${Gt("空挡","neutralCN","neutral","N",n.gear==="N","长按")}</div>
    </div>
    <div class="paired-row">
      <label class="cn-row brightness"><input type="range" aria-label="屏幕亮度" min="10" max="100" id="brightness" value="${n.brightness}" style="--light:${n.brightness}%">${un("sun")}</label>
      <div class="cn-row auto-bright">${e0("自动","autoBrightness",n)}</div>
    </div>
  </section>`}function Nl(n,e,t,i){let[s,r]={amps:[5,16],lowThreshold:[5,30],volume:[0,10]}[e];return`<div class="cn-step">${nn(un("minus"),"stepCN",-1,!1,`data-key="${e}" ${t<=s?"disabled":""} aria-label="降低${n}"`)}<span>${t} ${i}</span>${nn(un("plus"),"stepCN",1,!1,`data-key="${e}" ${t>=r?"disabled":""} aria-label="增加${n}"`)}</div>`}function xf(n){return`<div class="charging-cn">
    <strong>${pf(n)} km</strong>
    <div class="charge-cn-card">
      <label for="ctrlChargeLimit">充电限值<span>:</span> <output id="ctrlChargeLimitOut">${n.chargeLimit}%</output></label>
      <div class="charge-cn-ticks">${[10,20,30,40,50,60,70,80,90].map(e=>'<span style="left:'+e+'%">'+(e%20===0?e:"")+"</span>").join("")}</div>
      <input id="ctrlChargeLimit" aria-label="充电上限" type="range" min="0" max="100" value="${n.chargeLimit}" step="1" style="--fill:${n.battery}%">
      <div class="charge-cn-current">${un("plug")}此地点的充电电流${Nl("电流","amps",n.amps,"A")}</div>
      <div class="charge-cn-actions">
        ${nn(un("unplug")+(n.chargePortOpen?"关闭充电接口":"打开充电接口"),"part","chargePortOpen")}
        ${n.chargePortOpen?nn(n.charging?"停止充电":"模拟充电","charge-toggle","",n.charging):""}
      </div>
    </div>
    <h3>${un("scheduleCN")}预约在此地点充电</h3>
    <div class="cn-row book-charge">${nn(n.scheduled?"已预约 "+n.scheduleTime:"预约","go-cat","schedule")}</div>
    <button type="button" class="charge-hints" data-ctrl="go-charging">超级充电提示</button>
    <div class="low-battery">
      <h3>${un("battery")}低电量模式 ${un("info")}</h3><h3>自动阈值</h3>
      <div class="cn-row">${nn("开","set","on",n.lowBattery==="on",'data-key="lowBattery"')}${nn("自动","set","auto",n.lowBattery==="auto",'data-key="lowBattery"')}</div>
      ${Nl("阈值","lowThreshold",n.lowThreshold,"%")}
    </div>
  </div>`}function mf(n){let e=(t,i)=>Gt(t,"seatHeat","seat",i,n.seatHeat[i],"加热 "+(n.seatHeat[i]||"关"));return`<div class="cn-row seat-cn">${e("主驾","driver")}${e("副驾","passenger")}</div>`}function Il(n,e,t){let i=e==="fan",s=i?"fan-step":"temp-step",r=i?n.fan:n[e+"Temp"],[a,o,c]=i?[1,7,1]:[15,28,.5],l=h=>nn(un(h<0?"minus":"plus"),s,h*c,!1,`data-side="${e}" aria-label="${h<0?"降低":"升高"}${t}" ${(h<0?r<=a:r>=o)?"disabled":""}`);return`<div class="climate-step">${t}<div class="cn-step">${l(-1)}<span>${i?r+" 档":r.toFixed(1)+"°"}</span>${l(1)}</div></div>`}function yf(n,e){let t=(o,c,l,h)=>`<div class="cn-row">${nn(o,c,l,h)}</div>`,i=(o,c,l="")=>`<div class="setting-switch">${nn('<span class="setting-text">'+o+(l?"<small>"+l+"</small>":"")+"</span><i></i>","toggle",c,e[c])}</div>`,s=(o,c)=>`<div class="cn-row choices-cn">${Mo(e,o,c)}</div>`,r=(o,c,l,h="")=>`<div class="drive-mode">
    <h3>${o}</h3>
    <div class="cn-row choices-cn" role="group" aria-label="${o}" style="--count:${l.length}">${Mo(e,c,l)}</div>
    ${h?"<p>"+h+"</p>":""}
  </div>`;return`<section class="section-cn" data-section="${n}">${{dynamics:()=>`<div class="dynamics-cn">
      ${r("加速模式","acceleration",[["chill","舒适"],["standard","标准"]])}
      ${r("转向重量","steer",[["comfort","轻"],["standard","标准"],["sport","重"]])}
      ${r("停止模式","stopMode",[["creep","缓行"],["hold","保持"]],e.stopMode==="hold"?"降低能量回收制动的适用车速，自动结合制动以使停稳车辆，进而最大程度提升续航里程":"在低速时，松开制动踏板，车辆会缓慢前行或后退")}
      ${r("能量回收制动","regen",[["low","低"],["standard","标准"]])}
      ${i("能量回收制动受限时启用制动 "+un("info"),"blendBraking")}
      ${i("脱困起步","slipStart","用于帮助车辆脱困于雪地、沙地或泥地")}
    </div>`,lights:()=>`<h3>外部灯光</h3>
      <div class="cn-row light-row">${Mo(e,"lights",gf)}</div>
      ${i("自动远光灯","autoHighBeam")}
      <h3>车内灯光</h3>
      ${i("车顶灯","domeLight")}
      ${i("环舱氛围灯","ambientOn")}`,locks:()=>`<h3>车锁</h3>
      <div class="cn-row lock-row">
        ${Gt(e.locked?"解锁":"锁车",e.locked?"lockSolid":"unlockSolid","lock","",e.locked)}
        ${Gt(e.mirrorsFolded?"展开后视镜":"折叠后视镜","foldCN","toggle","mirrorsFolded",e.mirrorsFolded)}
        ${Gt("鸣笛和闪灯","light","find","")}
      </div>
      ${i("离车后自动上锁","walkAwayLock")}
      ${i("儿童锁","childLock")}
      ${i("车窗锁","windowLock")}
      <h3>车身控制</h3>
      <div class="cn-row lock-row">
        ${Gt("前备箱","frunk","part","frunkOpen",e.frunkOpen,e.frunkOpen?"关闭":"打开")}
        ${Gt("后备箱","trunk","part","trunkOpen",e.trunkOpen,e.trunkOpen?"关闭":"打开")}
        ${Gt("充电接口","unplug","part","chargePortOpen",e.chargePortOpen,e.chargePortOpen?"关闭":"打开")}
      </div>`,climate:()=>`<h3>座舱温度</h3>
      ${i("自动恒温","climateAuto")}
      ${i("拆分温度","tempSplit")}
      ${Il(e,"driver","主驾温度")}
      ${Il(e,"passenger","副驾温度")}
      ${Il(e,"fan","风量")}
      <h3>空调与除霜</h3>
      <div class="cn-row lock-row">
        ${Gt("A/C 制冷","snow","toggle","acOn",e.acOn)}
        ${Gt("前挡除霜","windshield","toggle","defrostFront",e.defrostFront)}
        ${Gt("后挡除霜","rearDefog","toggle","defrostRear",e.defrostRear)}
        ${Gt("宠物模式","pet","pet","",e.petMode)}
      </div>
      <h3>座椅加热</h3>${mf(e)}`,assist:()=>`<h3>辅助驾驶功能</h3>
      ${s("assist",["主动巡航控制","自动辅助转向"])}
      <h3>安全功能</h3>
      ${i("盲区摄像头","blindSpot")}
      ${i("前撞预警","collisionWarn")}
      ${i("车道偏离防避","laneGuard")}
      `,seats:()=>`<h3>座椅调节</h3>${mf(e)}${i("方向盘加热","wheelHeat")}${t("温度调节","go-cat","climate")}`,display:()=>`<h3>显示模式</h3>${s("displayMode",["日间","夜间","自动"])}
      ${i("自动调节亮度","autoBrightness")}${i("24 小时制","time24")}
      <h3>车辆颜色</h3><div class="colors-cn">${Cn.map(o=>nn(`<i style="background:${o.hex}"></i>${o.name}`,"set",o.id,o.id===e.paint,'data-key="paint"')).join("")}</div>
      ${t("重置车辆视角","reset-view","")}`,voice:()=>`<h3>语音控制</h3>${i("语音导航","voiceNav")}${i("播报消息","messageRead")}
      <h3>导航音量</h3>${Nl("音量","volume",e.volume,"")}<p>语音与消息服务未连接。</p>`,schedule:()=>`<h3>预约</h3>${i("预约充电","scheduled")}
      <label class="time-cn">开始时间<input id="scheduleTime" type="time" value="${e.scheduleTime}"></label>
      ${i("出发前预设温度","precondition")}${t("充电设置","go-cat","charging")}`,safety:()=>`<h3>安全</h3>${i("哨兵模式","sentry")}${i("行车记录仪","recording")}${i("离车后自动上锁","walkAwayLock")}
      ${t("儿童安全锁","go-cat","locks")}${t("宠物模式","pet","")}`,service:()=>`<h3>服务</h3>${t("洗车模式","toggle","wash",e.wash)}${t("胎压","tyres","")}
      ${t("鸣笛和闪灯","find","")}${t("重置车辆视角","reset-view","")}
      <h3>车身控制</h3><div class="cn-row">${nn(e.doorsOpen?"关闭车门":"打开车门","part","doorsOpen")}
      ${nn("前备箱","part","frunkOpen")}${nn("后备箱","part","trunkOpen")}</div>`,software:()=>`<h3 class="model-name"><button type="button" data-manage="driver" title="编辑车辆名称">${We(e.vehicleName)}</button></h3><img class="version-photo" src="${Ji(e)}" alt="Model 3 车辆外观">
      <h3>${e.vehicleName==="Model 3"?"":"Model 3 · "}后轮驱动版</h3><p>里程表　${e.odometer} km</p><p>简体中文　中国大陆</p>
      <p>本地界面演示　数据未与真实车辆同步</p>`}[n]?.()||""}</section>`}var Dl=new WeakMap,t0=[86,60,45,38,34,29,25,18,12];function n0(n){if(Dl.has(n))return Dl.get(n);let e=new Map,t=(i,s)=>{let r=i*65536+s;return e.has(r)||e.set(r,{xy:[i,s],edges:[],arrivals:0}),e.get(r)};for(let i of n.roads){let[s,r,a]=i;if(!(s>8||a&16))for(let o=3;o<i.length-2;o+=2){let c=t(i[o],i[o+1]),l=t(i[o+2],i[o+3]),h=Math.hypot(i[o]-i[o+2],i[o+1]-i[o+3])/2;if(h===0)continue;let u=h*3.6/(a&2?28:t0[s]);c.edges.push({to:l,cost:u,meters:h,name:r,kind:s}),l.arrivals++,a&1||(l.edges.push({to:c,cost:u,meters:h,name:r,kind:s}),c.arrivals++)}}return Dl.set(n,e),e}function _f(n,[e,t],i){let s=[];for(let r of n.values()){if(i?!r.edges.length:!r.arrivals)continue;let a=Math.hypot(e-r.xy[0],t-r.xy[1])/2;a>550||(r.edges.length&&r.edges.every(o=>o.kind<=1)&&(a+=115),s.push({n:r,d:a}))}return s.sort((r,a)=>r.d-a.d).slice(0,16)}function Mf(n,e){let t=n.length;for(;t;){let i=t-1>>1;if(n[i].cost<=e.cost)break;n[t]=n[i],t=i}n[t]=e}function i0(n){let e=n[0],t=n.pop();if(!n.length)return e;let i=0;for(;i*2+1<n.length;){let s=i*2+1;if(s+1<n.length&&n[s+1].cost<n[s].cost&&s++,n[s].cost>=t.cost)break;n[i]=n[s],i=s}return n[i]=t,e}function bf(n,e,t=[0,0]){let i=n0(n),s=new Map,r=new Map,a=[],o=_f(i,t,!0),c=new Map(_f(i,e.xy,!1).map(({n:p,d:M})=>[p,M]));if(!o.length||!c.size)return null;for(let{n:p,d:M}of o){let y=M*1.25;Mf(a,{node:p,cost:y}),s.set(p,y)}let l,h=1/0;for(;a.length;){let{node:p,cost:M}=i0(a);if(M>h)break;if(M===s.get(p)){c.has(p)&&M+c.get(p)*1.25<h&&(h=M+c.get(p)*1.25,l=p);for(let y of p.edges){let x=M+y.cost;x>=(s.get(y.to)??1/0)||(s.set(y.to,x),r.set(y.to,{from:p,edge:y}),Mf(a,{node:y.to,cost:x}))}}}if(!l)return null;let u=[l.xy],d=[],f=0,g=0;for(;r.has(l);){let{from:p,edge:M}=r.get(l);f+=M.meters,g+=M.cost;let y=n.names[M.name]||(M.kind===0?"匝道":"无名道路");d.length&&d[0].name===y?d[0].meters+=M.meters:d.unshift({name:y,meters:M.meters}),u.push(p.xy),l=p}u.reverse();let v=p=>p<950?Math.max(1,Math.round(p))+" m":(p/1e3).toFixed(1)+" km",m=d.filter(p=>p.meters>50).slice(0,3).map(p=>({instruction:p.name,dist:v(p.meters),icon:"nav"}));return{points:u,steps:m,eta:Math.max(1,Math.ceil(g/60)),km:(f/1e3).toFixed(1),battery:Math.ceil(f/4600),nearby:f<10}}function es(n,e){this.x=n,this.y=e}es.prototype={clone(){return new es(this.x,this.y)},add(n){return this.clone()._add(n)},sub(n){return this.clone()._sub(n)},multByPoint(n){return this.clone()._multByPoint(n)},divByPoint(n){return this.clone()._divByPoint(n)},mult(n){return this.clone()._mult(n)},div(n){return this.clone()._div(n)},rotate(n){return this.clone()._rotate(n)},rotateAround(n,e){return this.clone()._rotateAround(n,e)},matMult(n){return this.clone()._matMult(n)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(n){return this.x===n.x&&this.y===n.y},dist(n){return Math.sqrt(this.distSqr(n))},distSqr(n){let e=n.x-this.x,t=n.y-this.y;return e*e+t*t},angle(){return Math.atan2(this.y,this.x)},angleTo(n){return Math.atan2(this.y-n.y,this.x-n.x)},angleWith(n){return this.angleWithSep(n.x,n.y)},angleWithSep(n,e){return Math.atan2(this.x*e-this.y*n,this.x*n+this.y*e)},_matMult(n){let e=n[0]*this.x+n[1]*this.y,t=n[2]*this.x+n[3]*this.y;return this.x=e,this.y=t,this},_add(n){return this.x+=n.x,this.y+=n.y,this},_sub(n){return this.x-=n.x,this.y-=n.y,this},_mult(n){return this.x*=n,this.y*=n,this},_div(n){return this.x/=n,this.y/=n,this},_multByPoint(n){return this.x*=n.x,this.y*=n.y,this},_divByPoint(n){return this.x/=n.x,this.y/=n.y,this},_unit(){return this._div(this.mag()),this},_perp(){let n=this.y;return this.y=this.x,this.x=-n,this},_rotate(n){let e=Math.cos(n),t=Math.sin(n),i=e*this.x-t*this.y,s=t*this.x+e*this.y;return this.x=i,this.y=s,this},_rotateAround(n,e){let t=Math.cos(n),i=Math.sin(n),s=e.x+t*(this.x-e.x)-i*(this.y-e.y),r=e.y+i*(this.x-e.x)+t*(this.y-e.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:es};es.convert=function(n){if(n instanceof es)return n;if(Array.isArray(n))return new es(+n[0],+n[1]);if(n.x!==void 0&&n.y!==void 0)return new es(+n.x,+n.y);throw new Error("Expected [x, y] or {x, y} point format")};var Af=class{constructor(n,e,t,i,s){this.properties={},this.extent=t,this.type=0,this.id=void 0,this._pbf=n,this._geometry=-1,this._keys=i,this._values=s,n.readFields(s0,this,e)}loadGeometry(){let n=this._pbf;n.pos=this._geometry;let e=n.readVarint()+n.pos,t=[],i,s=1,r=0,a=0,o=0;for(;n.pos<e;){if(r<=0){let c=n.readVarint();s=c&7,r=c>>3}if(r--,s===1||s===2)a+=n.readSVarint(),o+=n.readSVarint(),s===1&&(i&&t.push(i),i=[]),i&&i.push(new es(a,o));else if(s===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${s}`)}return i&&t.push(i),t}bbox(){let n=this._pbf;n.pos=this._geometry;let e=n.readVarint()+n.pos,t=1,i=0,s=0,r=0,a=1/0,o=-1/0,c=1/0,l=-1/0;for(;n.pos<e;){if(i<=0){let h=n.readVarint();t=h&7,i=h>>3}if(i--,t===1||t===2)s+=n.readSVarint(),r+=n.readSVarint(),s<a&&(a=s),s>o&&(o=s),r<c&&(c=r),r>l&&(l=r);else if(t!==7)throw new Error(`unknown command ${t}`)}return[a,c,o,l]}toGeoJSON(n,e,t){let i=this.extent*Math.pow(2,t),s=this.extent*n,r=this.extent*e,a=this.loadGeometry();function o(u){return[(u.x+s)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+r)*2/i)*Math.PI))-90]}function c(u){return u.map(o)}let l;if(this.type===1){let u=[];for(let f of a)u.push(f[0]);let d=c(u);l=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);l=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=a0(a),d=[];for(let f of u)d.push(f.map(c));l=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let h={type:"Feature",geometry:l,properties:this.properties};return this.id!=null&&(h.id=this.id),h}};Af.types=["Unknown","Point","LineString","Polygon"];function s0(n,e,t){n===1?e.id=t.readVarint():n===2?r0(t,e):n===3?e.type=t.readVarint():n===4&&(e._geometry=t.pos)}function r0(n,e){let t=n.readVarint()+n.pos;for(;n.pos<t;){let i=e._keys[n.readVarint()],s=e._values[n.readVarint()];e.properties[i]=s}}function a0(n){let e=n.length;if(e<=1)return[n];let t=[],i,s;for(let r=0;r<e;r++){let a=o0(n[r]);a!==0&&(s===void 0&&(s=a<0),s===a<0?(i&&t.push(i),i=[n[r]]):i&&i.push(n[r]))}return i&&t.push(i),t}function o0(n){let e=0;for(let t=0,i=n.length,s=i-1,r,a;t<i;s=t++)r=n[t],a=n[s],e+=(a.x-r.x)*(r.y+a.y);return e}var c0=class{constructor(n,e){this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=n,this._keys=[],this._values=[],this._features=[],n.readFields(l0,this,e),this.length=this._features.length}feature(n){if(n<0||n>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[n];let e=this._pbf.readVarint()+this._pbf.pos;return new Af(this._pbf,e,this.extent,this._keys,this._values)}};function l0(n,e,t){n===15?e.version=t.readVarint():n===1?e.name=t.readString():n===5?e.extent=t.readVarint():n===2?e._features.push(t.pos):n===3?e._keys.push(t.readString()):n===4&&e._values.push(h0(t))}function h0(n){let e=null,t=n.readVarint()+n.pos;for(;n.pos<t;){let i=n.readVarint()>>3;e=i===1?n.readString():i===2?n.readFloat():i===3?n.readDouble():i===4?n.readVarint64():i===5?n.readVarint():i===6?n.readSVarint():i===7?n.readBoolean():null}if(e==null)throw new Error("unknown feature value");return e}var Ef=class{constructor(n,e){this.layers=n.readFields(u0,{},e)}};function u0(n,e,t){if(n===3){let i=new c0(t,t.readVarint()+t.pos);i.length&&(e[i.name]=i)}}var wf=23283064365386963e-26,d0=12,Sf=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),kl=0,bo=1,ba=2,wo=5,Cf=class{constructor(n=new Uint8Array(16)){this.buf=ArrayBuffer.isView(n)?n:new Uint8Array(n),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(n,e,t=this.length){for(;this.pos<t;){let i=this.readVarint(),s=i>>3,r=this.pos;this.type=i&7,n(s,e,this),this.pos===r&&this.skip(i)}return e}readMessage(n,e){return this.readFields(n,e,this.readVarint()+this.pos)}readFixed32(){let n=this.dataView.getUint32(this.pos,!0);return this.pos+=4,n}readSFixed32(){let n=this.dataView.getInt32(this.pos,!0);return this.pos+=4,n}readFixed64(){let n=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,n}readSFixed64(){let n=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,n}readFloat(){let n=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,n}readDouble(){let n=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,n}readVarint(n){let e=this.buf,t,i;return i=e[this.pos++],t=i&127,i<128||(i=e[this.pos++],t|=(i&127)<<7,i<128)||(i=e[this.pos++],t|=(i&127)<<14,i<128)||(i=e[this.pos++],t|=(i&127)<<21,i<128)?t:(i=e[this.pos],t|=(i&15)<<28,f0(t,n,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let n=this.readVarint();return n%2===1?(n+1)/-2:n/2}readBoolean(){return!!this.readVarint()}readString(){let n=this.readVarint()+this.pos,e=this.pos;return this.pos=n,n-e>=d0&&Sf?Sf.decode(this.buf.subarray(e,n)):E0(this.buf,e,n)}readBytes(){let n=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,n);return this.pos=n,e}readPackedVarint(n=[],e){let t=this.readPackedEnd();for(;this.pos<t;)n.push(this.readVarint(e));return n}readPackedSVarint(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readSVarint());return n}readPackedBoolean(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readBoolean());return n}readPackedFloat(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readFloat());return n}readPackedDouble(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readDouble());return n}readPackedFixed32(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readFixed32());return n}readPackedSFixed32(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readSFixed32());return n}readPackedFixed64(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readFixed64());return n}readPackedSFixed64(n=[]){let e=this.readPackedEnd();for(;this.pos<e;)n.push(this.readSFixed64());return n}readPackedEnd(){return this.type===ba?this.readVarint()+this.pos:this.pos+1}skip(n){let e=n&7;if(e===kl)for(;this.buf[this.pos++]>127;);else if(e===ba)this.pos=this.readVarint()+this.pos;else if(e===wo)this.pos+=4;else if(e===bo)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(n,e){this.writeVarint(n<<3|e)}realloc(n){let e=this.length||16;for(;e<this.pos+n;)e*=2;if(e!==this.length){let t=new Uint8Array(e);t.set(this.buf),this.buf=t,this.dataView=new DataView(t.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(n){this.realloc(4),this.dataView.setInt32(this.pos,n,!0),this.pos+=4}writeSFixed32(n){this.realloc(4),this.dataView.setInt32(this.pos,n,!0),this.pos+=4}writeFixed64(n){this.realloc(8),this.dataView.setInt32(this.pos,n&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(n*wf),!0),this.pos+=8}writeSFixed64(n){this.realloc(8),this.dataView.setInt32(this.pos,n&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(n*wf),!0),this.pos+=8}writeVarint(n){if(n=+n||0,n>268435455||n<0){m0(n,this);return}this.realloc(4),this.buf[this.pos++]=n&127|(n>127?128:0),!(n<=127)&&(this.buf[this.pos++]=(n>>>=7)&127|(n>127?128:0),!(n<=127)&&(this.buf[this.pos++]=(n>>>=7)&127|(n>127?128:0),!(n<=127)&&(this.buf[this.pos++]=n>>>7&127)))}writeSVarint(n){this.writeVarint(n<0?-n*2-1:n*2)}writeBoolean(n){this.writeVarint(+n)}writeString(n){n=String(n),this.realloc(n.length*4),this.pos++;let e=this.pos;this.pos=C0(this.buf,n,this.pos);let t=this.pos-e;t>=128&&Tf(e,t,this),this.pos=e-1,this.writeVarint(t),this.pos+=t}writeFloat(n){this.realloc(4),this.dataView.setFloat32(this.pos,n,!0),this.pos+=4}writeDouble(n){this.realloc(8),this.dataView.setFloat64(this.pos,n,!0),this.pos+=8}writeBytes(n){let e=n.length;this.writeVarint(e),this.realloc(e);for(let t=0;t<e;t++)this.buf[this.pos++]=n[t]}writeRawMessage(n,e){this.pos++;let t=this.pos;n(e,this);let i=this.pos-t;i>=128&&Tf(t,i,this),this.pos=t-1,this.writeVarint(i),this.pos+=i}writeMessage(n,e,t){this.writeTag(n,ba),this.writeRawMessage(e,t)}writePackedVarint(n,e){e.length&&this.writeMessage(n,x0,e)}writePackedSVarint(n,e){e.length&&this.writeMessage(n,y0,e)}writePackedBoolean(n,e){e.length&&this.writeMessage(n,b0,e)}writePackedFloat(n,e){e.length&&this.writeMessage(n,_0,e)}writePackedDouble(n,e){e.length&&this.writeMessage(n,M0,e)}writePackedFixed32(n,e){e.length&&this.writeMessage(n,w0,e)}writePackedSFixed32(n,e){e.length&&this.writeMessage(n,S0,e)}writePackedFixed64(n,e){e.length&&this.writeMessage(n,T0,e)}writePackedSFixed64(n,e){e.length&&this.writeMessage(n,A0,e)}writeBytesField(n,e){this.writeTag(n,ba),this.writeBytes(e)}writeFixed32Field(n,e){this.writeTag(n,wo),this.writeFixed32(e)}writeSFixed32Field(n,e){this.writeTag(n,wo),this.writeSFixed32(e)}writeFixed64Field(n,e){this.writeTag(n,bo),this.writeFixed64(e)}writeSFixed64Field(n,e){this.writeTag(n,bo),this.writeSFixed64(e)}writeVarintField(n,e){this.writeTag(n,kl),this.writeVarint(e)}writeSVarintField(n,e){this.writeTag(n,kl),this.writeSVarint(e)}writeStringField(n,e){this.writeTag(n,ba),this.writeString(e)}writeFloatField(n,e){this.writeTag(n,wo),this.writeFloat(e)}writeDoubleField(n,e){this.writeTag(n,bo),this.writeDouble(e)}writeBooleanField(n,e){this.writeVarintField(n,+e)}};function f0(n,e,t){let i=t.buf,s,r;if(r=i[t.pos++],s=(r&112)>>4,r<128||(r=i[t.pos++],s|=(r&127)<<3,r<128)||(r=i[t.pos++],s|=(r&127)<<10,r<128)||(r=i[t.pos++],s|=(r&127)<<17,r<128)||(r=i[t.pos++],s|=(r&127)<<24,r<128)||(r=i[t.pos++],s|=(r&1)<<31,r<128))return p0(n,s,e);throw new Error("Expected varint not more than 10 bytes")}function p0(n,e,t){return t?e*4294967296+(n>>>0):(e>>>0)*4294967296+(n>>>0)}function m0(n,e){let t,i;if(n>=0?(t=n%4294967296|0,i=n/4294967296|0):(t=~(-n%4294967296),i=~(-n/4294967296),t^4294967295?t=t+1|0:(t=0,i=i+1|0)),n>=18446744073709552e3||n<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");e.realloc(10),g0(t,i,e),v0(i,e)}function g0(n,e,t){t.buf[t.pos++]=n&127|128,n>>>=7,t.buf[t.pos++]=n&127|128,n>>>=7,t.buf[t.pos++]=n&127|128,n>>>=7,t.buf[t.pos++]=n&127|128,n>>>=7,t.buf[t.pos]=n&127}function v0(n,e){let t=(n&7)<<4;e.buf[e.pos++]|=t|((n>>>=3)?128:0),n&&(e.buf[e.pos++]=n&127|((n>>>=7)?128:0),n&&(e.buf[e.pos++]=n&127|((n>>>=7)?128:0),n&&(e.buf[e.pos++]=n&127|((n>>>=7)?128:0),n&&(e.buf[e.pos++]=n&127|((n>>>=7)?128:0),n&&(e.buf[e.pos++]=n&127)))))}function Tf(n,e,t){let i=e<=16383?1:e<=2097151?2:e<=268435455?3:Math.floor(Math.log(e)/(Math.LN2*7));t.realloc(i);for(let s=t.pos-1;s>=n;s--)t.buf[s+i]=t.buf[s]}function x0(n,e){for(let t=0;t<n.length;t++)e.writeVarint(n[t])}function y0(n,e){for(let t=0;t<n.length;t++)e.writeSVarint(n[t])}function _0(n,e){for(let t=0;t<n.length;t++)e.writeFloat(n[t])}function M0(n,e){for(let t=0;t<n.length;t++)e.writeDouble(n[t])}function b0(n,e){for(let t=0;t<n.length;t++)e.writeBoolean(n[t])}function w0(n,e){for(let t=0;t<n.length;t++)e.writeFixed32(n[t])}function S0(n,e){for(let t=0;t<n.length;t++)e.writeSFixed32(n[t])}function T0(n,e){for(let t=0;t<n.length;t++)e.writeFixed64(n[t])}function A0(n,e){for(let t=0;t<n.length;t++)e.writeSFixed64(n[t])}function E0(n,e,t){let i="",s=e;for(;s<t;){let r=n[s],a=null,o=r>239?4:r>223?3:r>191?2:1;if(s+o>t)break;let c,l,h;o===1?r<128&&(a=r):o===2?(c=n[s+1],(c&192)===128&&(a=(r&31)<<6|c&63,a<=127&&(a=null))):o===3?(c=n[s+1],l=n[s+2],(c&192)===128&&(l&192)===128&&(a=(r&15)<<12|(c&63)<<6|l&63,(a<=2047||a>=55296&&a<=57343)&&(a=null))):o===4&&(c=n[s+1],l=n[s+2],h=n[s+3],(c&192)===128&&(l&192)===128&&(h&192)===128&&(a=(r&15)<<18|(c&63)<<12|(l&63)<<6|h&63,(a<=65535||a>=1114112)&&(a=null))),a===null?(a=65533,o=1):a>65535&&(a-=65536,i+=String.fromCharCode(a>>>10&1023|55296),a=56320|a&1023),i+=String.fromCharCode(a),s+=o}return i}function C0(n,e,t){for(let i=0,s,r;i<e.length;i++){if(s=e.charCodeAt(i),s>55295&&s<57344)if(r)if(s<56320){n[t++]=239,n[t++]=191,n[t++]=189,r=s;continue}else s=r-55296<<10|s-56320|65536,r=null;else{s>56319||i+1===e.length?(n[t++]=239,n[t++]=191,n[t++]=189):r=s;continue}else r&&(n[t++]=239,n[t++]=191,n[t++]=189,r=null);s<128?n[t++]=s:(s<2048?n[t++]=s>>6|192:(s<65536?n[t++]=s>>12|224:(n[t++]=s>>18|240,n[t++]=s>>12&63|128),n[t++]=s>>6&63|128),n[t++]=s&63|128)}return t}function Lf(){return!window.isSecureContext||!navigator.geolocation?Promise.reject(new Error("此浏览器无法定位，请通过本机预览或 HTTPS 打开")):new Promise((n,e)=>{navigator.geolocation.getCurrentPosition(({coords:t})=>{let i=s=>Math.round(s*1e3)/1e3;if(!Number.isFinite(t.latitude)||!Number.isFinite(t.longitude)||Math.abs(t.latitude)>80||Math.abs(t.longitude)>180){e(new Error("当前区域超出地图范围"));return}n({lon:i(t.longitude),lat:i(t.latitude),coarse:t.accuracy>1500})},t=>e(new Error(t.code===1?"未获定位权限，已保留当前地图":t.code===3?"定位超时，已保留当前地图":"暂时无法定位，已保留当前地图")),{enableHighAccuracy:!1,timeout:1e4,maximumAge:18e4})})}function Pf([n,e],t){return[Math.round((t.lon-n)*222639*Math.cos(e*Math.PI/180)),Math.round((e-t.lat)*221800)]}var R0={motorway:0,trunk:1,primary:2,secondary:3,tertiary:4,minor:5,residential:5,unclassified:6,living_street:7,service:8,track:9,path:10,pedestrian:10},Rf={hospital:1,pharmacy:1,clinic:1,school:2,university:2,college:2,bank:3,atm:3,parking:4,charging_station:5,supermarket:6,shop:6,mall:6,hotel:7,lodging:7,tourism:8,park:9,garden:9,railway:10,station:10,bus:10,subway:10,car:13,townhall:14};function L0(n,e,t,i,s,r){for(let a of["water","landcover","landuse","park","building","waterway","transportation","transportation_name","poi","place","water_name"]){let o=n.layers[a];if(o)for(let c=0;c<o.length;c++){let l=o.feature(c),h=l.properties,u=h.class,d=String(h["name:zh-Hans"]||h["name:zh"]||h.name_zh||h.name||h.ref||"").trim().slice(0,70),f=R0[u],g=a==="transportation"||a==="transportation_name";if(g&&(l.type!==2||f===void 0)||l.type===1&&!d)continue;let v=l.loadGeometry();for(let m of v){if(m.length<1)continue;let p=m.map(M=>s(e+M.x/l.extent,t+M.y/l.extent));if(l.type===1){let[M,y]=p[0];if(Math.max(Math.abs(M),Math.abs(y))>i.radius*2)continue;let x=a==="place"?11:a==="water_name"?12:Rf[h.subclass]??Rf[u]??0;i.places.push([M,y,x,r(d)])}else if(g&&p.length>1){let M=(+h.oneway?1:0)|(h.ramp?2:0)|(h.brunnel==="tunnel"?8:0)|(h.access==="no"?16:0);+h.oneway==-1&&p.reverse();let y=[f,r(d),M,...p.flat()];a==="transportation_name"?d&&i.labels.push(y):i.roads.push(y)}else if(a==="waterway")i.water.push([u==="river"?8:2,...p.flat()]);else if(l.type===3&&p.length>2){let M=a==="water"?2:a==="building"?5:a==="park"||a==="landcover"||["forest","grass","recreation_ground","cemetery","village_green","park"].includes(u)?1:u==="residential"?3:4;i.land.push([M,...p.flat()])}}}}}async function If({lon:n,lat:e},t){let i=setTimeout(()=>t.abort(),2e4),s=async r=>{let a=await fetch(r,{signal:t.signal,referrerPolicy:"no-referrer",credentials:"omit",cache:"no-store"});if(!a.ok)throw new Error("地图服务暂不可用");return a};try{let a=(await(await s("https://tiles.openfreemap.org/planet")).json()).tiles?.[0];if(!a?.startsWith("https://tiles.openfreemap.org/planet/"))throw new Error("地图来源不可用");let o=40075016686e-3*Math.cos(e*Math.PI/180),c=Math.min(14,Math.floor(Math.log2(o/1250))),l=2**c,h=(n+180)/360*l,u=(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)*l/2,d=o/l,f=[Math.floor(h),Math.floor(u)],g=(P,A)=>[Math.round((P-h)*2*d),Math.round((A-u)*2*d)],v=Math.floor(d),m={names:[""],roads:[],labels:[],water:[],land:[],places:[],radius:v,extent:v},p=new Map([["",0]]),M=P=>(p.has(P)||(p.set(P,m.names.length),m.names.push(P)),p.get(P)),y=[];for(let P=-1;P<=1;P++)for(let A=-1;A<=1;A++){let E=f[0]+P,C=f[1]+A,b=a.replace("{z}",c).replace("{x}",(E+l)%l).replace("{y}",C);y.push({url:b,x:E,y:C,d:Math.max(Math.abs(P),Math.abs(A))})}y.sort((P,A)=>P.d-A.d);let x=await Promise.all(y.map(async({url:P,x:A,y:E})=>{let C=await(await s(P)).arrayBuffer();return{x:A,y:E,buffer:C}}));for(let{x:P,y:A,buffer:E}of x){if(t.signal.aborted)throw new Error("定位已取消");L0(new Ef(new Cf(new Uint8Array(E))),P,A,m,g,M),await new Promise(C=>setTimeout(C,0))}if(!m.roads.length&&!m.places.length)throw new Error("附近地图数据不足");return m.places.sort((P,A)=>Math.hypot(P[0],P[1])-Math.hypot(A[0],A[1])),m}finally{clearTimeout(i)}}var ts=-Math.atan2(.51565,.02536),Dn=Math.hypot(.51565,.02536)/2,kn={nearby:{label:"当前位置附近",city:"附近",angle:0,scale:.32,favorites:[]},hf:{label:"合肥包河",city:"合肥市",angle:ts,scale:Dn,favorites:["合肥南站","合肥市滨湖医院","包河花园A区","滨湖会展中心","包河汽车城","塘西河公园"]},sh:{label:"上海静安",city:"上海市",angle:0,scale:.195,favorites:["静安寺","静安嘉里中心","南京西路","人民广场","上海站","外滩","东方明珠电视塔"]}},Ai=(n,e)=>{let t=(n-1114)/Dn,i=(e-533)/Dn,s=Math.cos(ts),r=Math.sin(ts);return[Math.round(t*s+i*r),Math.round(-t*r+i*s)]},So=[[1316,90,3,"合肥科技农村商业|银行(义兴分理处)"],[1226,154,0,"义兴文化科技楼"],[1412,194,0,"东利新村"],[1333,242,0,"泰合大厦"],[1396,341,0,"华天大厦"],[1503,286,0,"方程豹"],[1160,367,0,"招商东望府"],[1334,386,0,"合肥包河|保时捷中心"],[1267,463,0,"合肥包河|仰望中心"],[1409,469,0,"上汽荣威|体验中心"],[1499,429,14,"安徽省汽车|应用研究会"],[1210,525,0,"理想汽车(合肥|包河零售中心)"],[1410,528,0,"广汽丰田"],[1170,584,0,"安徽风之星二手车|市场管理有限公司"],[1342,580,13,"安徽孚迪汽车|销售有限公司"],[1428,638,4,"停车场"],[1261,716,13,"瑞信尊选|二手车广场"],[1148,773,0,"长城汽车·哈弗皮|卡·销售服务店"],[1342,798,0,"长润大厦"],[1323,846,0,"众望小区"],[1162,862,0,"长白山路|人才公寓"],[1423,868,14,"玉东楼"],[649,304,0,"合肥公交集团|第一巴士公司"],[647,129,12,"小谷村"],[742,148,12,"刘采"],[865,344,12,"小郢"],[858,392,12,"顾冲"],[1001,697,12,"东李村"],[1311,604,12,"大塘店"],[1430,725,12,"院塘村"],[1058,885,12,"塘头吴"]].map(([n,e,t,i])=>({xy:Ai(n,e),kind:t,caption:i,name:i.replace("|","")}));var P0=(n,e)=>(n%e+e)%e,Ul=[[993,312,"合肥绕城高速",-89.5,22],[989,486,"合肥绕城高速",-89.5,22],[911,301,"南淝河路",-25.5,19],[1208,202,"南淝河路辅路",-19,19],[1348,136,"南淝河路",-24,20],[1469,361,"繁华大道",-86.3,20],[1214,325,"月潭路",-86,19],[1063,611,"哈尔滨路",-89,20],[654,579,"太平湖路",82.7,20],[675,750,"太平湖路",82,20],[685,864,"太平湖路",82,20]].map(([n,e,t,i,s])=>({xy:Ai(n,e),name:t,angle:i*Math.PI/180-ts,size:s})),I0=[[810,371,"入口"],[1057,225,"入口"],[983,588,"出口"]].map(([n,e,t])=>({xy:Ai(n,e),title:t})),N0=new DOMMatrix().scale(1/Dn).rotate(-ts*180/Math.PI).translate(-1114,-533);function ur(n){let e=new Path2D;return e.addPath(new Path2D(n),N0),e}var ns={bank:ur(`
    M1004 255L1025 249L1026 364L1006 379Z
    M1005 445L1017 431L1017 409L1028 403L1026 382L1072 372L1077 378L1070 477L1063 475L1066 392L1058 384L1042 388L1047 410L1036 427L1037 458L1027 494L1065 494L1063 570L1052 580L1055 629L1042 630L1034 581L1018 578L1016 615L1001 616Z
    M1078 815L1215 822L1212 922L1072 923L1088 868L1092 841Z
    M1470 512L1648 521L1640 640L1565 639L1568 601L1558 601L1554 647L1515 644L1515 604L1504 601L1502 565L1467 567Z
    M1423 735L1434 730L1431 786L1416 783Z M1497 640L1509 639L1503 725L1494 731Z
    M1215 827L1272 827L1266 943L1210 943Z M1044 826L1072 823L1078 883L1033 888Z
    M1140 380L1149 382L1146 451L1139 476L1131 475L1138 447Z`),ponds:ur(`
    M757 222Q771 209 806 214L802 250L779 260Z M838 260l11 -3 1 6 -11 3Z
    M1027 700Q1032 658 1042 663Q1056 680 1038 683L1030 699Z M1030 735Q1049 729 1048 746Q1045 756 1035 752Z
    M1093 924Q1168 892 1203 906L1211 924Z M608 389L615 421L619 418Z`),creeks:ur("M943 377L941 434L946 457L928 461L934 519L949 555L930 573L927 614L944 654L899 674L820 699L756 614L739 534L649 482 M648 481L696 507L736 532"),access:ur(`
    M609 168L636 117L659 98L692 91L706 143L723 182L744 201L756 264L765 338
    M745 200L740 102L730 53L723 3 M756 262L790 320
    M1094 304L1220 261L1318 250 M1220 261L1206 488 M1298 210L1389 219L1471 221
    M1319 253L1319 361L1468 369 M1309 366L1316 270 M1385 363L1386 490 M1413 308L1467 312 M1424 275L1465 278
    M1067 564L1305 570 M1186 487L1184 564 M1307 536L1465 544 M1387 543L1358 825
    M1368 686L1452 692 M1290 765L1363 764 M1286 823L1277 982 M1281 876L1444 882
    M1461 557L1570 560L1575 514 M1461 567L1503 569L1498 636L1512 642L1505 780 M1460 635L1645 648
    M1063 810L1097 828L1205 829 M1164 676L1173 735 M1425 828L1440 520
    M1063 683L1163 660L1299 633 M1163 660L1165 677 M1299 633L1318 631L1320 580
    M1359 813L1422 815L1429 750L1439 754 M1447 835L1576 840L1590 834
    M1454 823L1552 827L1610 821 M1476 586L1486 586L1481 625L1466 625
    M1511 521L1515 537L1564 539 M1280 849L1240 852L1242 828
    M1493 516L1500 461L1511 232L1527 140 M1301 631L1298 682L1360 685`),plaza:ur("M883 419C886 455 865 525 865 588Q866 650 880 718L886 718Q918 624 912 561C913 512 898 496 889 424Z"),divider:ur("M986 -45Q996 220 990 467T995 954 M625 430L740 379L850 330L964 279L1104 228L1210 184L1324 130L1490 68 M1486 62L1461 506L1445 918 M885 419Q894 521 884 613L880 687")};function D0(n,e,t){t<.08||(n.fillStyle=e.zones[1],n.fill(ns.bank),n.fillStyle=n.strokeStyle=e.zones[2],n.fill(ns.ponds),n.lineWidth=3.9/Dn,n.stroke(ns.creeks),!(t<.137)&&(n.lineWidth=5.9/Dn,n.strokeStyle=e.edge[7],n.stroke(ns.access),n.lineWidth=4.6/Dn,n.strokeStyle=e.roads[6],n.stroke(ns.access),n.fillStyle=e.ramp,n.fill(ns.plaza),n.strokeStyle=e.edge[2],n.lineWidth=1.1/Dn,n.stroke(ns.plaza)))}function k0(n,e,t,i,s){if(!(t<.126)){i==="hf"&&(n.strokeStyle=s.line,n.lineWidth=1/t,n.stroke(ns.divider)),n.strokeStyle=s.arrow,n.lineWidth=.98;for(let{values:r}of e){if(r[0]>4||!(r[2]&1)||r[2]&10)continue;let a=r[0]===0&&!(r[2]&2);n.globalAlpha=a?.82:.46;let o=124/t,c=o*.43;for(let l=3;l<r.length-2;l+=2){let h=r[l+2]-r[l],u=r[l+3]-r[l+1],d=Math.hypot(h,u);for(;c<d;)n.save(),n.translate(r[l]+h*c/d,r[l+1]+u*c/d),n.rotate(Math.atan2(u,h)),n.scale(1/t,1/t),n.beginPath(),n.moveTo(-4,0),n.lineTo(3,0),n.moveTo(.3,-1.5),n.lineTo(3,0),n.lineTo(.3,1.5),n.stroke(),n.restore(),c+=o;c-=d}}n.globalAlpha=1}}var Ol=class{constructor(e,t,i){this.values=e,this.offset=t,this.area=i,this.cached=null;let s=1/0,r=-1/0,a=1/0,o=-1/0;for(let c=t;c<e.length;c+=2){let l=e[c],h=e[c+1];s=Math.min(s,l),r=Math.max(r,l),a=Math.min(a,h),o=Math.max(o,h)}this.left=s,this.right=r,this.top=a,this.bottom=o}get path(){if(this.cached)return this.cached;let e=this.cached=new Path2D,t=this.values;e.moveTo(t[this.offset],t[this.offset+1]);for(let i=this.offset+2;i<t.length;i+=2)e.lineTo(t[i],t[i+1]);return this.area&&e.closePath(),e}},U0=()=>globalThis.scheduler?.yield?.()??new Promise(n=>setTimeout(n,0));async function To(n,e,t=!1){let i=[],s=performance.now();for(let r=0;r<n.length;r++)i.push(new Ol(n[r],e,t)),r%512===511&&performance.now()-s>7&&(await U0(),s=performance.now());return i}async function O0(n){let{roads:e,land:t,water:i}=n,s=h=>h.values[0]+(h.values[2]&2?1.6:0)+(h.values[2]&8?7:0),r=await To(e,3);r.sort((h,u)=>s(u)-s(h));let a=[0,3,4,1,1,2],o=await To(t,1,!0);o.sort((h,u)=>a[h.values[0]]-a[u.values[0]]);let c=await To(i,1),l=n.labels?await To(n.labels,3):null;return{raw:n,streets:r,streetLabels:l,streams:c,zones:o}}var Nf={day:{base:"#f7f7f6",zones:["","#e8f3df","#e0eff6","#f5f5f4","#f6f6f5","#eeefee"],roads:["#bdc7ca","#e9eeef","#ebeff0","#f0f2f2","#edf0f1","#f1f2f4","#f2f3f5","#f4f5f5","#f3f4f5","#f1f3f4"],edge:["#9faeaf","#c8d0d4","#d8dee0","#dfe3e4","#dfe4e6","#e4e8eb","#e1e6e9","#e5e9eb","#e5e8eb","#e9eaeb"],ramp:"#dfe6e8",rampEdge:"#c5cfd2",freeway:"#515c5d",road:"#a1a8aa",minor:"#b3b9b9",halo:"#fafbfa",label:"#b5babb",hamlet:"#b9c0b1",line:"#b4bec0",arrow:"#a7b0b3"},night:{base:"#24272b",zones:["","#24372f","#1b303f","#282b2e","#26292e","#2d3036"],roads:["#646e7d","#555f6d","#485261","#424955","#3e4551","#3b424c","#3b424c","#3c4046","#383c42","#34383e"],edge:["#768293","#677181","#586273","#525a63","#4b525e","#454c55","#464d54","#434950","#42474f","#373c42"],ramp:"#545d69",rampEdge:"#66717c",freeway:"#e1e6ec",road:"#bac6d3",minor:"#9ca7b5",halo:"#24272b",label:"#a0a9b4",hamlet:"#8c9e90",line:"#576272",arrow:"#c8d1dc"}},Df={1:["#e88480","✚"],2:["#93a7b6","学"],3:["#9aafb7","¥"],4:["#9cadd0","P"],5:["#80b6b3","ϟ"],6:["#d2a28f","购"],7:["#aa9ec1","宿"],8:["#95b8a1","景"],9:["#9dc199","园"],10:["#869fb8","站"],13:["#84c0c9","car"],14:["#a2b5bc","hall"]};function kf(n,e){let t=n.getContext("2d",{alpha:!1}),i=e.getContext("2d",{alpha:!1}),s=t,r,a,o,c,l,h,u,d,f,g,v,m,p,M,y,x=()=>r/2+7,P=()=>a/2+75,A=()=>r-153,E=174,C=628,b=600;e.width=C*1.5,e.height=b*1.5;let S=1,I=0,W=[],O=[],G=Nf.day,Z=([Q,me])=>(Q-=f[0],me-=f[1],[u+l*(Q*S-me*I),d+l*(Q*I+me*S)]),D=([Q,me])=>[f[0]+((Q-u)*S+(me-d)*I)/l,f[1]+((me-d)*S-(Q-u)*I)/l],J=(Q,me,ge=10)=>Q>-o-ge&&Q<r+o+ge&&me>-c-ge&&me<a+c+ge;function B(Q,me,ge,ve,Ee=!1){let $=Q-ge/2,ae=me-ve/2,N=$+ge,Me=ae+ve;return!Ee&&W.some(([ne,be,fe,Ve])=>ne<N&&fe>$&&be<Me&&Ve>ae)?!1:(W.push([$,ae,N,Me]),!0)}function se(Q=-o,me=-c,ge=r+2*o,ve=a+2*c){let Ee=G;s.fillStyle=Ee.base,s.fillRect(Q,me,ge,ve);let $=D([Q+ge/2,me+ve/2]),ae=(Math.abs(S)*ge+Math.abs(I)*ve)*.5/l+80,N=(Math.abs(I)*ge+Math.abs(S)*ve)*.5/l+80,Me=le=>le.right>$[0]-ae&&le.left<$[0]+ae&&le.bottom>$[1]-N&&le.top<$[1]+N;s.save(),s.translate(u,d),s.rotate(h),s.scale(l,l),s.translate(-f[0],-f[1]);for(let le of g.zones){if(!Me(le))continue;let L=le.values[0];L===5&&l<.145||(s.fillStyle=Ee.zones[L],s.fill(le.path))}s.lineJoin=s.lineCap="round";for(let le of g.streams)Me(le)&&(s.lineWidth=Math.max(1/l,le.values[0]*2),s.strokeStyle=Ee.zones[2],s.stroke(le.path));m==="hf"&&D0(s,Ee,l);let ne=l>.31?13:l>.17?9:l>.1?8:l>.064?7:l>.032?5:4,be=g.streets.filter(le=>Me(le)&&le.values[0]<=ne),fe=Math.pow(l/Dn,.65),Ve=[14,10,9,6.6,5.4,4.6,4,3.2,2.8,2.5];for(let le=0;le<4;le++){let L=be.filter(({values:[T,V,ee]})=>ee&8?le===0:ee&2?le===2:(T<1?3:T<3?2:1)===le);for(let T of[!0,!1])for(let{path:V,values:[ee,ce,te]}of L){let ze=Math.min(9,ee),Te=!!(te&2),Re=!!(te&8),tt=Te?7.5:Ve[ze],ue=Math.max(tt*fe,ee<2?3:1),He=T?Te||ze<=2?1.9:1.45:0;s.globalAlpha=Re?.55:1,s.strokeStyle=Te?T?Ee.rampEdge:Ee.ramp:T?Ee.edge[ze]:Ee.roads[ze],s.lineWidth=(ue+He)/l,s.stroke(V)}}if(s.globalAlpha=1,k0(s,be,l,m,Ee),y){s.lineWidth=2.6/l;for(let{values:[le,L,T],path:V}of be)le<=3&&!(T&2)&&(s.strokeStyle=le===0?"#60c89a":le===1?"#f2bc5f":"#84d4a9",s.stroke(V))}if(v?.points.length){let le=new Path2D;v.points.forEach(([L,T],V)=>V?le.lineTo(L,T):le.moveTo(L,T));for(let[L,T]of[[15,"#fff"],[11,"#165de0"],[7,"#457fff"]])s.lineWidth=L/l,s.strokeStyle=T,s.stroke(le)}if(v?.points.length){let le=v.points[0],L=v.points.at(-1);s.strokeStyle="#467fd8",s.lineWidth=3.5/l,s.setLineDash([2/l,6/l]);for(let[T,V]of[[f,le],[L,v.dest.xy]])s.beginPath(),s.moveTo(...T),s.lineTo(...V),s.stroke()}return s.restore(),g.streetLabels?.filter(Me)||be}let pe='"Noto Sans SC", "PingFang SC", "MiSans", "Microsoft YaHei", sans-serif';function Se(Q,me,ge,ve,Ee,$=3,ae=360){s.textBaseline="middle",s.textAlign="center",s.font=ae+" "+ve+"px "+pe,$&&(s.lineWidth=p==="day"?$*.76:$,s.strokeStyle=G.halo,s.strokeText(Q,me,ge)),s.fillStyle=Ee,s.fillText(Q,me,ge)}function Xe(Q,me,ge){let[ve,Ee]=Df[Q];if(s.save(),s.translate(me,ge),s.beginPath(),s.arc(0,0,11.9,0,Math.PI*2),s.moveTo(-4,10),s.lineTo(0,16),s.lineTo(4,10),s.fillStyle=ve,s.fill(),s.fillStyle=s.strokeStyle="#fff",s.lineWidth=1.3,Ee==="car"){s.beginPath(),s.roundRect(-6,-1.5,12,5.5,1.7),s.fill(),s.beginPath(),s.moveTo(-5,-1),s.lineTo(-3.5,-5),s.lineTo(3.5,-5),s.lineTo(5,-1),s.stroke();for(let $ of[-1,1])s.fillRect($*4.5-1,3,2,2.4),s.fillStyle=ve,s.beginPath(),s.arc($*3.6,1,.94,0,2*Math.PI),s.fill(),s.fillStyle="#fff"}else Ee==="hall"?(s.beginPath(),s.moveTo(-6,5),s.lineTo(6,5),s.moveTo(-4,4),s.lineTo(-4,-4),s.lineTo(1,-6),s.lineTo(1,4),s.moveTo(2,-3),s.lineTo(4,-2),s.lineTo(4,4),s.stroke(),s.fillRect(-2.2,-2,1,1),s.fillRect(-2.2,.5,1,1)):Se(Ee,0,.8,Ee.length===1&&/[\u4e00-\u9fff]/.test(Ee)?12:15,"#fff",0,600);s.restore()}function et(Q,me,ge,ve,Ee,$=!1){ve=P0(ve+Math.PI/2,Math.PI)-Math.PI/2;let ae=Q.length*Ee,N=Math.abs(Math.cos(ve))*ae+Math.abs(Math.sin(ve))*Ee,Me=Math.abs(Math.sin(ve))*ae+Math.abs(Math.cos(ve))*Ee;return!J(me,ge,ae/2)||!B(me,ge,N+10,Me+6,$)?!1:(s.save(),s.translate(me,ge),s.rotate(ve),Se(Q,0,0,Ee,Ee>21?G.freeway:G.road,Ee>21?4:3),s.restore(),!0)}function ie({name:Q,caption:me=Q,kind:ge,xy:ve},Ee=!1){let[$,ae]=Z(ve);if(!J($,ae,96))return;let N=me.split("|"),Me=Df[ge],ne=ge===12,be=ne?13:Ee?17.9:ge===11?20:16,fe=Math.max(...N.map(V=>V.length))*be,Ve=Me&&ge!==4?19+fe/2:0,le=ge===4?30:fe+(Me?35:6),L=$+(Me&&ge!==4?fe/2+3:0),T=N.length*(be+1)+6;B(L,ae,le,T,Ee)&&(Me&&Xe(ge,$,ae),ge!==4&&N.forEach((V,ee)=>{Se(V,$+Ve,ae+(ee-(N.length-1)/2)*(be+1),be,ne?G.hamlet:Me?p==="day"?"#91a09e":"#9ab2be":G.label,3)}),O.push({x:L,y:ae,w:le/2+2,h:N.length*be*.58+4,value:{name:Q,xy:ve,kind:ge,city:m,address:kn[m].city}}))}function de(){for(let Q of Ul){let[me,ge]=Z(Q.xy);Q.size>21&&l<.21&&Q===Ul[0]||et(Q.name,me,ge,Q.angle+h,Q.size,l>=.245&&h===ts&&Math.abs(u-x())<1&&Math.abs(d-P())<1)}for(let{xy:Q,title:me}of I0){let[ge,ve]=Z(Q);if(!J(ge,ve,32))continue;let Ee=me==="入口";s.strokeStyle="#666e77",s.lineWidth=1.8,s.beginPath(),s.moveTo(ge,ve+7),s.lineTo(ge,ve+17),s.moveTo(ge-3,ve+17),s.lineTo(ge+3,ve+17),s.stroke(),s.fillStyle=Ee?"#e47756":"#96a8ca",s.beginPath(),s.roundRect(ge-16,ve-8,32,16,8),s.fill(),Se(me,ge,ve+.6,12,"#fff",0,500),B(ge,ve,40,30,!0)}}function Be(Q){if(W=[],O=[],B(r/2,20,r,52,!0),B(199,82,364,60,!0),B(r-47,83,76,76,!0),B(u,d,49,50,!0),B(r-43,265,73,347,!0),B(r-95,a-72,192,29,!0),B(r-44,a-34,89,46,!0),B(r-33,a-142,62,49,!0),m==="hf"&&!v&&B(...Z(Ai(1112,495)),58,40,!0),v){let[Ee,$]=Z(v.dest.xy);B(Ee,$-34,Math.min(v.dest.name.length*14+34,235),82,!0);for(let ae of v.points)B(...Z(ae),25,25,!0)}let me=m==="hf"&&l>.153;me&&de();let ge=me&&l<.336&&h===ts,ve=new Set;for(let Ee=Q.length-1;Ee>=0;Ee--){let $=Q[Ee].values,ae=$[1],N=$[0];if(!ae||ve.has(ae)||$[2]&2||N>=9||N>=4&&l<.068)continue;let Me=g.raw.names[ae];if(Me.length>22||m!=="nearby"&&!/[\u4e00-\u9fa5]/.test(Me))continue;let ne=0,be;for(let fe=3;fe<$.length-2;fe+=2){let[Ve,le]=Z([$[fe],$[fe+1]]),[L,T]=Z([$[fe+2],$[fe+3]]),V=(Ve+L)/2,ee=(le+T)/2,ce=Math.hypot(L-Ve,T-le);!J(V,ee,-25)||ce<ne||me&&Math.abs($[fe])<2370&&Math.abs($[fe+1])<2120&&(ge||Ul.some(te=>te.name===Me))||(ne=ce,be=[V,ee,Math.atan2(T-le,L-Ve)])}!be||ne<(N<=2?21:48)||et(Me,...be,N===0?22:N<3?18:15)&&ve.add(ae)}if(M){if(me)for(let Ee of So)ie(Ee,ge&&Math.abs(l-Dn)<5e-4&&Math.abs(u-x())<1&&Math.abs(d-P())<1);for(let[Ee,$,ae,N]of g.raw.places){if(me&&Math.abs(Ee)<2150&&Math.abs($)<2030||l<.059&&![10,11].includes(ae)||l<.137&&[0,3,4,5,7,12,13,15].includes(ae))continue;let Me=[Ee,$],ne=g.raw.names[N];if(!J(...Z(Me),16)||ne.length>16||ve.has(N))continue;let be=ne.length>8?ne.slice(0,7)+"|"+ne.slice(7):ne;ie({name:ne,caption:be,kind:ae,xy:Me}),ve.add(N)}}}return async function(me,ge){ge&&(g=await O0(ge)),{W:r,H:a,padX:o,padY:c,scale:l,angle:h,u,v:d,origin:f,route:v,city:m,theme:p,details:M,traffic:y}=me;let{pixelRatio:ve,width:Ee,height:$,mini:ae,located:N}=me;return n.width!==Ee&&(n.width=Ee),n.height!==$&&(n.height=$),G=Nf[p],S=Math.cos(h),I=Math.sin(h),s.setTransform(ve,0,0,ve,o*ve,c*ve),s.lineCap="round",s.lineJoin="round",Be(se()),ae&&(s=i,s.setTransform(1.5,0,0,1.5,1.5*(C-r),0),u=A(),d=E,l=m==="hf"?.265:.195,h=N?0:kn[m].angle,S=Math.cos(h),I=Math.sin(h),se(r-C,0,C,b),s=t),O}}function F0(){if(!(typeof Worker>"u"||typeof OffscreenCanvas>"u"||!OffscreenCanvas.prototype.transferToImageBitmap))try{{let e=URL.createObjectURL(new Blob([`(()=>{var _=-Math.atan2(.51565,.02536),A=Math.hypot(.51565,.02536)/2,a1={nearby:{label:"当前位置附近",city:"附近",angle:0,scale:.32,favorites:[]},hf:{label:"合肥包河",city:"合肥市",angle:_,scale:A,favorites:["合肥南站","合肥市滨湖医院","包河花园A区","滨湖会展中心","包河汽车城","塘西河公园"]},sh:{label:"上海静安",city:"上海市",angle:0,scale:.195,favorites:["静安寺","静安嘉里中心","南京西路","人民广场","上海站","外滩","东方明珠电视塔"]}},J=(t,s)=>{let L=(t-1114)/A,M=(s-533)/A,e=Math.cos(_),i=Math.sin(_);return[Math.round(L*e+M*i),Math.round(-L*i+M*e)]},d1=[[1316,90,3,"合肥科技农村商业|银行(义兴分理处)"],[1226,154,0,"义兴文化科技楼"],[1412,194,0,"东利新村"],[1333,242,0,"泰合大厦"],[1396,341,0,"华天大厦"],[1503,286,0,"方程豹"],[1160,367,0,"招商东望府"],[1334,386,0,"合肥包河|保时捷中心"],[1267,463,0,"合肥包河|仰望中心"],[1409,469,0,"上汽荣威|体验中心"],[1499,429,14,"安徽省汽车|应用研究会"],[1210,525,0,"理想汽车(合肥|包河零售中心)"],[1410,528,0,"广汽丰田"],[1170,584,0,"安徽风之星二手车|市场管理有限公司"],[1342,580,13,"安徽孚迪汽车|销售有限公司"],[1428,638,4,"停车场"],[1261,716,13,"瑞信尊选|二手车广场"],[1148,773,0,"长城汽车·哈弗皮|卡·销售服务店"],[1342,798,0,"长润大厦"],[1323,846,0,"众望小区"],[1162,862,0,"长白山路|人才公寓"],[1423,868,14,"玉东楼"],[649,304,0,"合肥公交集团|第一巴士公司"],[647,129,12,"小谷村"],[742,148,12,"刘采"],[865,344,12,"小郢"],[858,392,12,"顾冲"],[1001,697,12,"东李村"],[1311,604,12,"大塘店"],[1430,725,12,"院塘村"],[1058,885,12,"塘头吴"]].map(([t,s,L,M])=>({xy:J(t,s),kind:L,caption:M,name:M.replace("|","")}));var Z1=(t,s)=>(t%s+s)%s,n1=[[993,312,"合肥绕城高速",-89.5,22],[989,486,"合肥绕城高速",-89.5,22],[911,301,"南淝河路",-25.5,19],[1208,202,"南淝河路辅路",-19,19],[1348,136,"南淝河路",-24,20],[1469,361,"繁华大道",-86.3,20],[1214,325,"月潭路",-86,19],[1063,611,"哈尔滨路",-89,20],[654,579,"太平湖路",82.7,20],[675,750,"太平湖路",82,20],[685,864,"太平湖路",82,20]].map(([t,s,L,M,e])=>({xy:J(t,s),name:L,angle:M*Math.PI/180-_,size:e})),A1=[[810,371,"入口"],[1057,225,"入口"],[983,588,"出口"]].map(([t,s,L])=>({xy:J(t,s),title:L})),H1=new DOMMatrix().scale(1/A).rotate(-_*180/Math.PI).translate(-1114,-533);function X(t){let s=new Path2D;return s.addPath(new Path2D(t),H1),s}var B={bank:X(\`
    M1004 255L1025 249L1026 364L1006 379Z
    M1005 445L1017 431L1017 409L1028 403L1026 382L1072 372L1077 378L1070 477L1063 475L1066 392L1058 384L1042 388L1047 410L1036 427L1037 458L1027 494L1065 494L1063 570L1052 580L1055 629L1042 630L1034 581L1018 578L1016 615L1001 616Z
    M1078 815L1215 822L1212 922L1072 923L1088 868L1092 841Z
    M1470 512L1648 521L1640 640L1565 639L1568 601L1558 601L1554 647L1515 644L1515 604L1504 601L1502 565L1467 567Z
    M1423 735L1434 730L1431 786L1416 783Z M1497 640L1509 639L1503 725L1494 731Z
    M1215 827L1272 827L1266 943L1210 943Z M1044 826L1072 823L1078 883L1033 888Z
    M1140 380L1149 382L1146 451L1139 476L1131 475L1138 447Z\`),ponds:X(\`
    M757 222Q771 209 806 214L802 250L779 260Z M838 260l11 -3 1 6 -11 3Z
    M1027 700Q1032 658 1042 663Q1056 680 1038 683L1030 699Z M1030 735Q1049 729 1048 746Q1045 756 1035 752Z
    M1093 924Q1168 892 1203 906L1211 924Z M608 389L615 421L619 418Z\`),creeks:X("M943 377L941 434L946 457L928 461L934 519L949 555L930 573L927 614L944 654L899 674L820 699L756 614L739 534L649 482 M648 481L696 507L736 532"),access:X(\`
    M609 168L636 117L659 98L692 91L706 143L723 182L744 201L756 264L765 338
    M745 200L740 102L730 53L723 3 M756 262L790 320
    M1094 304L1220 261L1318 250 M1220 261L1206 488 M1298 210L1389 219L1471 221
    M1319 253L1319 361L1468 369 M1309 366L1316 270 M1385 363L1386 490 M1413 308L1467 312 M1424 275L1465 278
    M1067 564L1305 570 M1186 487L1184 564 M1307 536L1465 544 M1387 543L1358 825
    M1368 686L1452 692 M1290 765L1363 764 M1286 823L1277 982 M1281 876L1444 882
    M1461 557L1570 560L1575 514 M1461 567L1503 569L1498 636L1512 642L1505 780 M1460 635L1645 648
    M1063 810L1097 828L1205 829 M1164 676L1173 735 M1425 828L1440 520
    M1063 683L1163 660L1299 633 M1163 660L1165 677 M1299 633L1318 631L1320 580
    M1359 813L1422 815L1429 750L1439 754 M1447 835L1576 840L1590 834
    M1454 823L1552 827L1610 821 M1476 586L1486 586L1481 625L1466 625
    M1511 521L1515 537L1564 539 M1280 849L1240 852L1242 828
    M1493 516L1500 461L1511 232L1527 140 M1301 631L1298 682L1360 685\`),plaza:X("M883 419C886 455 865 525 865 588Q866 650 880 718L886 718Q918 624 912 561C913 512 898 496 889 424Z"),divider:X("M986 -45Q996 220 990 467T995 954 M625 430L740 379L850 330L964 279L1104 228L1210 184L1324 130L1490 68 M1486 62L1461 506L1445 918 M885 419Q894 521 884 613L880 687")};function E1(t,s,L){L<.08||(t.fillStyle=s.zones[1],t.fill(B.bank),t.fillStyle=t.strokeStyle=s.zones[2],t.fill(B.ponds),t.lineWidth=3.9/A,t.stroke(B.creeks),!(L<.137)&&(t.lineWidth=5.9/A,t.strokeStyle=s.edge[7],t.stroke(B.access),t.lineWidth=4.6/A,t.strokeStyle=s.roads[6],t.stroke(B.access),t.fillStyle=s.ramp,t.fill(B.plaza),t.strokeStyle=s.edge[2],t.lineWidth=1.1/A,t.stroke(B.plaza)))}function R1(t,s,L,M,e){if(!(L<.126)){M==="hf"&&(t.strokeStyle=e.line,t.lineWidth=1/L,t.stroke(B.divider)),t.strokeStyle=e.arrow,t.lineWidth=.98;for(let{values:i}of s){if(i[0]>4||!(i[2]&1)||i[2]&10)continue;let w=i[0]===0&&!(i[2]&2);t.globalAlpha=w?.82:.46;let k=124/L,p=k*.43;for(let a=3;a<i.length-2;a+=2){let u=i[a+2]-i[a],v=i[a+3]-i[a+1],W=Math.hypot(u,v);for(;p<W;)t.save(),t.translate(i[a]+u*p/W,i[a+1]+v*p/W),t.rotate(Math.atan2(v,u)),t.scale(1/L,1/L),t.beginPath(),t.moveTo(-4,0),t.lineTo(3,0),t.moveTo(.3,-1.5),t.lineTo(3,0),t.lineTo(.3,1.5),t.stroke(),t.restore(),p+=k;p-=W}}t.globalAlpha=1}}var o1=class{constructor(s,L,M){this.values=s,this.offset=L,this.area=M,this.cached=null;let e=1/0,i=-1/0,w=1/0,k=-1/0;for(let p=L;p<s.length;p+=2){let a=s[p],u=s[p+1];e=Math.min(e,a),i=Math.max(i,a),w=Math.min(w,u),k=Math.max(k,u)}this.left=e,this.right=i,this.top=w,this.bottom=k}get path(){if(this.cached)return this.cached;let s=this.cached=new Path2D,L=this.values;s.moveTo(L[this.offset],L[this.offset+1]);for(let M=this.offset+2;M<L.length;M+=2)s.lineTo(L[M],L[M+1]);return this.area&&s.closePath(),s}},F1=()=>globalThis.scheduler?.yield?.()??new Promise(t=>setTimeout(t,0));async function K(t,s,L=!1){let M=[],e=performance.now();for(let i=0;i<t.length;i++)M.push(new o1(t[i],s,L)),i%512===511&&performance.now()-e>7&&(await F1(),e=performance.now());return M}async function Q1(t){let{roads:s,land:L,water:M}=t,e=u=>u.values[0]+(u.values[2]&2?1.6:0)+(u.values[2]&8?7:0),i=await K(s,3);i.sort((u,v)=>e(v)-e(u));let w=[0,3,4,1,1,2],k=await K(L,1,!0);k.sort((u,v)=>w[u.values[0]]-w[v.values[0]]);let p=await K(M,1),a=t.labels?await K(t.labels,3):null;return{raw:t,streets:i,streetLabels:a,streams:p,zones:k}}var M1={day:{base:"#f7f7f6",zones:["","#e8f3df","#e0eff6","#f5f5f4","#f6f6f5","#eeefee"],roads:["#bdc7ca","#e9eeef","#ebeff0","#f0f2f2","#edf0f1","#f1f2f4","#f2f3f5","#f4f5f5","#f3f4f5","#f1f3f4"],edge:["#9faeaf","#c8d0d4","#d8dee0","#dfe3e4","#dfe4e6","#e4e8eb","#e1e6e9","#e5e9eb","#e5e8eb","#e9eaeb"],ramp:"#dfe6e8",rampEdge:"#c5cfd2",freeway:"#515c5d",road:"#a1a8aa",minor:"#b3b9b9",halo:"#fafbfa",label:"#b5babb",hamlet:"#b9c0b1",line:"#b4bec0",arrow:"#a7b0b3"},night:{base:"#24272b",zones:["","#24372f","#1b303f","#282b2e","#26292e","#2d3036"],roads:["#646e7d","#555f6d","#485261","#424955","#3e4551","#3b424c","#3b424c","#3c4046","#383c42","#34383e"],edge:["#768293","#677181","#586273","#525a63","#4b525e","#454c55","#464d54","#434950","#42474f","#373c42"],ramp:"#545d69",rampEdge:"#66717c",freeway:"#e1e6ec",road:"#bac6d3",minor:"#9ca7b5",halo:"#24272b",label:"#a0a9b4",hamlet:"#8c9e90",line:"#576272",arrow:"#c8d1dc"}},u1={1:["#e88480","✚"],2:["#93a7b6","学"],3:["#9aafb7","¥"],4:["#9cadd0","P"],5:["#80b6b3","ϟ"],6:["#d2a28f","购"],7:["#aa9ec1","宿"],8:["#95b8a1","景"],9:["#9dc199","园"],10:["#869fb8","站"],13:["#84c0c9","car"],14:["#a2b5bc","hall"]};function b1(t,s){let L=t.getContext("2d",{alpha:!1}),M=s.getContext("2d",{alpha:!1}),e=L,i,w,k,p,a,u,v,W,Q,z,Z,H,j,s1,i1,l1=()=>i/2+7,f1=()=>w/2+75,p1=()=>i-153,y1=174,U=628,r1=600;s.width=U*1.5,s.height=r1*1.5;let O=1,D=0,$=[],x=[],Y=M1.day,R=([c,r])=>(c-=Q[0],r-=Q[1],[v+a*(c*O-r*D),W+a*(c*D+r*O)]),T1=([c,r])=>[Q[0]+((c-v)*O+(r-W)*D)/a,Q[1]+((r-W)*O-(c-v)*D)/a],N=(c,r,n=10)=>c>-k-n&&c<i+k+n&&r>-p-n&&r<w+p+n;function C(c,r,n,l,o=!1){let f=c-n/2,d=r-l/2,b=f+n,m=d+l;return!o&&$.some(([S,T,P,F])=>S<b&&P>f&&T<m&&F>d)?!1:($.push([f,d,b,m]),!0)}function c1(c=-k,r=-p,n=i+2*k,l=w+2*p){let o=Y;e.fillStyle=o.base,e.fillRect(c,r,n,l);let f=T1([c+n/2,r+l/2]),d=(Math.abs(O)*n+Math.abs(D)*l)*.5/a+80,b=(Math.abs(D)*n+Math.abs(O)*l)*.5/a+80,m=h=>h.right>f[0]-d&&h.left<f[0]+d&&h.bottom>f[1]-b&&h.top<f[1]+b;e.save(),e.translate(v,W),e.rotate(u),e.scale(a,a),e.translate(-Q[0],-Q[1]);for(let h of z.zones){if(!m(h))continue;let y=h.values[0];y===5&&a<.145||(e.fillStyle=o.zones[y],e.fill(h.path))}e.lineJoin=e.lineCap="round";for(let h of z.streams)m(h)&&(e.lineWidth=Math.max(1/a,h.values[0]*2),e.strokeStyle=o.zones[2],e.stroke(h.path));H==="hf"&&E1(e,o,a);let S=a>.31?13:a>.17?9:a>.1?8:a>.064?7:a>.032?5:4,T=z.streets.filter(h=>m(h)&&h.values[0]<=S),P=Math.pow(a/A,.65),F=[14,10,9,6.6,5.4,4.6,4,3.2,2.8,2.5];for(let h=0;h<4;h++){let y=T.filter(({values:[g,I,E]})=>E&8?h===0:E&2?h===2:(g<1?3:g<3?2:1)===h);for(let g of[!0,!1])for(let{path:I,values:[E,e1,q]}of y){let G=Math.min(9,E),t1=!!(q&2),P1=!!(q&8),I1=t1?7.5:F[G],W1=Math.max(I1*P,E<2?3:1),C1=g?t1||G<=2?1.9:1.45:0;e.globalAlpha=P1?.55:1,e.strokeStyle=t1?g?o.rampEdge:o.ramp:g?o.edge[G]:o.roads[G],e.lineWidth=(W1+C1)/a,e.stroke(I)}}if(e.globalAlpha=1,R1(e,T,a,H,o),i1){e.lineWidth=2.6/a;for(let{values:[h,y,g],path:I}of T)h<=3&&!(g&2)&&(e.strokeStyle=h===0?"#60c89a":h===1?"#f2bc5f":"#84d4a9",e.stroke(I))}if(Z?.points.length){let h=new Path2D;Z.points.forEach(([y,g],I)=>I?h.lineTo(y,g):h.moveTo(y,g));for(let[y,g]of[[15,"#fff"],[11,"#165de0"],[7,"#457fff"]])e.lineWidth=y/a,e.strokeStyle=g,e.stroke(h)}if(Z?.points.length){let h=Z.points[0],y=Z.points.at(-1);e.strokeStyle="#467fd8",e.lineWidth=3.5/a,e.setLineDash([2/a,6/a]);for(let[g,I]of[[Q,h],[y,Z.dest.xy]])e.beginPath(),e.moveTo(...g),e.lineTo(...I),e.stroke()}return e.restore(),z.streetLabels?.filter(m)||T}let v1='"Noto Sans SC", "PingFang SC", "MiSans", "Microsoft YaHei", sans-serif';function V(c,r,n,l,o,f=3,d=360){e.textBaseline="middle",e.textAlign="center",e.font=d+" "+l+"px "+v1,f&&(e.lineWidth=j==="day"?f*.76:f,e.strokeStyle=Y.halo,e.strokeText(c,r,n)),e.fillStyle=o,e.fillText(c,r,n)}function S1(c,r,n){let[l,o]=u1[c];if(e.save(),e.translate(r,n),e.beginPath(),e.arc(0,0,11.9,0,Math.PI*2),e.moveTo(-4,10),e.lineTo(0,16),e.lineTo(4,10),e.fillStyle=l,e.fill(),e.fillStyle=e.strokeStyle="#fff",e.lineWidth=1.3,o==="car"){e.beginPath(),e.roundRect(-6,-1.5,12,5.5,1.7),e.fill(),e.beginPath(),e.moveTo(-5,-1),e.lineTo(-3.5,-5),e.lineTo(3.5,-5),e.lineTo(5,-1),e.stroke();for(let f of[-1,1])e.fillRect(f*4.5-1,3,2,2.4),e.fillStyle=l,e.beginPath(),e.arc(f*3.6,1,.94,0,2*Math.PI),e.fill(),e.fillStyle="#fff"}else o==="hall"?(e.beginPath(),e.moveTo(-6,5),e.lineTo(6,5),e.moveTo(-4,4),e.lineTo(-4,-4),e.lineTo(1,-6),e.lineTo(1,4),e.moveTo(2,-3),e.lineTo(4,-2),e.lineTo(4,4),e.stroke(),e.fillRect(-2.2,-2,1,1),e.fillRect(-2.2,.5,1,1)):V(o,0,.8,o.length===1&&/[\\u4e00-\\u9fff]/.test(o)?12:15,"#fff",0,600);e.restore()}function h1(c,r,n,l,o,f=!1){l=Z1(l+Math.PI/2,Math.PI)-Math.PI/2;let d=c.length*o,b=Math.abs(Math.cos(l))*d+Math.abs(Math.sin(l))*o,m=Math.abs(Math.sin(l))*d+Math.abs(Math.cos(l))*o;return!N(r,n,d/2)||!C(r,n,b+10,m+6,f)?!1:(e.save(),e.translate(r,n),e.rotate(l),V(c,0,0,o,o>21?Y.freeway:Y.road,o>21?4:3),e.restore(),!0)}function L1({name:c,caption:r=c,kind:n,xy:l},o=!1){let[f,d]=R(l);if(!N(f,d,96))return;let b=r.split("|"),m=u1[n],S=n===12,T=S?13:o?17.9:n===11?20:16,P=Math.max(...b.map(I=>I.length))*T,F=m&&n!==4?19+P/2:0,h=n===4?30:P+(m?35:6),y=f+(m&&n!==4?P/2+3:0),g=b.length*(T+1)+6;C(y,d,h,g,o)&&(m&&S1(n,f,d),n!==4&&b.forEach((I,E)=>{V(I,f+F,d+(E-(b.length-1)/2)*(T+1),T,S?Y.hamlet:m?j==="day"?"#91a09e":"#9ab2be":Y.label,3)}),x.push({x:y,y:d,w:h/2+2,h:b.length*T*.58+4,value:{name:c,xy:l,kind:n,city:H,address:a1[H].city}}))}function w1(){for(let c of n1){let[r,n]=R(c.xy);c.size>21&&a<.21&&c===n1[0]||h1(c.name,r,n,c.angle+u,c.size,a>=.245&&u===_&&Math.abs(v-l1())<1&&Math.abs(W-f1())<1)}for(let{xy:c,title:r}of A1){let[n,l]=R(c);if(!N(n,l,32))continue;let o=r==="入口";e.strokeStyle="#666e77",e.lineWidth=1.8,e.beginPath(),e.moveTo(n,l+7),e.lineTo(n,l+17),e.moveTo(n-3,l+17),e.lineTo(n+3,l+17),e.stroke(),e.fillStyle=o?"#e47756":"#96a8ca",e.beginPath(),e.roundRect(n-16,l-8,32,16,8),e.fill(),V(r,n,l+.6,12,"#fff",0,500),C(n,l,40,30,!0)}}function k1(c){if($=[],x=[],C(i/2,20,i,52,!0),C(199,82,364,60,!0),C(i-47,83,76,76,!0),C(v,W,49,50,!0),C(i-43,265,73,347,!0),C(i-95,w-72,192,29,!0),C(i-44,w-34,89,46,!0),C(i-33,w-142,62,49,!0),H==="hf"&&!Z&&C(...R(J(1112,495)),58,40,!0),Z){let[o,f]=R(Z.dest.xy);C(o,f-34,Math.min(Z.dest.name.length*14+34,235),82,!0);for(let d of Z.points)C(...R(d),25,25,!0)}let r=H==="hf"&&a>.153;r&&w1();let n=r&&a<.336&&u===_,l=new Set;for(let o=c.length-1;o>=0;o--){let f=c[o].values,d=f[1],b=f[0];if(!d||l.has(d)||f[2]&2||b>=9||b>=4&&a<.068)continue;let m=z.raw.names[d];if(m.length>22||H!=="nearby"&&!/[\\u4e00-\\u9fa5]/.test(m))continue;let S=0,T;for(let P=3;P<f.length-2;P+=2){let[F,h]=R([f[P],f[P+1]]),[y,g]=R([f[P+2],f[P+3]]),I=(F+y)/2,E=(h+g)/2,e1=Math.hypot(y-F,g-h);!N(I,E,-25)||e1<S||r&&Math.abs(f[P])<2370&&Math.abs(f[P+1])<2120&&(n||n1.some(q=>q.name===m))||(S=e1,T=[I,E,Math.atan2(g-h,y-F)])}!T||S<(b<=2?21:48)||h1(m,...T,b===0?22:b<3?18:15)&&l.add(d)}if(s1){if(r)for(let o of d1)L1(o,n&&Math.abs(a-A)<5e-4&&Math.abs(v-l1())<1&&Math.abs(W-f1())<1);for(let[o,f,d,b]of z.raw.places){if(r&&Math.abs(o)<2150&&Math.abs(f)<2030||a<.059&&![10,11].includes(d)||a<.137&&[0,3,4,5,7,12,13,15].includes(d))continue;let m=[o,f],S=z.raw.names[b];if(!N(...R(m),16)||S.length>16||l.has(b))continue;let T=S.length>8?S.slice(0,7)+"|"+S.slice(7):S;L1({name:S,caption:T,kind:d,xy:m}),l.add(b)}}}return async function(r,n){n&&(z=await Q1(n)),{W:i,H:w,padX:k,padY:p,scale:a,angle:u,u:v,v:W,origin:Q,route:Z,city:H,theme:j,details:s1,traffic:i1}=r;let{pixelRatio:l,width:o,height:f,mini:d,located:b}=r;return t.width!==o&&(t.width=o),t.height!==f&&(t.height=f),Y=M1[j],O=Math.cos(u),D=Math.sin(u),e.setTransform(l,0,0,l,k*l,p*l),e.lineCap="round",e.lineJoin="round",k1(c1()),d&&(e=M,e.setTransform(1.5,0,0,1.5,1.5*(U-i),0),v=p1(),W=y1,a=H==="hf"?.265:.195,u=b?0:a1[H].angle,O=Math.cos(u),D=Math.sin(u),c1(i-U,0,U,r1),e=L),x}}var m1=new OffscreenCanvas(1,1),g1=new OffscreenCanvas(1,1),z1=b1(m1,g1);self.onmessage=async({data:{view:t,raw:s}})=>{try{let L=await z1(t,s),M=[m1.transferToImageBitmap()];t.mini&&M.push(g1.transferToImageBitmap()),self.postMessage({targets:L,images:M},M)}catch(L){self.postMessage({error:L.message})}};})();
`],{type:"text/javascript"}));try{return new Worker(e)}finally{URL.revokeObjectURL(e)}}let n=typeof __MAP_WORKER_URL__=="string"?__MAP_WORKER_URL__:"./src/map-worker.js";return new Worker(n,{type:"module"})}catch{}}function Uf(n,e,t){let i=F0(),s,r,a,o,c=!!i&&typeof createImageBitmap=="function"&&!!document.createElement("canvas").getContext("bitmaprenderer"),l=g=>g.getContext(c?"bitmaprenderer":"2d",{alpha:!1}),h=l(n),u=l(e);function d(g,v){g.canvas.width!==v.width&&(g.canvas.width=v.width),g.canvas.height!==v.height&&(g.canvas.height=v.height),c?g.transferFromImageBitmap(v):g.drawImage(v,0,0)}function f(g,v){return new Promise((m,p)=>{i.onerror=M=>{M.preventDefault(),p(new Error(M.message))},i.onmessageerror=()=>p(new Error("Map frame unavailable")),i.onmessage=({data:M})=>M.error?p(new Error(M.error)):m(M),i.postMessage({view:g,raw:v})})}return async(g,v)=>{let m,p;if(i)try{({targets:m,images:p}=await f(g,s===v?null:v)),s=v}catch{i.terminate(),i=null,s=null}i||(r||(a=document.createElement("canvas"),o=document.createElement("canvas"),r=t(a,o)),m=await r(g,s===v?null:v),s=v,p=g.mini?[a,o]:[a],c&&(p=await Promise.all(p.map(y=>createImageBitmap(y)))));let M=()=>p.forEach(y=>y.close?.());return{targets:m,discard:M,present(){try{d(h,p[0]),p[1]&&d(u,p[1])}finally{M()}}}}}var Ei=(n,e,t)=>Math.max(e,Math.min(t,n)),dn=n=>document.getElementById(n),wa=new Map;function Of(n){return wa.has(n)||wa.set(n,new Promise((e,t)=>{let i=document.createElement("script");i.async=!0,i.src="./public/assets/map/"+n+".js",i.onerror=()=>{i.remove(),delete Ao[n],wa.delete(n),t(new Error("未找到本地地图 "+n))},Ao[n]=async s=>{try{let r;if(Uint8Array.fromBase64)r=Uint8Array.fromBase64(s);else{let c=atob(s);r=new Uint8Array(c.length);for(let l=0;l<c.length;l++)r[l]=c.charCodeAt(l)}let a=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip")),o=await new Response(a).json();e(Fl(o,n))}catch(r){wa.delete(n),t(r)}finally{i.remove(),delete Ao[n]}},document.head.appendChild(i)})),wa.get(n)}var Ao={};window.Model3MapData=(n,e)=>Ao[n]?.(e);var B0={hf:[["合肥包河特斯拉中心",Ai(1112,495),"包河区天津路 2 号 · 地面"],["合肥包河福朋喜来登酒店",[-4014,3391],"包河区北京路 23 号 · B1"],["合肥金隅同安汇",[-6877,-7661],"包河区万罗山路 · B1 层 B 区"],["合肥百大心悦城",[-5490,13172],"包河大道与紫云路交口西北角 · B2"]],sh:[["上海越洋国际广场",[-600,-195],"静安区南京西路 1601 号 · B3 层 D 区"],["上海雅居乐万豪侯爵酒店",[4308,-3186],"黄浦区西藏中路 555 号 · B1"],["上海中海环宇荟",[5027,2327],"黄浦区黄陂南路 · 地下车库"],["上海苏河湾万象天地",[5294,-4449],"静安区福建北路 100 号 · B3"],["上海恒基名人购物中心",[6414,-3501],"黄浦区南京东路 300 号 · B3 层 A 区"],["上海外滩中心",[7049,-2324],"黄浦区延安东路 222 号 · 地面"]]};function Fl(n,e,t=[0,0],i=!1){let{names:s,roads:r,places:a}=n,o=kn[e].city,c=new Map,l=(f,g,v,m=o)=>{if(!f||e!=="nearby"&&!/[\u3400-\u9fff]/.test(f))return;let p=Math.hypot(g[0]-t[0],g[1]-t[1])/2,M=x=>x===-1?0:x===4?1:x===0?2:3,y=c.get(f);(!y||M(v)>M(y.kind)||M(v)===M(y.kind)&&p<y.dist&&y.kind!==5)&&c.set(f,{name:f,xy:g,kind:v,dist:p,address:m,city:e})},h=(B0[e]||[]).map(([f,g,v])=>{let m=f+"超级充电站";return l(m,g,5,v),c.get(m)});if(e==="hf")for(let f of So)l(f.name,f.xy,f.kind,"合肥市包河区");for(let[f,g,v,m]of a)l(s[m],[f,g],v);for(let f of n.labels||r)if(f[1]&&f[0]<9){let g=3+2*Math.floor((f.length-3)/4);Math.max(Math.abs(f[g]),Math.abs(f[g+1]))<=n.radius*2&&l(s[f[1]],[f[g],f[g+1]],-1,o+" · 道路")}let u=[...c.values()].sort((f,g)=>f.dist-g.dist);e==="nearby"&&h.push(...u.filter(f=>f.kind===5||/充电站|超充站/.test(f.name)).slice(0,20)),h.sort((f,g)=>f.dist-g.dist);let d=i?u.filter(f=>f.kind!==-1).slice(0,8):kn[e].favorites.map(f=>c.get(f)||u.find(g=>g.name.includes(f))).filter(Boolean);return{raw:n,origin:t,located:i,search:u,defaults:d,stations:h,key:e}}function Ff({onPick:n,onCity:e,onError:t}){let i=dn("mapBg"),s=dn("cornerMap"),r=Uf(i,s,kf),a=dn("mapStage"),o=dn("originArrow"),c=dn("chargerTag"),l=dn("routeDestPin"),h=986,u=916,d=2,f=0,g=0,v=()=>h/2+7,m=()=>u/2+75,p=()=>h-153,M=174,y=[0,0],x,P,A="hf",E=0,C=Dn,b=500,S=533,I="",W,O,G="day",Z=!0,D=!1,J=0,B=0,se=null,pe,Se,Xe=0,et=0,ie=1,de=0,Be=[],Q=!1,me=([Y,he])=>(Y-=y[0],he-=y[1],[b+C*(Y*ie-he*de),S+C*(Y*de+he*ie)]),ge=([Y,he])=>[y[0]+((Y-b)*ie+(he-S)*de)/C,y[1]+((he-S)*ie-(Y-b)*de)/C];function ve(Y,he,xe){Y.style.left=he+"px",Y.style.top=xe+"px"}function Ee(){Q=!1,E=P?.located?0:kn[A].angle,C=kn[A].scale,b=v(),S=m(),$()}function $(){clearTimeout(et),et=0,cancelAnimationFrame(Xe),Xe=0,J||(a.setAttribute("aria-busy","true"),J=requestAnimationFrame(be))}function ae(){let Y=a.clientWidth,he=a.clientHeight;if(!Y||!he||Y===h&&he===u&&f)return;b+=(Y-h)/2,S+=(he-u)/2,h=Y,u=he,f=Math.min(320,Math.ceil(h*.33)),g=Math.min(240,Math.ceil(u*.27));let xe=h+2*f,Ce=u+2*g;d=Math.min(2,Math.sqrt(14e6/(xe*Ce)),8192/xe,8192/Ce),Q&&se?.bounds&&Ze(se.bounds),P&&(C<ce()&&(C=ce()),$())}function N(){let[Y,he]=ge([h/2,u/2]),xe=(z,q)=>Math.max(0,P.raw.extent*2-(Math.abs(ie)*z+Math.abs(de)*q)*.5/C),Ce=xe(h,u),k=xe(u,h),[re,X]=me([Ei(Y,-Ce,Ce),Ei(he,-k,k)]);b+=h/2-re,S+=u/2-X}let Me=!1,ne=!1;function be(){if(cancelAnimationFrame(J),J=0,!P)return;if(ie=Math.cos(E),de=Math.sin(E),N(),pe?.data===P&&pe.angle===E&&pe.route===se&&(fe(!1),le()),Me){ne=!0;return}Me=!0;let Y=Math.ceil((h+2*f)*d),he=Math.ceil((u+2*g)*d),xe=[A,G,D,h].join("|"),Ce={W:h,H:u,padX:f,padY:g,width:Y,height:he,pixelRatio:d,scale:C,angle:E,u:b,v:S,origin:y,route:se,city:A,theme:G,details:Z,traffic:D,located:P.located,mini:I!==xe||W!==se},k=P;r(Ce,P.raw).then(re=>{if(P!==k||h!==Ce.W||u!==Ce.H||G!==Ce.theme||D!==Ce.traffic||Z!==Ce.details||E!==Ce.angle||se!==Ce.route){re.discard(),ne=!0;return}if(re.present(),(!pe||pe.W!==h||pe.H!==u)&&Object.assign(i.style,{left:-f+"px",top:-g+"px",width:h+2*f+"px",height:u+2*g+"px",transformOrigin:f+"px "+g+"px"}),Be=re.targets,Ce.mini){let[X,z]=Ai(1112,495),q=P.located?0:kn[A].angle,oe=X-y[0],we=z-y[1];O=[p()+.265*(oe*Math.cos(q)-we*Math.sin(q)),M+.265*(oe*Math.sin(q)+we*Math.cos(q))],I=xe,W=se}pe={u:Ce.u,v:Ce.v,scale:Ce.scale,angle:E,data:P,route:se,W:h,H:u,padX:f,padY:g},fe(),le(!0)}).catch(re=>{console.warn("Map render",re),t("地图绘制失败，请检查浏览器版本")}).finally(()=>{Me=!1,ne&&(ne=!1,J||(J=requestAnimationFrame(be))),!J&&!et&&a.removeAttribute("aria-busy")})}function fe(Y=!0){let{W:he,H:xe,padX:Ce,padY:k}=pe,re=Math.max(C/pe.scale,h/(he+2*Ce),u/(xe+2*k)),X=Ei(b-re*pe.u,h-(he+Ce)*re,Ce*re),z=Ei(S-re*pe.v,u-(xe+k)*re,k*re),q=Se;Se={dx:X,dy:z,k:re,u:X+re*pe.u,v:z+re*pe.v,scale:re*pe.scale},i.style.translate=X||z?X+"px "+z+"px":"",i.style.scale=re===1?"":String(re);let oe=(gt,Fe)=>gt-Ei(Math.abs(Fe)*4,gt/8,gt/2),we=oe(Ce,Se.u-(q?.u??b)),Je=oe(k,Se.v-(q?.v??S));Y&&!J&&!Me&&(X>we*re||z>Je*re||X+(he+we)*re<h||z+(xe+Je)*re<u||Math.abs(re-1)>.32)&&(a.setAttribute("aria-busy","true"),J=requestAnimationFrame(be))}function Ve(){!P||J||Xe||(Xe=requestAnimationFrame(()=>{if(Xe=0,pe?.data!==P||pe.angle!==E||pe.route!==se)return $();N(),fe(),le()}))}function le(Y=!1){let{u:he,v:xe,scale:Ce}=Se,k=([q,oe])=>(q-=y[0],oe-=y[1],[he+Ce*(q*ie-oe*de),xe+Ce*(q*de+oe*ie)]);if(ve(o,he,xe),a.style.setProperty("--map-x",p()-he+"px"),a.style.setProperty("--map-y",M-xe+"px"),o.style.setProperty("--direction",E-(P.located?0:kn[A].angle)+"rad"),c.hidden=A!=="hf"||!!se||Ce<.092,!c.hidden){let[q,oe]=k(Ai(1112,495));ve(c,q,oe),c.style.setProperty("--map-x",O[0]-q+"px"),c.style.setProperty("--map-y",O[1]-oe+"px")}if(l.hidden=!se,se){let[q,oe]=k(se.dest.xy);ve(l,q,oe);let we=Math.min(se.dest.name.length*14+34,234),Je=q>380?395:10,gt=oe<520?h-93:h-10;l.style.setProperty("--label-offset",Ei(q,Je+we/2,gt-we/2)-q+"px");let Fe=dn("routeDestName");Fe.textContent!==se.dest.name&&(Fe.textContent=se.dest.name)}let re=[10,20,50,100,200,500,1e3,2e3,5e3].find(q=>q*Ce*2>=24)||5e3;dn("ruler").style.width=re*Ce*2+"px";let X=dn("scaleText"),z=re<1e3?re+" m":re/1e3+" km";X.textContent!==z&&(X.textContent=z),Y&&(dn("cityName").textContent=P.located?"当前位置附近":kn[A].label,dn("onlineCredits").hidden=A!=="nearby",a.dataset.located=String(P.located),a.dataset.city=A,dn("mapArea").dataset.theme=G,dn("compassBtn").classList.toggle("is-north",E===0),dn("directionText").textContent=E===0?"西 北 东":A==="hf"?"北 东 南":"北 东北 东",dn("compassBtn").title=E===0?"切换车头朝上":"切换正北朝上",dn("compassBtn").setAttribute("aria-label",dn("compassBtn").title),a.dataset.ready="true")}function L(Y){P=Y,A=Y.key,se=null,y=Y.origin,I="",e?.(A),Ee()}function T(){++B,x?.abort(),x=null}async function V(Y){T();let he=B,xe=x=new AbortController;try{let Ce;try{Ce=await Lf()}catch(re){return he===B&&t(re.message),!1}if(he!==B)return!1;let k;for(let re of["hf","sh"]){let z=Pf(re==="hf"?[117.34254,31.80278]:[121.446,31.2241],Ce);if(Math.max(Math.abs(z[0]),Math.abs(z[1]))>2*(re==="hf"?8400:14300))continue;let q=await Of(re);if(he!==B)return!1;k=Fl(q.raw,re,z,!0);break}if(!k){Y();let re=await If(Ce,xe);if(he!==B)return!1;k=Fl(re,"nearby",[0,0],!0)}return he!==B?!1:(L(k),Ce.coarse?"设备只提供了粗略位置，地图已移至附近":"已定位至附近，位置仅作演示")}catch{return he===B&&t("未能读取附近路网，已保留当前地图"),!1}finally{xe.abort(),x===xe&&(x=null)}}async function ee(Y){if(!["hf","sh"].includes(Y))return;T();let he=++B;try{let xe=await Of(Y);if(he!==B)return;L(xe),await document.fonts.ready,$()}catch(xe){console.warn("Map load",xe),t("离线地图读取失败，请检查地图文件或浏览器版本")}}let ce=()=>Math.hypot(h,u)/(4*P.raw.extent);function te(Y,he=[h/2,u/2],xe=!1){if(!P)return;Q=!1;let Ce=Ei(C*Y,ce(),1.2)/C;C*=Ce,b=he[0]+(b-he[0])*Ce,S=he[1]+(S-he[1])*Ce,xe?(Ve(),clearTimeout(et),a.hasAttribute("aria-busy")||a.setAttribute("aria-busy","true"),et=setTimeout($,110)):$()}function ze(){Q=!1;let[Y,he]=ge([h/2,u/2]);E=E!==0?0:kn[A].angle||-Math.PI/4,ie=Math.cos(E),de=Math.sin(E);let[xe,Ce]=me([Y,he]);b+=h/2-xe,S+=u/2-Ce,$()}function Te(Y){let he=a.getBoundingClientRect();return[(Y.clientX-he.x)*h/he.width,(Y.clientY-he.y)*u/he.height]}let Re=new Map,tt=!1;i.addEventListener("pointerdown",Y=>{Y.button===0&&(Re.size===0&&(tt=!1),Re.set(Y.pointerId,Te(Y)),i.setPointerCapture(Y.pointerId),i.classList.add("dragging"))}),i.addEventListener("pointermove",Y=>{if(!Re.has(Y.pointerId))return;let he=Re.get(Y.pointerId),xe=Te(Y),[Ce,k]=[xe[0]-he[0],xe[1]-he[1]];if(!(!tt&&Math.hypot(Ce,k)<3)){if(Q=!1,tt=!0,Re.set(Y.pointerId,xe),Re.size===1)b+=Ce,S+=k,Ve();else if(Re.size===2){let[re,X]=[...Re].find(([q])=>q!==Y.pointerId)[1],z=q=>Math.max(1,Math.hypot(re-q[0],X-q[1]));te(z(xe)/z(he),[re,X],!0)}}});let ue=Y=>{if(Re.has(Y.pointerId)&&(Re.delete(Y.pointerId),Re.size||i.classList.remove("dragging"),tt&&!Re.size&&$(),!tt&&Y.type==="pointerup")){let[he,xe]=Te(Y);if(!Se||pe?.data!==P)return;he=(he-Se.dx)/Se.k,xe=(xe-Se.dy)/Se.k;let Ce=Be.find(k=>Math.abs(he-k.x)<k.w&&Math.abs(xe-k.y)<k.h);Ce&&n(Ce.value)}};i.addEventListener("pointerup",ue),i.addEventListener("pointercancel",ue),i.addEventListener("lostpointercapture",ue),i.addEventListener("wheel",Y=>{Y.preventDefault(),te(Math.exp(Ei(-Y.deltaY*.002,-.5,.5)),Te(Y),!0)},{passive:!1}),i.addEventListener("dblclick",Y=>te(1.65,Te(Y))),i.addEventListener("keydown",Y=>{if(["+","=","-"].includes(Y.key)){Y.preventDefault(),te(Y.key==="-"?.67:1.5);return}Y.key.startsWith("Arrow")&&(Q=!1,b+=Y.key==="ArrowLeft"?80:Y.key==="ArrowRight"?-80:0,S+=Y.key==="ArrowUp"?80:Y.key==="ArrowDown"?-80:0,Y.preventDefault(),$())});function He(Y=""){if(!P)return[];let he=Y.trim().toLowerCase();if(!he)return P.defaults;let xe=he.replace(A==="hf"?/^(?:安徽省)?合肥市?/:/^上海市?/,""),Ce=xe.length>=2?xe:he,k=q=>q.toLowerCase().replace(/\s/g,""),re=k(he),X=k(Ce),z=[];for(let q of P.search){let oe=k(q.name),we=oe===re?0:oe===X?1:oe.startsWith(re)?2:oe.includes(re)?3:oe.startsWith(X)?4:oe.includes(X)?5:P.stations.includes(q)&&/^(?:特斯拉|超充|充电桩|充电)$/.test(X)?6:q.kind===5&&k(q.address).includes(X)?7:-1;we>=0&&z.push({p:q,rank:we})}return z.sort((q,oe)=>q.rank-oe.rank||q.p.dist-oe.p.dist),z.slice(0,15).map(q=>q.p)}function Ye(Y){if(!P||Y.city!==A)return;let he=bf(P.raw,Y,y);se={dest:Y,points:he?.points||[]},E=0,ie=1,de=0;let xe=[y,Y.xy,...se.points],[Ce,k]=y,[re,X]=y;for(let[z,q]of xe)Ce=Math.min(z,Ce),k=Math.min(q,k),re=Math.max(z,re),X=Math.max(q,X);return Q=!0,Ze(se.bounds=[Ce,k,re,X]),$(),he}function Ze([Y,he,xe,Ce]){E===0&&(C=Ei(Math.min((h-578)/(xe-Y),(u-286)/(Ce-he)),ce(),.55),b=h/2+150-((Y+xe)/2-y[0])*C,S=u/2+32-((he+Ce)/2-y[1])*C)}return ae(),new ResizeObserver(ae).observe(a),ee("hf"),{search:He,changeCity:ee,compass:ze,plan:Ye,reset:Ee,useLocation:V,cancelLocation:T,get located(){return!!P?.located},get city(){return A},get region(){return P?.located?"当前位置附近":kn[A].label},get theme(){return G},get details(){return Z},get traffic(){return D},setTheme(Y){G=Y==="night"?"night":"day",$()},setDetails(Y){Z=!!Y,$()},toggleTraffic(){return D=!D,$(),D},clear(){se=null,Ee()},chargers(){return P?.stations||[]}}}var Sa=[[-253.33,326.67,472,366],[-258,325.33,481,371],[-262.67,324.67,489,374],[-267.33,323.33,497,379],[-272,322,505,383],[-277.33,320.67,515,388],[-282.67,319.33,523,393],[-288,318,533,398],[-293.33,316.67,543,403],[-299.33,315.33,553,407],[-304.67,314,563,413],[-310.67,312,573,418],[-316.67,310.67,583,423],[-323.33,309.33,595,428],[-330,307.33,607,434],[-336.67,306,618,439],[-343.33,304,630,445],[-350.67,302,643,451],[-358,300,655,459],[-365.33,298,669,467],[-373.33,296,683,476],[-381.33,294,696,485],[-390,292,711,493],[-398.67,289.33,726,503],[-407.33,286.67,741,513],[-416.67,284.67,757,523],[-426,282,774,533],[-436,278.67,791,545],[-446.67,276,809,556],[-456.67,272.67,826,568],[-468,269.33,846,581],[-479.33,266,865,593],[-491.33,262,886,607]];var Bf={standard:[[-256,326.4,477,368],[-260,324.8,484,373],[-264.8,324,493,377],[-269.6,322.4,501,382],[-274.4,321.6,510,386],[-280,320,519,390],[-284.8,318.4,528,396],[-290.4,317.6,538,400],[-296,316,547,405],[-301.6,314.4,558,410],[-308,312.8,568,415],[-313.6,311.2,578,421],[-320,309.6,590,426],[-326.4,308,601,431],[-332.8,306.4,612,437],[-340,304.8,624,442],[-346.4,303.2,636,448],[-354.4,300.8,649,455],[-361.6,299.2,662,463],[-369.6,296.8,676,472],[-377.6,295.2,690,480],[-385.6,292.8,703,489],[-394.4,290.4,718,498],[-402.4,288,733,508],[-412,285.6,749,518],[-421.6,283.2,766,528],[-431.2,280,782,539],[-441.6,277.6,800,550],[-452,274.4,818,562],[-462.4,271.2,837,574],[-474.4,267.2,856,587],[-485.6,264,876,600]],lunar:[[-256,282.4,477,412],[-260,280,484,418],[-264.8,276.8,493,424],[-269.6,274.4,501,430],[-274.4,271.2,510,436],[-280,268,519,442],[-284.8,264.8,528,450],[-290.4,261.6,538,456],[-296,258.4,547,462],[-301.6,255.2,558,470],[-308,251.2,568,477],[-313.6,248,578,484],[-320,244,590,492],[-326.4,240.8,601,498],[-332.8,236.8,612,506],[-340,232.8,624,514],[-346.4,229.6,636,522],[-354.4,225.6,649,530],[-361.6,221.6,662,541],[-369.6,216.8,676,552],[-377.6,212.8,690,562],[-385.6,208.8,703,573],[-394.4,204,718,585],[-402.4,199.2,733,597],[-412,194.4,749,610],[-421.6,189.6,766,622],[-431.2,184,782,635],[-441.6,177.6,800,650],[-452,171.2,818,665],[-462.4,164,837,682],[-474.4,157.6,856,697],[-485.6,149.6,876,714]],winter:[[-256,293.6,477,401],[-260,291.2,484,406],[-264.8,288,493,413],[-269.6,285.6,501,418],[-274.4,282.4,510,425],[-280,279.2,519,431],[-284.8,276,528,438],[-290.4,273.6,538,444],[-296,270.4,547,450],[-301.6,267.2,558,458],[-308,264,568,464],[-313.6,260,578,472],[-320,256.8,590,479],[-326.4,253.6,601,486],[-332.8,249.6,612,494],[-340,246.4,624,501],[-346.4,242.4,636,509],[-354.4,238.4,649,518],[-361.6,235.2,662,527],[-369.6,231.2,676,538],[-377.6,226.4,690,549],[-385.6,222.4,703,559],[-394.4,218.4,718,570],[-402.4,213.6,733,582],[-412,209.6,749,594],[-421.6,204.8,766,606],[-431.2,199.2,782,620],[-441.6,192.8,800,635],[-452,185.6,818,650],[-462.4,177.6,837,668],[-474.4,170.4,856,684],[-485.6,162.4,876,702]]};var Bl=n=>Math.max(0,Math.min(1,n)),is=matchMedia("(prefers-reduced-motion: reduce)");function z0(n){let e=document.createElement("canvas"),t=e.getContext("2d");n.append(e);let i=[],s=Sa,r=!1,a="",o=-1,c,l=[],h=0;function u(M,y){if(!r&&y!==0&&y!==Sa.length-1||i[y]!==M||typeof OffscreenCanvas>"u")return;let x=()=>{if(!(i[y]!==M||o!==-1||is.matches))try{c??=new OffscreenCanvas(840,550);let P=Math.min(M.naturalWidth,800),A=Math.min(M.naturalHeight,520);c.getContext("2d").drawImage(M,0,0,P,A,0,0,P,A),c.transferToImageBitmap().close()}catch{}};window.requestIdleCallback?requestIdleCallback(x,{timeout:750}):setTimeout(x,40+18*y)}function d(M,y="low"){if(i[M])return;let x=new Image;x.decoding="async",x.fetchPriority=y;let P=r?"variants/"+a:"motion";x.src="./public/models/highland/"+P+"/"+M+".webp",x.decode().then(()=>u(x,M)).catch(()=>{}),i[M]=x}function f(M){let y=()=>{if(!(M!==h||!l.length||is.matches)){for(let x of l.splice(0,r?1:5))d(x);l.length&&f(M)}};window.requestIdleCallback?requestIdleCallback(y,{timeout:105}):setTimeout(y,25)}function g(){if(!(is.matches||!l.length)){for(let M of l)d(M,"auto");l=[]}}function v(){let M=++h;if(l=[],!(!a||is.matches)){if(r)l=[0,3,1,2];else for(let y=8;y>=1;y/=2)for(let x=y===8?0:y;x<Sa.length;x+=y===8?y:2*y)l.push(x);for(let y of l.splice(0,r?2:5))d(y);l.length&&f(M)}}is.addEventListener("change",v);function m({skin:M,paint:y}){let x=M+"-"+y;x!==a&&(a=x,i.length=0,o=-1,r=x!=="standard-silver",s=r?Bf[M]:Sa,v())}function p(M){g();let y=Bl(M-(r?.5/32:0))*32,x=s.length-1,P=Math.min(x,Math.round(y)),A=B=>r?Math.floor(B/8):B;d(A(P));let E;for(let B=0;B<=x&&E===void 0;B++)for(let se of[P+B,P-B]){if(se<0||se>x)continue;let pe=i[A(se)];if(pe?.complete&&pe.naturalWidth){E=se;break}}if(E===void 0)return!1;let C=i[A(E)],b=Math.min(x,Math.floor(y)),S=Math.min(x,b+1),I=y-b,[W,O,G,Z]=s[b].map((B,se)=>B+(s[S][se]-B)*I);if(o!==E){let[,,B,se]=s[E];(e.width!==900||e.height!==750)&&(e.width=900,e.height=750);let pe=r?E%4*C.naturalWidth/4:0,Se=r?Math.floor(E%8/4)*C.naturalHeight/2:0;t.clearRect(0,0,900,750),t.drawImage(C,pe,Se,B,se,0,0,B,se),o=E}let[,,D,J]=s[E];return n.style.transform="translate3d("+(317+514*M+W)+"px,"+(41+3*M+O)+"px,0) scale("+G/D+","+Z/J+")",!0}return{prepare:m,draw:p,promote:g}}function zf(n){let e=n.infoCard,t=[n.miniPlayer,n.trips,n.tyres],i=1,s=null,r=!1,a=u=>(u+3)%3,o=[...n.parkCards.querySelectorAll("[data-card]")];function c(u,d=0,f){let g=i;i=a(u);let v=f??(a(i-g)===1?1:-1),m=i===g?a(i+v):g,p=is.matches?0:Math.round(230+Math.min(1,Math.abs(d))*55);t.forEach((M,y)=>{let x=y===i;M.getAnimations().forEach(S=>S.cancel()),M.inert=!x,M.style.transform="";let P=p&&(g!==i||d!==0)&&(x||m===y);if(M.hidden=!x&&!P,!P)return;let A=(y===g?0:v)+d,E=x?0:i===g?v:-v,C=S=>"translate3d("+S*100+"%,0,0)",b=M.animate([{transform:C(A)},{transform:C(E)}],{duration:p,easing:"cubic-bezier(.16,.75,.26,1)",fill:"both"});b.onfinish=()=>{i!==y&&(M.hidden=!0),b.cancel()}}),o.forEach((M,y)=>M.setAttribute("aria-pressed",String(y===i)))}e.addEventListener("dragstart",u=>u.preventDefault()),e.addEventListener("pointerdown",u=>{if(s||u.button!==0)return;let d=u.target.closest("button")||e;s={id:u.pointerId,x:u.clientX,w:e.getBoundingClientRect().width,offset:0},r=!1,d.setPointerCapture(u.pointerId)});function l(u){if(s?.id!==u.pointerId)return;let d=(u.clientX-s.x)/s.w;if(!r&&Math.abs(d)<.012)return;r=!0,s.offset=Math.max(-1,Math.min(1,d));let f=d<0?1:-1;t.forEach((g,v)=>{g.getAnimations().forEach(m=>m.cancel()),g.hidden=v!==i&&v!==a(i+f),g.hidden||(g.style.transform="translate3d("+(s.offset+(v===i?0:f))*100+"%,0,0)")})}function h(u){if(s?.id!==u.pointerId)return;u.type==="pointerup"&&l(u);let{offset:d}=s;if(s=null,!r)return;let f=d<0?1:-1;c(u.type==="pointerup"&&Math.abs(d)>.06?i+f:i,d,f)}e.addEventListener("pointermove",l);for(let u of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(u,h);return e.addEventListener("click",u=>{r&&u.detail&&(u.stopPropagation(),r=!1)},!0),c(1),c}function Hf({dom:n,onTarget:e,onHalfway:t,getVehicle:i}){let{screen:s,stage:r,splitHandle:a}=n,o=z0(n.orbitFrames),c=0,l=0,h=0,u=null,d=!1,f=!1,g=(y,x)=>{c=Bl(y),s.classList.toggle("is-sliding",x);let P=c.toFixed(5);n.leftPanel.style.setProperty("--expand",P),n.dockApps.style.setProperty("--expand",P),f!==c>.5&&(f=c>.5,n.leftPanel.classList.toggle("near-wide",f),t(f)),n.mapArea.style.setProperty("--expand",P);let A=r.classList.contains("has-frames")||r.classList.contains("still-moving"),E=r.classList.contains("is-ready")&&r.classList.contains("requires-live"),C=E&&!(x&&A);x&&!r.classList.contains("requires-live")&&r.classList.contains("is-live")&&r.classList.remove("is-live","is-rendered");let b=x&&!C&&o.draw(c);r.classList.toggle("still-moving",x&&!b&&!C),r.classList.toggle("has-frames",b);let S=i();S?.setExpansion(c,x),!x&&A&&E&&S?.wake()},v=()=>{cancelAnimationFrame(h),h=0};function m(y,x=!1){if(y&&s.dataset.gear!=="P")return;if(u){let S=u.id;u=null,a.hasPointerCapture(S)&&a.releasePointerCapture(S)}if(l===Number(y)&&h&&!x)return;if(v(),l=Number(y),!!l!==s.classList.contains("wide-car")&&e(!!l),x||is.matches||Math.abs(l-c)<.001){g(l,!1);return}let P=c,A=l-P,E=235+335*Math.sqrt(Math.abs(A)),C=performance.now(),b=S=>{let I=Bl((S-C)/E);if(I===1){h=0,g(l,!1);return}let W=1-(1-I)**4*(1+3.35*I);g(P+W*A,!0),h=requestAnimationFrame(b)};g(c,!0),h=requestAnimationFrame(b)}a.addEventListener("pointerdown",y=>{if(y.button!==0||u||s.dataset.gear!=="P")return;o.promote(),v(),d=!1;let x=s.classList.contains("portrait")?"clientY":"clientX",P=x==="clientY"?n.leftPanel.clientHeight*.54:n.mapArea.clientWidth;u={id:y.pointerId,start:y[x],p:c,axis:x,span:P,scale:s.getBoundingClientRect().width/s.offsetWidth,last:y[x],time:y.timeStamp,speed:0,active:!1},a.setPointerCapture(y.pointerId)});function p(y){if(!u||y.pointerId!==u.id)return;let x=y[u.axis],P=(x-u.start)/u.scale;!u.active&&Math.abs(P)<5||(u.active=!0,y.timeStamp>u.time&&(x!==u.last||y.timeStamp-u.time>100)&&(u.speed=(x-u.last)/(y.timeStamp-u.time)/u.scale,u.time=y.timeStamp,u.last=x),g(u.p+P/u.span,!0))}a.addEventListener("pointermove",p),a.addEventListener("pointerup",y=>{if(!u||y.pointerId!==u.id)return;p(y);let x=u;if(u=null,!x.active){d=!0,m(!l);return}d=!0;let P=Math.abs(x.speed)>.44&&Math.abs(y[x.axis]-x.start)>12*x.scale;m(P?x.speed>0:Math.abs(c-x.p)>.13?c>x.p:c>=.5)});function M(y){!u||y.pointerId!=null&&y.pointerId!==u.id||(d=!0,u=null,m(!!l))}return a.addEventListener("pointercancel",M),a.addEventListener("lostpointercapture",M),window.addEventListener("blur",M),a.addEventListener("click",y=>{(!d||!y.detail)&&m(!l),d=!1}),s.querySelector(".mini-return").addEventListener("click",()=>m(!1)),is.addEventListener("change",()=>m(!!l,!0)),a.setAttribute("aria-expanded","false"),{go:m,prepare:o.prepare,get progress(){return c}}}hr();var Eo={odometer:117,tripA:117.1,sinceCharge:52.1,ratedRange:462,paint:"silver",skin:"standard",battery:65,showPercent:!1,displayMode:"日间"};function Ta(n,e=n.battery){return Math.round(e*n.ratedRange/100)}function zl(n){for(let[e,t,i,s]of[["odometer",0,999999,1],["tripA",0,99999.9,10],["sinceCharge",0,9999.9,10],["ratedRange",100,1200,1],["battery",0,100,10]]){let r=Number.isFinite(+n[e])?+n[e]:Eo[e];n[e]=Math.round(Math.min(i,Math.max(t,r))*s)/s}Cn.some(e=>e.id===n.paint)||(n.paint="silver"),["standard","lunar","winter"].includes(n.skin)||(n.skin="standard"),["日间","夜间","自动"].includes(n.displayMode)||(n.displayMode="日间"),n.showPercent=n.showPercent===!0}var Lt=n=>document.getElementById(n),Os=n=>n+"px",Vf="",Gf=[];function Wf(n){return Gf.every(([e,t])=>n.style.getPropertyValue(e)===t)}function Rn(){let n=Lt("screen"),e=Lt("simTools"),t=Lt("parametersPanel");if(!n)return;let i=getComputedStyle(document.documentElement),s=Z=>parseFloat(i.getPropertyValue("--safe-"+Z))||0,r=s("left"),a=s("right"),o=s("top"),c=s("bottom"),l=Math.max(1,window.innerWidth-r-a),h=Math.max(1,window.innerHeight-o-c),u=document.body.classList.contains("is-immersive"),d=l<690||h>l*1.09;t.classList.toggle("stacked",d);let f=l-(u||t.hidden||d?0:t.offsetWidth-a),g=h-(u||t.hidden||!d?0:t.offsetHeight-c),v=[u,r,o,l,h,f,g].join("|");if(v===Vf&&Wf(n))return;let m=!u&&(f-h*1.6>=132||g<500&&f>g*1.24&&!d);e.classList.toggle("rail",m);let p=u?0:m?70:48,M=f-(m?p:0),y=g-(m?0:p),x=Math.max(.01,Math.min(M/1600,y/1e3)),P=u?M/x:1600,A=u?y/x:1e3,E=u&&A>=1920,C=E?0:614+Math.min(260,(P-1600)*.384),b=E?Math.min(1540,Math.max(916,(A-84)*.44)):0,S=E?P:C;n.classList.toggle("portrait",E);let I=!E&&n.classList.contains("wide-car")?-1:0;for(let Z of["mapBg","chargerTag"])Lt(Z).tabIndex=I;let W={"--display-width":P,"--display-height":A,"--extra-w":P-1600,"--extra-h":A-1e3,"--map-left":C,"--map-top":b,"--split-width":S,"--left-grow":S-614,"--map-width":P-C,"--map-height":A-b-84,"--park-height":E?b:A-84,"--stage-y":E?0:(A-1e3)*.5};for(let[Z,D]of Object.entries(W))n.style.setProperty(Z,Os(D));n.style.setProperty("--portrait-zoom",String(E?(b-164)/752:1)),document.body.style.setProperty("--exit-x",Os(r+(E?P/2:S*.64)*x));let O=m?Math.min(f/2,M-800*x):f/2,G=m?g/2:Math.max(g/2,p+500*x);if(n.style.left=Os(r+O),n.style.top=Os(o+G),n.style.transform="scale("+x+")",!u){let Z=Math.min(f,Math.max(320,x*1600));e.style.left=Os(r+(m?O+800*x+35:(f-Z)/2)),e.style.width=m?"":Os(Z),e.style.top=Os(o+(m?G:Math.max(0,G-500*x-p)))}Vf=v,Gf=[...Object.keys(W),"--portrait-zoom","left","top","transform"].map(Z=>[Z,n.style.getPropertyValue(Z)])}function $f({state:n,onChange:e,onPersonal:t,roadMap:i}){let s=Pl({state:n,onPersonal:t,roadMap:i}),r=Lt("editorShade"),a=Lt("personalDialog"),o,c=Lt("parametersPanel"),l=Lt("parametersButton"),h=Lt("simTools"),u=Lt("fullButton"),d=Lt("exitFull"),f=Lt("fullEdge"),g=!1,v=!1,m,p=()=>document.fullscreenElement||document.webkitFullscreenElement,M=Lt("simPaint");M.innerHTML=Cn.map(D=>`<button type="button" data-pref="paint" data-value="${D.id}" title="${D.name}" aria-label="${D.name}" style="--paint:${D.hex}"></button>`).join("");let y=c.querySelectorAll("[data-pref]"),x=c.querySelectorAll("[data-setting]"),P=c.querySelectorAll('[data-pref="skin"] img'),A;function E(){if(!c.hidden){s.refresh();for(let D of y)D.setAttribute("aria-pressed",String(n[D.dataset.pref])===D.dataset.value?"true":"false");for(let D of x)(document.activeElement!==D||D.type==="range")&&(D.value=n[D.dataset.setting]);if(A!==n.paint){A=n.paint;for(let D of P){let J=Ji({skin:D.parentElement.dataset.value,paint:A});D.getAttribute("src")!==J&&(D.src=J)}}Lt("paintName").textContent=Cn.find(D=>D.id===n.paint).name,Lt("simBattery").textContent=Math.round(n.battery)+"%  ·  "+Ta(n)+" km",Lt("paintNotice").hidden=!Lt("stage").classList.contains("is-fallback")}}new MutationObserver(E).observe(Lt("stage"),{attributes:!0,attributeFilter:["class"]});function C(D,J=!1,B="car"){D&&(o=document.activeElement,s.select(B)),!D&&a.open&&a.close(),c.hidden=!D,r.hidden=!D||!v,Lt("screen").inert=D&&v,l.setAttribute("aria-expanded",String(D)),E(),Rn(),D?Lt("closeParameters").focus({preventScroll:!0}):J&&(o?.isConnected&&!o.closest("[hidden]")?o:v?Lt("profileBtn"):l).focus({preventScroll:!0})}r.addEventListener("click",()=>C(!1,!0));function b(D){Object.assign(n,D),zl(n),e(D),E()}l.addEventListener("click",()=>C(c.hidden));for(let D of["closeParameters","applyParameters"])Lt(D).addEventListener("click",()=>C(!1,!0));Lt("defaultParameters").addEventListener("click",()=>{s.reset()||b(Eo)});for(let D of y)D.addEventListener("click",()=>{let{pref:J,value:B}=D.dataset;b({[J]:J==="showPercent"?B==="true":B})});for(let D of x){let J=D.dataset.setting;D.addEventListener("input",()=>{Number.isFinite(D.valueAsNumber)&&b({[J]:D.valueAsNumber})}),D.addEventListener("blur",()=>{D.value=n[J]}),D.addEventListener("keydown",B=>{B.key==="Enter"&&(B.preventDefault(),D.blur())})}function S(D){v=D,document.body.classList.toggle("is-immersive",D),h.hidden=D,d.hidden=f.hidden=!D,W(),!c.hidden&&D&&C(!1),r.hidden=!0,Lt("screen").inert=!1,Rn(),requestAnimationFrame(Rn),D||u.focus({preventScroll:!0})}async function I(){if(g)return;if(v){let B=document.exitFullscreen||document.webkitExitFullscreen;if(p()&&B)try{await B.call(document)}catch{}p()||S(!1);return}c.hidden||C(!1);let D=document.documentElement,J=D.requestFullscreen||D.webkitRequestFullscreen;if(S(!0),!!J){g=!0;try{await J.call(D)}catch{}finally{g=!1,Rn()}}}function W(){clearTimeout(m),d.classList.remove("revealed"),f.setAttribute("aria-expanded","false"),d.tabIndex=-1}function O(){!v||!c.hidden||(d.classList.add("revealed"),f.setAttribute("aria-expanded","true"),d.tabIndex=0,clearTimeout(m),m=setTimeout(W,2600))}u.addEventListener("click",I),d.addEventListener("click",I),f.addEventListener("click",D=>{O(),D.detail||d.focus({preventScroll:!0})}),d.addEventListener("pointerenter",()=>clearTimeout(m)),d.addEventListener("pointerleave",()=>{d.classList.contains("revealed")&&O()}),d.addEventListener("focus",()=>clearTimeout(m)),d.addEventListener("blur",W);for(let D of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(D,()=>S(!!p()));document.addEventListener("pointermove",D=>{v&&!D.buttons&&D.pointerType==="mouse"&&D.clientY<=5&&O()},{passive:!0}),document.addEventListener("pointerdown",D=>{!v||d.contains(D.target)||f.contains(D.target)||(D.clientY<=5?O():d.classList.contains("revealed")&&W())},{passive:!0}),document.addEventListener("keydown",D=>{if(a.open)return;let J=D.target.closest?.("input,textarea,select,[contenteditable=true]");if(D.key==="Escape"&&(v||!c.hidden)){D.stopImmediatePropagation(),c.hidden?v&&(p()?I():S(!1)):C(!1,!0);return}!J&&!D.ctrlKey&&!D.altKey&&!D.metaKey&&D.key.toLowerCase()==="f"&&!D.repeat&&(D.preventDefault(),D.stopImmediatePropagation(),I())},!0),window.visualViewport?.addEventListener("resize",Rn),window.addEventListener("pageshow",Rn),document.addEventListener("visibilitychange",()=>{document.hidden||Rn()});let G=Lt("screen"),Z=!1;return new MutationObserver(()=>{Z||Wf(G)||(Z=!0,Rn(),requestAnimationFrame(()=>{Z=!1}))}).observe(G,{attributes:!0,attributeFilter:["style"]}),Rn(),{refresh:E,edit:D=>C(!0,!1,D),refreshPersonal:()=>{!c.hidden&&!c.contains(document.activeElement)&&s.redraw()}}}var sn=n=>pi(n,"ic"),Xf=(n,e,t)=>n.map((i,s)=>`<button type="button" data-${e}="${s}" aria-pressed="${s===t}">${i}</button>`).join(""),qf=[[337.8,337,336.7,336.1,335.2,334.5,333.9,333.1,332.3,332.4,332,331.6,331.2,330.7,330.5,330.3,329.8,329.4,328.9,328.2,327.8,327.4,327.1,326.8,326.6,326.1,325.4,325.2,324.9,324.7,324.4,324,323.7,323.6,323.5,322.1,321.4,320.9,320.7,320.8,320.5,320.1,319.6,319.4,318.7,318.8,318.6,317.9,318.1,316.5,316.6,316.6,315.7,315.4,314.9],[337.8,337.1,336.7,336.3,335.9,335.6,335,334.4,334.1,333.6,333,332.6,332,331.9,331.5,330.6,330.1,329.6,329.4,328.9,328.3,327.9,327.6,327,326.5,326.1,325.7,325.1,324,323.8,323.3,323.1,322.6,322.1,321.7,321.3,321.1,320.5,320.2,319.6,318.9,318.6,318.3,317.9]],H0=["驾驶","驻车","消耗"],V0=[["carFront","驾驶","15.5","+0.0",0],["fanCN","温度控制","4.7","+2.0",34],["battery","电池温度调节","0.0","+0.0",0],["chargeBolt","其他","1.9","+1.0",17]],G0=[["sentry","哨兵模式","1.2","+0.9",17],["fanCN","温度控制","0.6","+0.5",9],["battery","电池温度调节","0.0","+0.0",0],["chargeBolt","其他","0.3","+0.2",5]],W0=n=>[["carFront","行程 A",n.tripA.toFixed(1),"170.5",27],["fanCN","自充电以来",n.sinceCharge.toFixed(1),"180.7",36],["battery","最近 10 公里","10.0","161.3",19],["chargeBolt","最近 25 公里","25.0","168.8",21]];function Yf(n,e,t){let{energy:i,rated:s}=n,r=i===1,a=i===2,o=s?"额定值":"行程预测值",c=[V0,G0,W0(t)][i],l=(C,b)=>C.toFixed(2)+" "+b.toFixed(2),h=615,u=208,d=(C,b)=>r?Math.floor(C*10/12)/10+294.1:a?159+Math.sin(b*.59)*24+Math.cos(b*.25)*10+Math.sin(.64*b)*11+b%3*4:C,f=(C,b)=>C.map((S,I)=>{let W=I*h/(C.length-1),O=a?b?110:u-(d(S,I)-60)*.87:r?(321-d(S,I))*50:(340-S)*6.94;return l(W,O)}).join(" L"),g=f(qf[0],!1),v=s?`0 15 L${h} ${r?70:a?108:148}`:f(qf[1],!0),m=a?"Wh/km":"km",p=g.split(" ").at(-1),M=r?[321,320,319,318,317]:a?[300,240,180,120,60]:[340,335,330,325,320,315,310],y=r?["驻车时长","30 分钟","60 分钟","90 分钟","120 分钟"]:a?["行驶公里数","5 km","10 km","15 km","25 km"]:["行驶公里数","5 km","10 km","15 km","18.7 km"],x=a?"170.5 Wh/km 平均能耗":(r?"2.1":"22.2")+" 公里已消耗",P=r?"319.1":a?"170.5":"314.9",A=r?"最近一次驻车":a?"过去 25 公里":"上一个行程",E=r?["驻车期间，哨兵模式和温度控制会消耗电量。","在充电时提前调节车内温度，可以减少出发后的耗电量。"]:["寒冷天气会增加温度控制活动、空气阻力、轮胎阻力和电池温度调节，从而比行程耗电多 0.6 km。","使用制动踏板已耗费 0.4 km。适时使用能量回收制动可提高效率。"];return`<div class="energy-page">
    <div class="energy-tabs">${sn("energyCN")}<b>能量</b>${Xf(H0,"energy",i)}</div>
    <div class="energy-summary"><div><div>${x} ${sn("info")}</div>
    <p>${a?"行程 A · "+t.tripA.toFixed(1)+" km":"高于<em>"+o+(r?" 1.6":s?" 3.5":" 3.0")+" km</em>"}</p></div>
    <div class="energy-switch">${Xf(["行程","额定值"],"rated",s)}</div></div>
    <section class="energy-chart" aria-label="模拟能耗曲线">
      <small>${a?"能耗":"电池续航里程"}</small>
      ${M.map((C,b)=>`<div style="top:${32+u*b/(M.length-1)}px" class="energy-grid"><span>${C} ${m}</span></div>`).join("")}
      <svg viewBox="0 0 615 208" preserveAspectRatio="none" fill="none">
        <defs><linearGradient id="engFill" x2="0" y2="1"><stop stop-color="#eabc63" stop-opacity=".47"/><stop offset="1" stop-color="#f8d681" stop-opacity=".1"/></linearGradient></defs>
        <path d="M${g}V208H0Z" fill="url(#engFill)"/>
        <path d="M${v}" stroke="#8d9194" stroke-width="1.6"/>
        <path d="M${g}" stroke="#dda43e" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M364 107V208M401 115V208" stroke="#91e5b9" stroke-opacity=".2" stroke-width="12"/>
        <path d="M352 105L384 107L402 114" stroke="#87c68e" stroke-width="2"/>
        <circle cx="615" cy="${p}" r="5.5" fill="#e1a138"/>
      </svg>
      <aside><b>${A}</b><p>${e==="nearby"?"当前位置附近":e==="sh"?"上海静安":r?"合肥市包河区":"特斯拉 (合肥包河特斯拉中心)"}</p>
        <em>${a?"平均能耗":"最终预测"}</em><span>${a?"":sn("battery")}${P} ${m}</span></aside>
      <div class="energy-axis">${y.map((C,b)=>`<span style="left:${[0,263,449,644,746][b]}px">${C}</span>`).join("")}</div>
    </section>
    <div class="energy-bottom"><section><div class="energy-label">能耗<span>${a?"平均能耗":"能耗相较于"+o}</span></div>
      ${c.map(([C,b,S,I,W])=>`<div class="energy-row"><i>${sn(C)}</i>
        <div>${b}<p>${S} km</p></div><span>${I}${a?" Wh/km":" km"}</span><b style="--extra:${W}px"></b></div>`).join("")}
    </section>
    <aside><div class="energy-label">里程提示</div><ul>${E.map(C=>`<li>${C}</li>`).join("")}</ul></aside></div>
  </div>`}function Zf(n,e,t,i,s){let r=[["climate","fanCN","空调"],["seat","seatCN","座椅"],["music","music","音乐"],["video","theatreCN","剧场"],["arcade","arcadeCN","游戏厅"],["control","controlCN","控制"]],a=(o,c,l,h="")=>`<button type="button" data-rear="${o}" title="${c}" aria-label="${c}" class="${h}">${l}</button>`;return`<section class="rear-page">
    <div class="rear-display ${n.lock?"locked":""}"><div class="rear-preview">
      <span class="rear-clock">${t}</span><span class="rear-deg">${i} °C</span>
      ${a("power","后排空调电源",sn("powerCN"),e.rearPower?"on":"")}
      ${["left","right"].map((o,c)=>`<div class="rear-flows ${o}">
        ${a("top"+c,"上出风口",sn("flow1"),n["top"+c]?"on":"")}
        ${a("down"+c,"下出风口",sn("flow2"),n["down"+c]?"on":"")}
      </div>`).join("")}
      ${n.lock?`<div class="rear-locked">${sn("lockSolid")}后显示屏已锁定</div>`:""}
    </div>
    <div class="rear-bar"><div>${a("less","减小风量",sn("chevronLeft"))}${sn("fanCN")} ${e.rearPower?e.rearFan:"关"}${a("more","增大风量",sn("chevronRight"))}</div>
      ${r.map(([o,c,l])=>a(o,l,sn(c),o==="climate"?"selected":"")).join("")}
      <div>${a("volDown","减小音量",sn("chevronLeft"))}${a("mute","静音",sn(s.muted?"mute":"volume"))}${a("volUp","增大音量",sn("chevronRight"))}</div>
    </div></div>
    <div class="rear-pref"><span>扬声器来源</span>
      <div>${a("frontSpk","前排",sn("displayCN")+"前",n.speaker?"":"selected")}${a("rearSpk","后排",sn("rearCN")+"后",n.speaker?"selected":"")}</div>
    </div>
    <div class="rear-pref"><span>显示屏镜像</span>
      ${a("lock",n.lock?"解锁后显示屏":"锁定后显示屏",sn("displayCN")+(n.lock?"解锁":"锁定")+"后显示屏",n.lock?"selected":"")}
    </div></section>`}var Ln=n=>pi(n,"ic"),fn=(n,e,t,i,s=!1,r="")=>`<button type="button" style="left:${i}px" class="${r}" data-air="${n}" aria-label="${e}" aria-pressed="${!!s}">${t}</button>`,$0=["向上送风","正面送风","脚部送风"],X0=[["off","关",""],["hold","保持","fanCN"],["pet","爱犬","pet"],["camp","露营","campCN"]],q0=["自动","内循环","外循环"];function Y0(n,e){let{rear:t,vents:i,parkMode:s,circ:r,power:a,rearPower:o}=e,c=t?o:a,l=h=>{let u=t?e.heat[h]:n.seatHeat[h],d=h==="driver",f=(t?"后排":"前排")+(d?"左侧":"右侧")+"座椅加热";return fn(h,f,Ln("seatCN")+(u?`<small>${"●".repeat(u)}</small>`:""),d?54:1550,u>0,d?"warm":"warm flip")};return`<div class="keep-climate">
    ${X0.map(([h,u,d],f)=>fn(h,u,(d?Ln(d):"")+u,82+f*151,h===s)).join("")}
  </div>
  <div class="air-stage ${t?"rear":""} ${c?"":"off"}">
    <div class="air-top">
      ${fn("power","空调电源",Ln("powerCN"),46,c)}
      ${fn("auto","自动空调","自动",150,n.climateAuto&&c)}
      ${t?"":fn("ac","制冷","A/C",253,n.acOn&&c)+$0.map((h,u)=>fn("vent"+u,h,Ln("flow"+u),360+106*u,!!(i[u]&&c))).join("")}
      ${fn("front","前排空调","前排",747,!t,"tab")}
      ${fn("rear","后排空调","后排",849,t,"tab")}
      ${fn("schedule","预约空调",`<span>${n.scheduleTime}</span>${Ln("clock")}`,1498,n.scheduled,"time")}
    </div>
    ${t?`<button type="button" class="rear-power" data-air="power" aria-label="后排空调电源" aria-pressed="${o}">${Ln("powerCN")}</button>`:[0,1].map(h=>Z0(h,!c||!i[1],n.climateAuto?4:n.fan)).join("")}
    <div class="air-bottom">
      ${l("driver")}
      ${t?"":fn("wiperHeat","雨刮器加热",Ln("warmWipers"),158,e.wiperHeat,"warm")+fn("wheel","方向盘加热",Ln("heatedWheel"),267,n.wheelHeat,"warm")+fn("defrostFront","前挡风玻璃除雾",Ln("windshield"),477,n.defrostFront,"warm")+fn("defrostRear","后挡风玻璃除雾",Ln("rearDefog"),586,n.defrostRear,"warm")}
      ${fn("minus","减小风量",Ln("chevronLeft"),705,!1,"fan-step")}
      ${fn("fan","切换自动风量",Ln("fanCN")+`<b>${c?n.climateAuto?"自动":t?e.rearFan:n.fan:"关"}</b>`,796,!1,"air-fan")}
      ${fn("plus","增大风量",Ln("chevronRight"),893,!1,"fan-step")}
      ${t?"":fn("circulate","循环模式",`<small>${q0[r]}</small>${Ln("circulationCN")}`,1009,r===1,"air-mode")}
      ${l("passenger")}
    </div>
  </div>`}function Z0(n,e,t){let i="air-"+n;return`<div class="air-stream ${n?"right":"left"}" data-stream="${n}"
    tabindex="${e?-1:0}" role="group" aria-label="${n?"副驾":"主驾"}面部风向"
    aria-disabled="${e}" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
    aria-description="左右拖动调节分流，上下拖动调节高度，双击或按 Home 复位"
    style="--flow-speed:${(2.1-t*.17).toFixed(2)}s">
    <svg viewBox="-230 -145 460 360" aria-hidden="true">
      <defs>
        <linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="130">
          <stop stop-color="var(--wind)" stop-opacity=".35"/>
          <stop offset=".28" stop-color="var(--wind)" stop-opacity=".68"/>
          <stop offset=".82" stop-color="var(--wind)" stop-opacity=".3"/>
          <stop offset="1" stop-color="var(--wind)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${[-1,1].map(()=>`<g class="jet">
        <ellipse class="jet-face" fill="var(--wind)"/>
        <path class="mist" fill="url(#${i})"/>
        <path class="rays" fill="none" stroke="url(#${i})"/>
        <path class="ripples" fill="none" stroke="url(#${i})"/>
        <circle class="aim" r="17"/><circle class="dot" r="3"/>
      </g>`).join("")}
    </svg>
  </div>`}function Kf(n,e){let t=Number(n.dataset.stream),i=Math.abs(e.x[t]),s=e.y[t],r=Math.min(1,i/95),a=83+s,o=a+35*Math.tanh(a/23),c=n.querySelector("linearGradient"),l=Math.exp(-((o/41)**2));c.setAttribute("y2",o<0?Math.min(-28,o):Math.max(28,o)),n.dataset.spread=String(i),n.dataset.height=String(s),n.setAttribute("aria-label",`${t?"副驾":"主驾"}面部风向，${i?"分流 "+Math.round(i/1.6)+"%":"居中"}，${s<0?"向上":s>0?"向下":"水平"}`),n.querySelectorAll(".jet").forEach((h,u)=>{let d=u?1:-1,f=d*i,g=36+11*r,v=h.querySelector(".jet-face");v.setAttribute("cx",d*Math.max(g,i)),v.setAttribute("cy",a),v.setAttribute("rx",g+7),v.setAttribute("ry",16+12*l),v.style.opacity=String(.37*l);let m=(M,y=!1)=>{let x=d*48+M*46,P=d*Math.max(g,i)+M*g,A=x*.76+P*.24,E=x*.18+P*.82,C=o*.43-12,b=o*.72-10+l*(10+32*M);return y?`L${P} ${o}C${E} ${b} ${A} ${C} ${x} 0Z`:`M${x} 0C${A} ${C} ${E} ${b} ${P} ${o}`};h.querySelector(".mist").setAttribute("d",m(-1)+m(1,!0));let p=Array.from({length:11},(M,y)=>m((y-5)/5)).join("");h.querySelector(".rays").setAttribute("d",p),h.querySelector(".ripples").setAttribute("d",p);for(let M of h.querySelectorAll("circle"))M.setAttribute("cx",f),M.setAttribute("cy",a),M.style.opacity=u&&i<20?"0":"1"})}function jf(n,e){let t=new Map,i=new Map,s=h=>n.querySelector(`[data-stream="${h}"]`),r=()=>!e.rear&&e.power&&e.vents[1]&&!n.closest("[hidden]");function a(h,u,d){let f=Math.round(Math.max(-160,Math.min(160,u))),g=Math.round(Math.max(-175,Math.min(85,d)));if(f===e.x[h]&&g===e.y[h])return;e.x[h]=f,e.y[h]=g;let v=s(h);v&&Kf(v,e)}function o(h){let u=t.get(h.pointerId);if(u){if(t.delete(h.pointerId),!u.dragged&&h.type==="pointerup"){let d=i.get(u.side);d&&h.timeStamp-d.t<360&&Math.hypot(d.x-u.x,d.y-u.y)<18?(a(u.side,0,0),i.delete(u.side)):i.set(u.side,{t:h.timeStamp,x:u.x,y:u.y})}else i.delete(u.side);s(u.side)?.classList.remove("adjusting"),n.hasPointerCapture(h.pointerId)&&n.releasePointerCapture(h.pointerId)}}let c=()=>{for(let h of t.keys())o({pointerId:h});i.clear()};n.addEventListener("pointerdown",h=>{let u=h.target.closest("[data-stream]");if(!u||h.button!==0||!r())return;let d=+u.dataset.stream;if([...t.values()].some(v=>v.side===d))return;h.preventDefault();let f=u.getBoundingClientRect(),g=h.clientX<f.left+f.width/2?-1:1;t.set(h.pointerId,{side:d,x:h.clientX,y:h.clientY,horizontal:Math.abs(e.x[d])*g,vertical:e.y[d],dragged:!1}),n.setPointerCapture(h.pointerId),u.classList.add("adjusting")});let l=h=>{let u=t.get(h.pointerId);if(!u||!r())return;let d=s(u.side).getBoundingClientRect();if(!d.width||!d.height)return o(h);let f=(h.clientX-u.x)*460/d.width,g=(h.clientY-u.y)*360/d.height;!f&&!g||!u.dragged&&Math.hypot(f,g)<3||(u.dragged=!0,u.horizontal=Math.max(-160,Math.min(160,u.horizontal+f)),u.vertical=Math.max(-175,Math.min(85,u.vertical+g)),a(u.side,u.horizontal,u.vertical),u.x=h.clientX,u.y=h.clientY)};return n.addEventListener("pointermove",l),n.addEventListener("pointerup",h=>{l(h),o(h)}),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),window.addEventListener("blur",c),document.addEventListener("visibilitychange",()=>{document.hidden&&c()}),n.addEventListener("keydown",h=>{let u=h.target.closest("[data-stream]");if(!u||!r())return;let d=+u.dataset.stream,f={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10],Home:[-e.x[d],-e.y[d]]};if(!Object.hasOwn(f,h.key))return;h.preventDefault();let[g,v]=f[h.key];a(d,e.x[d]+g,e.y[d]+v)}),{cancel:c,render(h){r()||c(),n.innerHTML=Y0(h,e),n.querySelectorAll("[data-stream]").forEach(u=>{Kf(u,e),u.classList.toggle("adjusting",[...t.values()].some(d=>d.side===+u.dataset.stream))})}}}var Un=n=>pi(n,"ic"),Qf=n=>`./public/assets/covers/mix-${n}.webp`,K0=["发现","我的","排行榜","歌手","播客"],j0=[["黄昏公路 · 海岸线",0,"#cb9275",3],["每日推荐",4,"#425464",2],["华语流行精选",3,"#c69a85",1],["在夜色里开车",Pt[0].cover,"#262638",0],["音乐漫游",2,"#744641",4],["周末出逃",5,"#2c6f68",1]],J0=[["落日飞车｜把旅途写成一首歌",Pt[3].cover,3],["晚风吹过原野，一直在路上",1,1],["从唱针落下的那一刻开始",2,0],["晴天的窗边，听一首轻快的歌",5,3],["星河漫游指南 · 城市慢拍",Pt[2].cover,2],["在天亮之前，留一点时间给自己",Pt[4].cover,4],["把春天带上车",3,1]],Jf=n=>typeof n=="number"?Qf(n):n,Q0='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20 3.7 11.8C-1.8 5.8 7.2 0 12 6.5 16.8 0 25.8 5.8 20.3 11.8Z"/></svg>',e1='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 5h20v15H2zM5 9h11M5 12.5h14M5 16h9"/></svg>',dr=(n,e,t,i)=>`<button type="button" data-mact="${n}" aria-label="${e}" title="${e}" ${i==null?"":`aria-pressed="${i}"`}>${t}</button>`,Ci=(n,e,t,i="")=>`<button type="button" data-browse="${n}" aria-label="${e}" ${i}>${t}</button>`,t1=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");function n1(){let n=new Date().getHours();return n<5?"夜深了":n<11?"早上好":n<14?"中午好":n<18?"下午好":"晚上好"}function Hl(n){return dr("prev","上一曲",Un("prev"))+dr("play",n?"暂停":"播放",Un(n?"pause":"play"))+dr("next","下一曲",Un("next"))}function Co(n,e){return`<img src="${n.cover}" alt=""><span class="track-name"><b>${n.title}</b>
      <small>${Un(e?e+"CN":"user")}${n.artist}</small></span>`}function i1(n,e){return n.map((t,i)=>{let s=Pt[t];return`<button type="button" class="song-row" data-track="${t}" aria-current="${t===e}">
      <span>${String(i+1).padStart(2,"0")}</span>${Co(s)}<small>${s.album}</small><span>${t1(s.duration)}</span></button>`}).join("")}function s1(){return`<section class="music-home">
    <h3>${n1()}</h3>
    <div class="music-tiles">${j0.map(([n,e,t,i])=>`<button type="button" class="feature-mix" data-track="${i}" style="--mix:${t}">
        <img src="${Jf(e)}" alt="" draggable="false"><span>${n}</span></button>`).join("")}</div>
    <h3>${Ci("推荐歌单","查看推荐歌单","推荐歌单"+Un("chevronRight"))}</h3>
    <div class="music-tiles short">${J0.map(([n,e,t])=>`<button type="button" class="playlist-mix" data-track="${t}">
        <img src="${Jf(e)}" alt="" draggable="false"><span>${n}</span></button>`).join("")}</div>
    <h3>场景音乐</h3>
    <div class="scene-mixes">${["清晨出发","城市通勤","沿海公路","星夜漫游"].map((n,e)=>`<button type="button" data-track="${[1,0,3,2][e]}" style="background-image:linear-gradient(#0002,#0007),url(${Qf([1,2,0,4][e])})">${n}</button>`).join("")}</div>
  </section>`}function ep(){let n=["发现"],e=0,t="",i=new Set,s=()=>n[e];function r(l){l==="back"||l==="forward"?e=Math.min(n.length-1,Math.max(0,e+(l==="back"?-1:1))):l!==s()&&n.splice(++e,n.length,l)}function a(l){let h=Pt.map((u,d)=>d);switch(s()){case"我的":h=h.filter(u=>i.has(u));break;case"排行榜":h=[2,1,0,3,4];break;case"歌手":h.sort((u,d)=>Pt[u].artist.localeCompare(Pt[d].artist,"zh-CN"));break;case"播客":h=[4];break;case"搜索":h=h.filter(u=>[Pt[u].artist,Pt[u].album,Pt[u].title].join(" ").toLowerCase().includes(t.trim().toLowerCase()));break}return i1(h,l.index)||`<p class="music-empty">${s()==="我的"?"点按播放器里的爱心，收藏喜欢的歌曲":"未找到匹配的歌曲或歌手"}</p>`}function o(l){if(s()==="发现")return s1();if(s()==="歌词"){let h=Pt[l.index];return`<section class="lyrics"><img src="${h.cover}" alt=""><div><h3>${h.title}</h3>${h.lyrics.map(u=>`<p>${u}</p>`).join("")}</div></section>`}return`<section class="song-list"><h3>${s()==="我的"?"我喜欢的音乐":s()}</h3>
      ${s()==="搜索"?'<input type="search" autocomplete="off" id="songQuery" placeholder="搜索歌曲、歌手或专辑" aria-label="搜索音乐">':""}
      <div id="songRows">${a(l)}</div></section>`}function c(l,h,u,d,f=!1){let g=Pt[h.index],v=d==="cloud",m=l.querySelector(".music-content"),p=f?0:m?.scrollTop||0,M=Array.from(l.querySelectorAll(".music-tiles"),x=>x.scrollLeft);l.innerHTML=`<div class="music-app">
      <div class="music-player">
        <button type="button" class="track-info" data-browse="歌词" aria-label="查看歌词">${Co(g)}</button>
        <div class="player-actions">
          ${dr("like","收藏",Q0,i.has(h.index))}
          ${dr("shuffle","随机播放",Un("shuffle"),u.shuffle)}
          ${dr("repeat",u.repeat==="one"?"单曲循环":u.repeat==="all"?"列表循环":"循环播放",Un("repeat")+(u.repeat==="one"?"<small>1</small>":""),u.repeat!=="off")}
          ${Hl(h.playing)}
          ${Ci("播放队列","播放队列",e1)}
        </div>
        <input type="range" id="mediaProgress" aria-label="播放进度" min="0" max="${g.duration}" step=".25" value="${h.progress}" style="--played:${100*h.progress/g.duration}%">
      </div>
      <nav class="music-nav" aria-label="音乐库">
        ${Ci("switch",v?"切换到 QQ 音乐":"切换到网易云音乐",Un(d+"CN"))}
        ${Ci("搜索","搜索音乐",Un("search"))}
        ${Ci("播放队列","查看列表",Un("list"))}
        <div class="browse-history">
          ${Ci("back","后退",Un("chevronLeft"),e?"":"disabled")}
          ${Ci("forward","前进",Un("chevronRight"),e<n.length-1?"":"disabled")}
        </div>
        <div class="music-tabs">${K0.map(x=>Ci(x,x,x,`aria-pressed="${s()===x}"`)).join("")}</div>
        ${Ci("我的","我的音乐",`<img class="music-avatar" src="${Qi(It(u).avatar)}" alt="">`)}
      </nav>
      <div class="music-content">${o(h)}</div></div>`,l.querySelector(".music-content").scrollTop=p,l.querySelectorAll(".music-tiles").forEach((x,P)=>{f||(x.scrollLeft=M[P]||0),x.onwheel=A=>{if(!A.deltaY||Math.abs(A.deltaX)>Math.abs(A.deltaY))return;let E=x.scrollLeft;x.scrollLeft+=A.deltaY,x.scrollLeft!==E&&A.preventDefault()}});let y=l.querySelector("#songQuery");y&&(y.value=t,f&&y.focus(),y.oninput=()=>{t=y.value,l.querySelector("#songRows").innerHTML=a(h)})}return{draw:c,navigate:r,like:l=>i.has(l)?i.delete(l):i.add(l),reset(){n=["发现"],e=0,t=""}}}hr();var ll="tesla-m3-highland-touchscreen.cn.v4",ht=(n,e="")=>pi(n,("ic "+e).trim()),Qt=(n,e=document)=>e.querySelector(n),pn=(n,e=document)=>Array.from(e.querySelectorAll(n)),w=new Proxy({},{get:(n,e)=>document.getElementById(e)}),An=(n,e,t)=>Math.min(t,Math.max(e,n)),Hn=(n,e,t,i)=>{let s=Number(n);return Number.isFinite(s)?An(s,e,t):i},sa=n=>Math.round(n*10)/10,_i=n=>String(n).padStart(2,"0");var Es=n=>Number(n).toFixed(1),tr=n=>{let e=Math.max(0,Math.floor(n));return`${Math.floor(e/60)}:${_i(e%60)}`},Hd={P:"驻车",R:"倒车",N:"空挡",D:"前进"},h2={off:"关闭",parking:"驻车灯",on:"开启",auto:"自动"},u2={comfort:"轻",standard:"标准",sport:"重"},d2={low:"低",standard:"标准"},f2={creep:"缓行",hold:"保持"},ra={gear:"P",locked:!1,driverTemp:23,passengerTemp:23,tempSplit:!1,climateAuto:!1,petMode:!1,petTemp:21,petPrevLocked:!0,petStart:0,...Eo,charging:!1,chargeLimit:100,lights:"auto",frunkOpen:!1,trunkOpen:!1,doorsOpen:!1,chargePortOpen:!1,view:{...fi},volume:6,muted:!1,sentry:!0,seatHeat:{driver:0,passenger:0},passSeatMode:"auto",acceleration:"standard",steer:"comfort",regen:"standard",stopMode:"hold",blendBraking:!0,slipStart:!1,ambientOn:!1,domeLight:!1,autoHighBeam:!0,wheelHeat:!1,wiper:"off",gloveOpen:!1,recording:!0,wash:!1,brightness:100,autoBrightness:!0,amps:16,scheduled:!1,scheduleTime:"08:00",lowBattery:"auto",lowThreshold:20,assist:"主动巡航控制",blindSpot:!0,collisionWarn:!0,laneGuard:!0,voiceNav:!0,messageRead:!1,precondition:!1,walkAwayLock:!0,childLock:!1,windowLock:!1,mirrorsFolded:!1,acOn:!0,fan:6,defrostFront:!1,defrostRear:!1,...Us(),trackIndex:0,shuffle:!1,repeat:"off",time24:!0,clockSync:!0,weatherUpdated:0},Tg=["locked","driverTemp","passengerTemp","tempSplit","climateAuto","petTemp","battery","chargeLimit","lights","paint","volume","muted","sentry","seatHeat","passSeatMode","acceleration","blendBraking","steer","regen","stopMode","ambientOn","domeLight","autoHighBeam","childLock","windowLock","mirrorsFolded","acOn","fan","defrostFront","defrostRear","trackIndex",...Object.keys(Us()),"shuffle","repeat","time24","clockSync","wheelHeat","wiper","recording","brightness","autoBrightness","amps","scheduled","scheduleTime","lowBattery","lowThreshold","assist","blindSpot","collisionWarn","laneGuard","displayMode","voiceNav","messageRead","precondition","walkAwayLock","odometer","tripA","sinceCharge","ratedRange","showPercent","skin"],_={...ra,seatHeat:{...ra.seatHeat},view:{...ra.view}},at={index:0,playing:!1,progress:0},Ht=!1,ln="rear",Cs=null,hi="driver",Mi=null,Mn=!1,ui=!1,nt=null,Ls="quick",Ot=null,qt=null,da,Zi=null,Zd=!1,il,Ag,ug=!1,p2=0,oo=0;var dg=null,fg=null,pg=null,mg=null,gg=null,vg=null,oa="",ca={...Sl,city:"合肥包河",temp:15,feels:14,high:18,low:8,aqi:65,aqiLabel:"良",condition:"晴",hourly:Sl.hourly.map(n=>({...n,temp:n.temp+4}))};function xg(n){let e={...ra,...Us(),seatHeat:{...ra.seatHeat},view:{...ra.view}};if(!n||typeof n!="object")return e;let t={...e};for(let i of Tg)Object.hasOwn(n,i)&&(t[i]=n[i]);return t.seatHeat={...e.seatHeat,...n.seatHeat||{}},t.driverTemp=sa(Hn(t.driverTemp,15,28,16)),t.passengerTemp=sa(Hn(t.passengerTemp,15,28,16)),t.petTemp=sa(Hn(t.petTemp,15,28,21)),zl(t),uf(t),t.chargeLimit=Hn(t.chargeLimit,50,100,100),t.brightness=Hn(t.brightness,10,100,100),t.amps=Hn(t.amps,5,16,16),t.lowThreshold=Hn(t.lowThreshold,5,30,20),/^([01]\d|2[0-3]):[0-5]\d$/.test(t.scheduleTime)||(t.scheduleTime=e.scheduleTime),["日间","夜间","自动"].includes(t.displayMode)||(t.displayMode=e.displayMode),t.volume=Math.round(Hn(t.volume,0,10,6)),t.fan=Math.round(Hn(t.fan,1,7,3)),t.trackIndex=Math.round(Hn(t.trackIndex,0,Pt.length-1,0)),t.seatHeat.driver=Math.round(Hn(t.seatHeat.driver,0,3,0)),t.seatHeat.passenger=Math.round(Hn(t.seatHeat.passenger,0,3,0)),["off","parking","on","auto"].includes(t.lights)||(t.lights="auto"),["chill","standard"].includes(t.acceleration)||(t.acceleration=e.acceleration),["comfort","standard","sport"].includes(t.steer)||(t.steer=e.steer),["low","standard"].includes(t.regen)||(t.regen="standard"),["creep","hold"].includes(t.stopMode)||(t.stopMode="hold"),["auto","manual"].includes(t.passSeatMode)||(t.passSeatMode="auto"),["off","all","one"].includes(t.repeat)||(t.repeat="off"),t}function m2(){try{let n=JSON.parse(localStorage.getItem(ll)||"null");return xg(n)}catch(n){return console.warn("[Tesla UI] 无法读取本地状态，已使用默认值：",n),xg(null)}}function it(){try{let n={};return Tg.forEach(e=>{n[e]=_[e]}),_.petMode&&(n.locked=_.petPrevLocked),n.seatHeat={..._.seatHeat},localStorage.setItem(ll,JSON.stringify(n)),!0}catch(n){return console.warn("[Tesla UI] 无法写入 localStorage：",n),!1}}function Eg(n=document){pn("[data-icon]",n).forEach(e=>{let t=e.dataset.icon;t&&!e.querySelector(":scope > .ic")&&(e.innerHTML=ht(t))})}function _e(n,e=2400){let t=w.toast;t&&(t.textContent=n,t.classList.add("is-show"),clearTimeout(vg),vg=setTimeout(()=>t.classList.remove("is-show"),e))}function Kd(n=new Date){if(_.time24)return`${_i(n.getHours())}:${_i(n.getMinutes())}`;let e=n.getHours(),t=e>=12?"pm":"am";return e=e%12||12,`${e}:${_i(n.getMinutes())} ${t}`}function g2(n=new Date){let e=n.getHours(),t=_.time24?"":e>=12?" pm":" am",i=_.time24?n.getHours():e%12||12;return`${_.time24?_i(i):i}:${_i(n.getMinutes())}${t}`}function hl(){let n=new Date;_.displayMode==="自动"&&lo();let e=Kd(n);if(w.clockText&&w.clockText.textContent!==e&&(w.clockText.textContent=e),w.clockBtn){let t=`日期与时间：${n.getFullYear()}年${n.getMonth()+1}月${n.getDate()}日 ${e}`;w.clockBtn.getAttribute("aria-label")!==t&&w.clockBtn.setAttribute("aria-label",t),w.clockBtn.title!=="日期与时间"&&(w.clockBtn.title="日期与时间")}}function v2(){let n=new Date,e=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"][n.getDay()],t=`${n.getFullYear()}年${n.getMonth()+1}月${n.getDate()}日 · ${e}`;return`
    <div class="pop-title">${ht("clock")}<span>日期与时间</span></div>
    <div class="pop-big">${We(g2(n))}</div>
    <div class="pop-sub">${We(t)}${_.clockSync?" · 已自动同步":" · 手动时间"}</div>
    <div class="pop-list" style="margin-top:10px">
      <button class="pop-row" type="button" data-pop-act="toggle-time24" aria-pressed="${_.time24}">
        <span><b>24 小时制</b></span>
        <span class="pop-toggle${_.time24?" is-on":""}">${_.time24?"已开启":"已关闭"}</span>
      </button>
      <button class="pop-row" type="button" data-pop-act="toggle-clocksync" aria-pressed="${_.clockSync}">
        <span><b>自动同步时间</b></span>
        <span class="pop-toggle${_.clockSync?" is-on":""}">${_.clockSync?"已开启":"已暂停"}</span>
      </button>
    </div>
    <p class="pop-note">时间会随系统时钟实时更新；点击上方项目可切换显示格式。</p>`}function en(){["clockPop","weatherPop","profilePop","btPop","wifiPop","airbagPop"].forEach(n=>{w[n]&&(w[n].hidden=!0)}),["clockBtn","weatherBtn","profileBtn","wifiBtn","airbagBtn"].forEach(n=>{w[n]&&w[n].setAttribute("aria-expanded","false")}),Mi=null}function x2(n){return{clockPop:"clockBtn",weatherPop:"weatherBtn",profilePop:"profileBtn",wifiPop:"wifiBtn",airbagPop:"airbagBtn"}[n]}function y2(n){switch(n){case"clockPop":return v2();case"weatherPop":return _2();case"profilePop":return M2();case"wifiPop":return w2();case"btPop":return b2();case"airbagPop":return S2();default:return""}}function jd(n){let e=w[n];e.innerHTML=y2(n);let t=Qt(".linked-items",e),i=t&&Qt("[aria-pressed=true]",t);i&&t.scrollHeight>t.clientHeight&&(t.scrollTop=i.offsetTop-t.offsetTop-(t.clientHeight-i.offsetHeight)/2)}function Vd(n){if(!w[n])return;let e=Mi;if(en(),bn(),Vn(),Wt(),e===n)return;Mi=n,w[n].hidden=!1,jd(n);let t=w[x2(n)];t&&t.setAttribute("aria-expanded","true")}function _2(){let n=ca,e=_.weatherUpdated?new Date(_.weatherUpdated):null,t=e?`更新于 ${_i(e.getHours())}:${_i(e.getMinutes())}`:"刚刚更新";return`
    <div class="pop-title">${ht("cloudSun")}<span>天气 · ${We(n.city)}</span></div>
    <div class="pop-weather-head">
      <div>
        <div class="pop-big">${n.temp}°C</div>
        <div class="pop-sub">${We(n.condition)} · 最高 ${n.high}° / 最低 ${n.low}°</div>
      </div>
      <div class="pop-weather-ic">${ht("cloudSun")}</div>
    </div>
    <div class="pop-row"><span>体感温度</span><b>${n.feels}°C</b></div>
    <div class="pop-row"><span>空气质量</span><b>${n.aqi} · ${We(n.aqiLabel)}</b></div>
    <div class="pop-row"><span>风 · 湿度</span><b>${We(n.wind)} · ${We(n.humidity)}</b></div>
    <div class="pop-forecast">${n.hourly.map(i=>`<span><i style="color:#f5a623">${ht(i.icon)}</i>${We(i.time)}<b>${i.temp}°</b></span>`).join("")}</div>
    <div class="pop-actions">
      <button class="pop-btn" type="button" data-pop-act="refresh-weather">${ht("rotate")}刷新天气</button>
    </div>
    <p class="pop-note">${We(t)} · 展示用本地模拟天气，并非实时气象数据。</p>`}function M2(){return`<div class="pop-title">${ht("user")}<span>驾驶员个人资料</span></div>
    <div class="pop-list">
      ${_.profiles.map((n,e)=>`<button class="pop-profile${n.name===_.profile?" is-active":""}" type="button" data-pop-act="set-profile" data-index="${e}" data-value="${We(n.name)}">
        <img class="driver-photo" src="${Qi(n.avatar)}" alt=""><span>${We(n.name)}</span>${n.name===_.profile?ht("check"):""}</button>`).join("")}
    </div>
    <div class="pop-actions"><button type="button" class="pop-btn" data-manage="driver">管理驾驶员资料</button></div>`}function b2(){let n=It(_);return`<div class="pop-title">${ht("bluetooth")}<span>蓝牙</span></div>
    <div class="pop-row"><b>蓝牙</b><button class="pop-toggle${_.bluetooth?" is-on":""}" type="button" aria-pressed="${_.bluetooth}" data-pop-act="toggle-bluetooth">${_.bluetooth?"已开启":"已关闭"}</button></div>
    <div class="linked-items">${[n.phone,...n.devices].map((e,t)=>{let i=_.bluetooth&&n.device===t;return`<button class="pop-row" type="button" data-pop-act="set-device" data-index="${t}" aria-pressed="${i}">
        <span><b>${We(e)}</b><small>${i?"已连接":"未连接"} · ${t?"媒体音频":"电话和媒体"}</small></span>
        ${ht(i?"check":t?"bluetooth":"phone")}</button>`}).join("")}</div>
    <div class="pop-actions"><button type="button" data-manage="devices" class="pop-btn">管理手机和蓝牙设备</button></div>`}function w2(){return`<div class="pop-title">${ht("wifi")}<span>网络与连接</span></div>
    <div class="pop-row"><b>Wi-Fi</b><button class="pop-toggle${_.wifi?" is-on":""}" type="button" aria-pressed="${_.wifi}" data-pop-act="toggle-wifi">${_.wifi?"已开启":"已关闭"}</button></div>
    <div class="linked-items">${_.networks.map((n,e)=>{let t=_.wifi&&_.network===e;return`<button type="button" class="pop-row" data-pop-act="set-network" data-index="${e}" aria-pressed="${t}">
        <span><b>${We(n)}</b><small>${t?"已连接":"已保存"}</small></span>${ht(t?"check":"wifi")}</button>`}).join("")}</div>
    <div class="pop-row"><span>移动网络</span><b>${_.cellular} · ${_.signal} 格</b></div>
    <div class="pop-actions"><button type="button" class="pop-btn" data-manage="devices">管理网络</button></div>`}function S2(){return`
    <div class="pop-title">${ht("airbag")}<span>乘客安全气囊</span></div>
    <div class="pop-big" style="display:flex;align-items:center;gap:10px">${ht("check")} 开启</div>
    <div class="pop-sub">副驾驶座椅占用检测正常，乘客安全气囊处于启用状态。</div>
    <div class="pop-row"><span>副驾安全带</span><b>未占用</b></div>
    <div class="pop-row"><span>后排安全带</span><b>正常</b></div>
    <p class="pop-note">安全气囊状态为界面模拟，不能替代真实车辆仪表提示。</p>`}function T2(n){let e=n.dataset.popAct,t=Number(n.dataset.index);if(e==="toggle-time24")_.time24=!_.time24,hl(),it(),ot(),_e(_.time24?"时间格式：24 小时制":"时间格式：12 小时制");else if(e==="toggle-clocksync")_.clockSync=!_.clockSync,it(),ot(),_e(_.clockSync?"已开启自动同步时间":"已暂停自动同步时间");else if(e==="refresh-weather")_.weatherUpdated=Date.now(),it(),ot(),_e(`已刷新演示天气 · ${ca.city} ${ca.temp}°C`);else if(e==="set-profile"&&_.profiles[t])_.profile=_.profiles[t].name,en(),ia()&&_e("已切换至 "+_.profile);else if(e==="toggle-bluetooth")_.bluetooth=!_.bluetooth,ia();else if(e==="set-device")It(_).device=t,_.bluetooth=!0,ia();else if(e==="toggle-wifi"){if(!_.networks.length){en(),da.edit("devices");return}_.wifi=!_.wifi,ia()&&_e(_.wifi?"Wi-Fi 已开启":"Wi-Fi 已关闭")}else e==="set-network"&&_.networks[t]&&(_.network=t,_.wifi=!0,ia())}function A2(){return[{part:"frunkOpen",anchor:"1.62,0.93,0.05",tip:"前备箱",icon:"frunk"},{part:"doorsOpen",anchor:"0.25,0.88,-0.9",tip:"车门",icon:"door"},{part:"trunkOpen",anchor:"-2.05,0.90,0.25",tip:"后备箱",icon:"trunk"},{part:"chargePortOpen",anchor:"-2.1,0.805,-0.825",tip:"充电口",icon:"chargeBolt"}].map(n=>`<button type="button" class="part-pin" data-part="${n.part}" data-anchor="${n.anchor}" data-tip="${n.tip}" aria-label="${n.tip}" title="${n.tip}">${ht(n.icon)}</button>`).join("")}function Cg(){return il||(il=E2()),il}async function E2(){w.stage.setAttribute("aria-busy","true"),w.stage.classList.remove("is-deferred"),w.hotspots.innerHTML=A2(),Eg(w.hotspots);try{let{createVehicleStage:n}=await Promise.resolve().then(()=>(hg(),lg));if(!window.WebGL2RenderingContext||!w.carCanvas.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"default"}))throw new Error("WebGL 2 unavailable");Zi=await n({canvas:w.carCanvas,stage:w.stage,hotspotsEl:w.hotspots,savedView:_.view,theme:"light"}),Zd=!0,Zi.setExpansion(gl?.progress||0);let e=Zi.isContextLost();w.stage.classList.toggle("is-ready",!e),w.stage.classList.toggle("is-fallback",e),w.carCanvas.addEventListener("webglcontextlost",()=>{w.stage.classList.remove("is-ready","is-rendered"),w.stage.classList.add("is-fallback"),cl()}),w.carCanvas.addEventListener("webglcontextrestored",()=>{w.stage.classList.add("is-ready"),w.stage.classList.remove("is-fallback"),cl(),Zi.wake()}),Rg(),Zi.setView(_.view)}catch(n){console.warn("当前使用静态驻车渲染",n.message),w.stage.classList.remove("is-live","is-rendered","is-orbit"),w.stage.classList.add("is-fallback")}finally{w.stage.removeAttribute("aria-busy")}}function Rg(){cl(),!(!Zi||!Zd)&&Zi.setState({gear:_.gear,doorsOpen:_.doorsOpen,frunkOpen:_.frunkOpen,trunkOpen:_.trunkOpen,chargePortOpen:_.chargePortOpen,lightsAuto:_.lights==="auto"||_.lights==="on",ambientOn:_.ambientOn,ambientColor:"#54d8ef",paint:_.paint||"silver",skin:_.skin})}function Lg(){w.stage.classList.contains("is-fallback")?_e("当前设备正在使用静态车模"):(Ag.resetView(),it(),_e("3D 车辆视角已重置"))}function Gd(){if(_.petMode){_e("宠物模式开启中，请先关闭宠物模式");return}w.gearMenu.hidden&&(w.gearMenu.hidden=!1,w.gearRail.classList.add("is-menu-open"),en(),bn(),Wt())}function Vn(){w.gearMenu&&(w.gearMenu.hidden=!0,w.gearRail.classList.remove("is-menu-open"))}function Pg(){w.gearMenu.hidden?Gd():Vn()}function C2(){Mn&&_n(!0),ui&&Bt(!0),nt&&zt(!0),en(),bn(),Wt()}function Rs(n,e={}){if(n!=="P"&&rr(!1,!0),!!["P","R","N","D"].includes(n)){if(_.petMode){_e("宠物模式开启中，请先关闭宠物模式再换挡");return}if(Vn(),C2(),_.gear===n){n==="R"&&!Ht&&(Ht=!0,ln="rear",Cs="gear",_.sideCam=!0,Ps()),e.silent||_e(`当前已是 ${n} 挡 · ${Hd[n]}`),ot(),it();return}if(n!=="P"){_.charging=!1;for(let t of["frunkOpen","trunkOpen","doorsOpen","chargePortOpen"])_[t]=!1}w.stage.classList.remove("is-rendered"),_.gear=n,n==="P"&&_.paint==="silver"&&_.lights==="auto"&&w.stage.classList.remove("is-live"),n==="R"?(Ht=!0,ln="rear",Cs="gear",_.sideCam=!0):Ht&&(Ht=!1,Cs=null),Ps(),ot(),it()}}function Ig(n){n==="up"?Rs("D"):n==="down"?Rs("R"):n==="park"?Rs("P"):n==="menu"&&Pg()}function R2(){let n=w.gearWrap,e=w.gearRail;if(!n||!e)return;let t=null;e.addEventListener("pointerdown",r=>{if(r.pointerType==="mouse"&&r.button!==0||r.target.closest(".rail-car"))return;let a=r.target.closest("button[data-rail]");t={id:r.pointerId,x:r.clientX,y:r.clientY,moved:!1,btnAction:a?a.dataset.rail:null};try{e.setPointerCapture(r.pointerId)}catch{}}),e.addEventListener("pointermove",r=>{if(!t||t.id!==r.pointerId)return;let a=r.clientX-t.x,o=r.clientY-t.y;Math.abs(a)+Math.abs(o)>6&&(t.moved=!0),e.classList.toggle("is-swiping-up",t.moved&&o<-18&&Math.abs(o)>Math.abs(a)),e.classList.toggle("is-swiping-down",t.moved&&o>18&&Math.abs(o)>Math.abs(a))});let i=(r,a=!1)=>{if(!t||t.id!==r.pointerId)return;let o=t;t=null,e.classList.remove("is-swiping-up","is-swiping-down");try{e.releasePointerCapture(r.pointerId)}catch{}if(a)return;if(!o.moved){o.btnAction&&(oo=performance.now()+280,Ig(o.btnAction));return}let c=r.clientX-o.x,l=r.clientY-o.y;oo=performance.now()+420,Math.abs(l)>=24&&Math.abs(l)>=Math.abs(c)?l<0?(e.classList.add("is-flash-up"),setTimeout(()=>e.classList.remove("is-flash-up"),360),Rs("D")):(e.classList.add("is-flash-down"),setTimeout(()=>e.classList.remove("is-flash-down"),360),Rs("R")):c>=34&&Math.abs(c)>Math.abs(l)&&Gd()};e.addEventListener("pointerup",r=>i(r,!1)),e.addEventListener("pointercancel",r=>i(r,!0)),e.addEventListener("click",r=>{performance.now()<oo||r.target.closest("button")||Rs("P")});let s=null;w.screen.addEventListener("pointerdown",r=>{if(r.pointerType==="mouse"&&r.button!==0)return;let a=w.screen.getBoundingClientRect();(r.clientX-a.left)/a.width*w.screen.offsetWidth>16||_.petMode||(s={id:r.pointerId,x:r.clientX,y:r.clientY,t:performance.now()})}),window.addEventListener("pointerup",r=>{if(!s||s.id!==r.pointerId)return;let a=s;s=null;let o=r.clientX-a.x,c=r.clientY-a.y;o>=46&&o>Math.abs(c)*1.4&&performance.now()-a.t<1e4&&(oo=performance.now()+380,Gd(),w.gearRail.classList.add("is-edge-revealed"),setTimeout(()=>w.gearRail.classList.remove("is-edge-revealed"),700))},!0),window.addEventListener("pointercancel",()=>{s=null},!0)}function L2(n="is-flashing"){w.screen.classList.remove(n),w.screen.offsetWidth,w.screen.classList.add(n),setTimeout(()=>w.screen.classList.remove(n),1300)}function Ng(n){if(_.petMode){_e("宠物模式开启中 · 车辆保持锁定，请先关闭宠物模式");return}let e=typeof n=="boolean"?n:!_.locked;if(e===_.locked){_e(e?"车辆已锁定":"车辆已解锁");return}_.locked=e,ot(),it(),_e(e?"车辆已锁定 · 后视镜折叠":"车辆已解锁 · 车门可开启")}function Dg(){_.sentry=!_.sentry,ot(),it(),_e(_.sentry?"哨兵模式已开启 · 车辆周围监控中":"哨兵模式已关闭")}function P2(n,e){switch(n){case"frunkOpen":return e?"前备箱已打开":"前备箱已关闭";case"trunkOpen":return e?"后备箱已打开":"后备箱已关闭";case"doorsOpen":return e?"车门已解锁并打开":"车门已关闭";case"chargePortOpen":return e?"充电口已打开 · 可连接充电枪":"充电口已关闭";default:return""}}function Jd(n){if(!["frunkOpen","trunkOpen","doorsOpen","chargePortOpen"].includes(n))return;if(_.petMode){_e("宠物模式开启中，车辆已锁定，无法操作车身部件");return}if(_.gear!=="P"){_e(`请先切换到 P 挡再操作${n==="trunkOpen"?"后备箱":n==="frunkOpen"?"前备箱":n==="doorsOpen"?"车门":"充电口"}`);return}let e=!_[n];n==="chargePortOpen"&&!e&&_.charging?(_.charging=!1,_e("充电已停止 · 充电口已关闭")):n==="doorsOpen"&&e&&(_.locked=!1,_.childLock),_[n]=e,n==="doorsOpen"&&_.locked&&(_.locked=!1),ot(),it(),_e(P2(n,e))}function Ps(){let n=w.cameraOverlay;if(!n)return;if(n.hidden=!Ht,!Ht){w.camSides&&(w.camSides.hidden=!0);return}n.dataset.cam=ln;let e=ks.cameras;if(w.camMainB&&(w.camMainB.hidden=ln!=="side"),w.camMainA){let i=ln==="rear"?e.rear:ln==="front"?e.front:e.left;w.camMainA.getAttribute("src")!==i&&(w.camMainA.src=i),w.camMainA.alt=ln==="rear"?"倒车摄像头画面":ln==="front"?"前视摄像头画面":"左侧摄像头画面"}w.camMainB&&ln==="side"&&w.camMainB.getAttribute("src")!==e.right&&(w.camMainB.src=e.right),pn("#camTabs [data-cam]").forEach(i=>i.setAttribute("aria-selected",String(i.dataset.cam===ln)));let t=ln!=="side"&&_.sideCam;if(t)for(let i of pn("#camSides img[data-src]"))i.src=i.dataset.src,i.removeAttribute("data-src");w.camSides.hidden=!t,w.camSidesToggle.hidden=ln==="side",w.camSidesToggle.setAttribute("aria-pressed",String(t)),w.camSidesToggle.setAttribute("aria-label",t?"收起侧视摄像头":"展开侧视摄像头"),w.camTitle.textContent={rear:"后",front:"前",side:"侧"}[ln],Wd(!1)}function Wd(n){w.camTitle.setAttribute("aria-expanded",String(n)),Qt(".camera-controls").hidden=!n}function yg(n="front",e={}){if(_.petMode){_e("宠物模式开启中，无法打开摄像头");return}["rear","front","side"].includes(n)||(n="front"),Ht=!0,ln=n,Cs=e.source||"manual",_.sideCam=!0,_n(!0),Bt(!0),zt(!0),en(),bn(),Wt(),Vn(),Ps(),ot()}function la(n=!1){if(!Ht)return;let e=Cs==="gear";Ht=!1,Cs=null,Ps(),ot(),n||(e&&_.gear==="R"?_e("已隐藏倒车影像 · 可点击摄像头应用重新打开",2800):_e("摄像头已关闭"))}function _g(n){["rear","front","side"].includes(n)&&(ln=n,Ps())}function I2(){!Ht||ln==="side"||(_.sideCam=!_.sideCam,Ps())}function kg(){if(!w.petElapsed||!_.petMode)return;let n=Math.max(0,Math.floor((Date.now()-(_.petStart||Date.now()))/1e3));w.petElapsed.textContent=`已开启 ${tr(n)} · 请勿将宠物独自留在高温车内过久`}function Qd(){if(!_.petMode){if(_.gear!=="P"){_e("请先切换到 P 挡，再开启宠物模式");return}_n(!0),zt(!0),Bt(!0),Ht=!1,Cs=null,Ps(),en(),bn(),Vn(),Wt(),_.petPrevLocked=_.locked,_.petMode=!0,_.locked=!0,_.petStart=Date.now(),_.petTemp=sa(Hn(_.petTemp,15,28,21)),ot(),it(),_e(`宠物模式已开启 · 车厢温度保持中（${Es(_.petTemp)}°C）`,3e3)}}function Ug(){_.petMode&&(_.petMode=!1,_.locked=_.petPrevLocked!==!1,_.petStart=0,ot(),it(),_e(_.locked?"宠物模式已关闭 · 车辆保持锁定":"宠物模式已关闭 · 车辆已解锁",2800))}function N2(){_.petMode?Ug():Qd()}function Mg(n){_.petMode&&(_.petTemp=sa(An(_.petTemp+n,15,28)),ot(),it(),_e(`宠物模式温度 ${Es(_.petTemp)}°C`))}function bg(n,e){n&&(n.classList.toggle("is-on",e>0),n.classList.remove("level-1","level-2","level-3"),e>0&&n.classList.add(`level-${e}`),n.setAttribute("aria-pressed",String(e>0)),n.setAttribute("aria-label",`座椅加热 ${e>0?`${e} 档`:"关闭"}，点击切换档位`),n.title=`座椅加热：${e>0?`${e} 档`:"关闭"}（点击切换）`,n.dataset.level=String(e))}function rl(n){if(_.petMode){_e("宠物模式开启中，座椅控制已锁定");return}["driver","passenger"].includes(n)&&(_.seatHeat[n]=((Number(_.seatHeat[n])||0)+1)%4,n==="driver"&&(_.passSeatMode="manual"),ot(),it(),_e(`${n==="driver"?"主驾":"副驾"}座椅加热 · ${_.seatHeat[n]===0?"已关闭":`${_.seatHeat[n]} 档`}`))}function D2(){_.passSeatMode=_.passSeatMode==="auto"?"manual":"auto",ot(),it(),_e(_.passSeatMode==="auto"?"副驾座椅加热 · 自动模式":"副驾座椅加热 · 手动模式")}function $d(n){_.volume=Math.round(An(_.volume+n,0,10)),_.muted=_.volume===0,ot(),it(),_e(_.muted?"音量已静音":`音量 ${_.volume} / 10`)}function Og(){_.volume<=0&&_.muted?(_.volume=3,_.muted=!1,_e("已取消静音")):_.volume<=0?(_.volume=3,_.muted=!1,_e("音量 3 / 10")):(_.muted=!_.muted,_e(_.muted?"已静音":`已取消静音 · 音量 ${_.volume} / 10`)),ot(),it()}var ul,yt={rear:!1,power:!0,rearPower:!0,rearFan:3,vents:[!0,!0,!0],circ:0,wiperHeat:!1,parkMode:"off",heat:{driver:0,passenger:0},x:[0,0],y:[0,0]};function k2(n){let e=yt.rear?"rearPower":"power";if(n==="schedule"){bn(),Is("schedule");return}if(n==="pet"){bn(),Qd();return}if(["off","hold","camp"].includes(n)){if(_.gear!=="P"){_e("请先挂入驻车挡");return}yt.parkMode=n,n!=="off"&&(yt.power=!0)}if(n==="power"&&(yt[e]=!yt[e]),n==="ac"&&(_.acOn=!_.acOn,yt.power=!0),(n==="front"||n==="rear")&&(yt.rear=n==="rear"),(n==="auto"||n==="fan")&&(yt[e]=!0,_.climateAuto=!_.climateAuto),n.startsWith("vent")){let t=Number(n.slice(-1));yt.vents[t]=!yt.vents[t],_.climateAuto=!1,yt.power=!0}if((n==="driver"||n==="passenger")&&(yt.rear?yt.heat[n]=(yt.heat[n]+1)%4:(_.seatHeat[n]=(_.seatHeat[n]+1)%4,n==="passenger"&&(_.passSeatMode="manual"))),n==="wheel"&&(_.wheelHeat=!_.wheelHeat),n==="wiperHeat"&&(yt.wiperHeat=!yt.wiperHeat),(n==="defrostRear"||n==="defrostFront")&&(_[n]=!_[n]),n==="plus"||n==="minus"){_.climateAuto=!1,yt[e]=!0;let t=n==="plus"?1:-1;yt.rear?yt.rearFan=An(yt.rearFan+t,1,7):_.fan=An(_.fan+t,1,7)}n==="circulate"&&(yt.circ=(yt.circ+1)%3),ot(),it()}function bn(){!w.tempPopover||w.tempPopover.hidden||(ul?.cancel(),w.tempPopover.hidden=!0,w.driverTempBtn.classList.remove("is-controlling"),w.passengerTempBtn.classList.remove("is-controlling"),w.driverTempBtn.setAttribute("aria-expanded","false"),w.passengerTempBtn.setAttribute("aria-expanded","false"))}function co(n,e=!1){if(e=e||_.gear==="R"||Ht,_.petMode){_e("宠物模式中请使用宠物模式温度按钮");return}if(!w.tempPopover.hidden&&hi===(_.tempSplit?n:"driver")&&!e&&w.tempPopover.classList.contains("full-ac")){bn();return}e||(zt(!0),_n(!0),Bt(!0),yt.rear=!1),e&&ul?.cancel(),w.airPanel.hidden=e,w.tempAdjust.hidden=!e,w.tempPopover.classList.toggle("full-ac",!e),en(),Vn(),Wt(),hi=_.tempSplit?n:"driver",w.tempPopover.hidden=!1,w.driverTempBtn.setAttribute("aria-expanded",String(hi==="driver")),w.passengerTempBtn.setAttribute("aria-expanded",String(hi==="passenger"&&_.tempSplit)),dl()}function dl(){if(!w.tempPopover||w.tempPopover.hidden)return;if(!w.airPanel.hidden){ul?.render(_);return}let n=_.tempSplit,e=n?hi:"driver",t=n?_[e==="passenger"?"passengerTemp":"driverTemp"]:_.driverTemp;w.tempPopTitle.textContent=n?e==="passenger"?"副驾温度":"主驾温度":"座舱温度",w.tempPopBig.textContent=Es(t),w.splitTempLabel.textContent=n?"合并":"拆分",w.splitTempSub.textContent=n?"恢复主副驾同步":"主副驾独立调温",w.splitTempBtn.setAttribute("aria-pressed",String(n)),w.climateAutoLabel.textContent=_.climateAuto?"自动":"手动",w.climateAutoSub.textContent=_.climateAuto?"座舱自动恒温":"手动风量",w.climateAutoBtn.setAttribute("aria-pressed",String(_.climateAuto)),w.tempPopHint.textContent=n?"已拆分：左右箭头分别调节主驾与副驾温度；再次点击可合并。":"点击“拆分”后，主驾与副驾可独立设定温度。"}function sl(n,e){if(_.petMode){_e("宠物模式中请使用宠物模式温度按钮");return}let t=n==="passenger"?"passenger":"driver",i;_.tempSplit?i=_[t==="passenger"?"passengerTemp":"driverTemp"]:i=_.driverTemp;let s=sa(An(i+e,15,28));if(s===i){_e(`温度已${e<0?"降至最低 15.0°C":"升至最高 28.0°C"}`);return}_[t==="passenger"?"passengerTemp":"driverTemp"]=s,_.tempSplit||(_.driverTemp=s,_.passengerTemp=s),ot(),it();let r=_.tempSplit?t:"driver";w.tempPopover.hidden||dl();let a=r==="passenger"?w.passengerTempBtn:w.driverTempBtn;a&&(a.classList.remove("is-bump"),a.offsetWidth,a.classList.add("is-bump"),setTimeout(()=>a.classList.remove("is-bump"),380)),w.tempPopover.hidden&&co(t,!0)}function Fg(){_.tempSplit=!_.tempSplit,_.tempSplit||(_.passengerTemp=_.driverTemp,hi="driver"),ot(),it(),_e(_.tempSplit?"温度已拆分 · 主副驾可独立调温":"温度已合并 · 主副驾同步调温")}function Bg(){_.climateAuto=!_.climateAuto,ot(),it(),_e(_.climateAuto?"空调已切换为自动":"空调已切换为手动")}function bi(){return Pt[An(at.index,0,Pt.length-1)]||Pt[0]}function U2(){let n=bi();w.mediaSourceBtn.innerHTML=Co(n,Ds),w.mediaSourceBtn.setAttribute("aria-label","展开播放器 · "+n.title),w.miniTransport.innerHTML=Hl(at.playing),fo()}function O2(n){(at.index<0||at.index>=Pt.length)&&(at.index=0);let e=typeof n=="boolean"?n:!at.playing;e!==at.playing&&(at.playing=e,ot(),nt==="media"&&tn(),_e(at.playing?`正在播放：${bi().title}`:`已暂停：${bi().title}`))}function F2(n,{autoplay:e=!0,fromQueue:t=!1}={}){if(!Number.isFinite(+n))return;let i=An(Math.round(+n),0,Pt.length-1);i!==at.index&&(at.index=i,at.progress=0,_.trackIndex=i),at.playing=e,ot(),it(),nt==="media"&&tn(),t||_e(`${e?"正在播放":"已选择"}：${bi().title}`)}function Xd(n=!1){let e=Pt.length;if(n&&_.repeat==="one"){at.progress=0,fo();return}let t;_.shuffle?t=e>1?(at.index+1+Math.floor(Math.random()*(e-1)))%e:0:t=(at.index+1)%e,at.index=t,_.trackIndex=t,at.progress=0,at.playing=!0,ot(),it(),nt==="media"&&tn(),n||_e(`下一曲：${bi().title}`)}function B2(){if(at.progress>3){at.progress=0,fo(),nt==="media"&&tn();return}let n=Pt.length;at.index=(at.index-1+n)%n,_.trackIndex=at.index,at.progress=0,at.playing=!0,ot(),it(),nt==="media"&&tn(),_e(`上一曲：${bi().title}`)}function z2(){if(!at.playing)return;let n=bi();if(at.progress+=.25,at.progress>=n.duration){_.repeat==="all"||_.repeat==="one"||_.shuffle||at.index<Pt.length-1?Xd(!0):(at.playing=!1,at.progress=n.duration,ot(),nt==="media"&&tn());return}fo()}function fo(){let n=bi(),e=Math.min(100,100*at.progress/n.duration)+"%";if(w.miniProgress.style.width=e,nt!=="media")return;let t=Qt("#mediaProgress");t&&(t.value=String(Math.min(at.progress,n.duration)),t.style.setProperty("--played",e),t.setAttribute("aria-valuetext",tr(at.progress)+" / "+tr(n.duration)));let i=Qt("#mediaCur");i&&(i.textContent=tr(at.progress))}function H2(){_.shuffle=!_.shuffle,it(),nt==="media"&&tn(),_e(_.shuffle?"随机播放已开启":"随机播放已关闭")}function V2(){_.repeat=_.repeat==="off"?"all":_.repeat==="all"?"one":"off",it(),nt==="media"&&tn(),_e(_.repeat==="off"?"循环播放已关闭":_.repeat==="all"?"列表循环":"单曲循环")}function zg(){w.controlsNav&&(w.controlsNav.innerHTML=Ma.map(n=>`<button type="button" class="ctrl-nav-btn${n.id===Ls?" active":""}" data-cat="${n.id}" aria-current="${n.id===Ls?"page":"false"}">${ht(n.icon)}<span>${n.label}</span></button>`).join(""))}function G2(){switch(Ls){case"charging":return xf(_);case"quick":return vf(_);default:return yf(Ls,_)}}function Hg(n){Ma.some(e=>e.id===n)&&(Ls=n,w.controlsSearch.value="",oa="",zg(),fa(),w.controlsContent.scrollTop=0)}var W2={quick:"灯光 雨刷 雨刮器 亮度 后视镜 方向盘 手套箱 空挡 洗车 哨兵",dynamics:"加速模式 转向重量 驾驶 能量回收制动 停止模式 脱困起步 缓行 保持",lights:"氛围灯 远光大灯 灯光 车顶灯 近光灯",locks:"儿童锁 车窗锁 锁车 解锁 闪灯 前备箱 后备箱 充电口",charging:"电量 电流 上限 阈值 充电口",climate:"宠物 气候 空调 温度 风量 除霜 加热",schedule:"预约充电 预设温度 时间",seats:"主驾 副驾 方向盘加热",display:"地图 显示模式 日间 夜间 白天 亮度 车漆 颜色 时间 视角",safety:"行车记录仪 哨兵 宠物 离车上锁",service:"洗车 胎压 车门 前备箱 后备箱 视角",assist:"巡航 盲区 摄像头 自动转向 防撞 前撞 车道",software:"版本 车型 里程表 系统",voice:"导航 音量 消息"};function qd(n){oa=n.trim().toLowerCase(),fa(),w.controlsContent.scrollTop=0}function ef(){w.screen.style.filter=_.brightness===100?"":"brightness("+(.55+_.brightness*.0045)+")"}function lo(){let n=new Date().getHours(),t=(_.displayMode==="自动"?n<6||n>=19:_.displayMode==="夜间")?"night":"day";w.screen.dataset.theme!==t&&(w.screen.dataset.theme=t),rt.theme!==t&&rt.setTheme(t)}function fa(){if(!w.controlsContent)return;if(w.settingsProfile.textContent=_.profile,oa){let i=Ma.filter(s=>(s.label+" "+W2[s.id]).includes(oa));w.controlsContent.innerHTML=i.map(s=>'<button type="button" class="ctrl-nav-btn result-cn" data-cat="'+s.id+'">'+ht(s.icon)+s.label+"</button>").join("")||'<div class="ctrl-empty">未找到相关的设置</div>';return}w.controlsContent.innerHTML=G2();let n=Qt("#ctrlChargeLimit");if(n){let i=Qt("#ctrlChargeLimitOut");n.addEventListener("input",()=>{_.chargeLimit=Math.round(An(+n.value,50,100)),n.value=_.chargeLimit,i.value=_.chargeLimit+"%",_.battery>=_.chargeLimit&&(_.charging=!1)}),n.addEventListener("change",()=>{it(),ot()})}let e=w.brightness;e&&(e.addEventListener("input",()=>{_.brightness=+e.value,_.autoBrightness=!1,e.style.setProperty("--light",e.value+"%"),Qt(".auto-bright button").setAttribute("aria-pressed","false"),ef()}),e.addEventListener("change",it)),w.scheduleTime?.addEventListener("change",i=>{if(!i.target.value){i.target.value=_.scheduleTime;return}_.scheduleTime=i.target.value,it()});let t=Qt('[data-ctrl="neutral"]');if(t){let i,s=()=>clearTimeout(i);t.addEventListener("pointerdown",r=>{r.button===0&&(s(),i=setTimeout(()=>{t.isConnected&&Mn&&Rs("N")},750))}),["pointerup","pointercancel","pointerleave"].forEach(r=>t.addEventListener(r,s))}}function Is(n="quick"){if(rr(!1),_.petMode){_e("宠物模式开启中，请先关闭宠物模式");return}Bt(!0),nt&&zt(!0),la(!1),en(),bn(),Vn(),Wt(),Ls=Ma.some(t=>t.id===n)?n:"quick",Mn=!0,oa="",w.controlsSearch.value="",w.controlsOverlay.hidden=!1,w.screen.dataset.sheet="controls",zg(),fa(),w.controlsContent.scrollTop=0}function _n(n=!1){!Mn&&w.controlsOverlay.hidden||(Mn=!1,w.controlsOverlay.hidden=!0,w.screen.dataset.sheet==="controls"&&(w.screen.dataset.sheet="none"),w.controlsSearch&&(w.controlsSearch.value=""),oa="",n||w.dockCarBtn.focus({preventScroll:!0}))}function $2(){Mn?_n():Is(Mn?Ls:"quick")}function X2(n,e){["wiper","paint","assist","displayMode","lowBattery","acceleration"].includes(n)?(_[n]=e,n==="displayMode"&&lo(),ot(),it()):n==="lights"?(_.lights=e,ot(),it(),_e(`车灯已切换为：${h2[e]||e}`)):n==="steer"?(_.steer=e,ot(),it(),_e(`转向重量：${u2[e]||e}`)):n==="regen"?(_.regen=e,ot(),it(),_e(`能量回收：${d2[e]||e}`)):n==="stopMode"&&(_.stopMode=e,ot(),it(),_e(`停止模式：${f2[e]||e}`))}var wg={sentry:{label:"哨兵模式",on:"已开启",off:"已关闭"},ambientOn:{label:"环舱氛围灯",on:"已开启",off:"已关闭"},domeLight:{label:"车顶灯",on:"已开启",off:"已关闭"},autoHighBeam:{label:"自动远光灯",on:"已开启",off:"已关闭"},childLock:{label:"儿童锁",on:"已开启",off:"已关闭"},windowLock:{label:"车窗锁",on:"已开启",off:"已关闭"},mirrorsFolded:{label:"后视镜",on:"已折叠",off:"已展开"},acOn:{label:"A/C 制冷",on:"已开启",off:"已关闭"},defrostFront:{label:"前挡除霜",on:"已开启",off:"已关闭"},defrostRear:{label:"后挡除霜",on:"已开启",off:"已关闭"},climateAuto:{label:"空调自动",on:"已开启",off:"已切换为手动"},tempSplit:{label:"温度",on:"已拆分",off:"已合并"}};function Vg(n){if(n==="sentry"){Dg();return}if(n==="climateAuto"){Bg();return}if(n==="tempSplit"){Fg();return}if(["autoBrightness","wheelHeat","gloveOpen","recording","wash","blindSpot","collisionWarn","blendBraking","slipStart","laneGuard","scheduled","time24","precondition","voiceNav","messageRead","walkAwayLock"].includes(n)){_[n]=!_[n],n==="autoBrightness"&&_.autoBrightness&&(_.brightness=100,ef()),ot(),it();return}if(!(n in wg))return;_[n]=!_[n],ot(),it();let e=wg[n];_e(`${e.label}${_[n]?e.on:e.off}`)}function q2(n){switch(n.dataset.ctrl){case"lock":Ng();break;case"part":Jd(n.dataset.value);break;case"pet":_n(!0),N2();break;case"toggle":Vg(n.dataset.value);break;case"go-cat":Hg(n.dataset.value);break;case"set":X2(n.dataset.key,n.dataset.value);break;case"seat":rl(n.dataset.value);break;case"stepCN":{let t={amps:[5,16],lowThreshold:[5,30],volume:[0,10]},i=n.dataset.key;t[i]&&(_[i]=An(_[i]+Number(n.dataset.value),...t[i])),ot(),it();break}case"adjust":_e((n.dataset.value==="steer"?"方向盘":"后视镜")+"调节需要车内滚轮");break;case"neutral":_.gear!=="N"&&_e("长按切换至空挡");break;case"tyres":_n(),rf(2);break;case"fan-step":_.fan=Math.round(An(_.fan+Number(n.dataset.value||0),1,7)),ot(),it(),_e(`风量 ${_.fan} 档`);break;case"temp-step":sl(n.dataset.side||"driver",Number(n.dataset.value));break;case"reset-view":Lg();break;case"find":L2("is-flashing"),_e("车辆已鸣笛并闪烁双闪");break;case"charge-toggle":Gg();break;case"go-charging":_n(!0),Qn("charging");break;default:break}}function Gg(n){if(_.petMode){_e("宠物模式开启中，无法开始充电");return}if(_.gear!=="P"){_e("请先切换到 P 挡再开始充电");return}if(typeof n=="boolean"?n:!_.charging){if(_.battery>=_.chargeLimit){_e(`电量已达到充电上限 ${_.chargeLimit}%`);return}_.chargePortOpen=!0,_.charging=!0,ot(),it(),_e("已开始充电 · 电量将充至设定上限")}else _.charging=!1,ot(),it(),_e("已停止充电");nt==="charging"&&tn(),Mn&&fa()}function Y2(){if(!_.charging)return;if(_.petMode||_.gear!=="P"||_.battery>=_.chargeLimit){_.charging=!1,it(),ot();return}_.battery=Math.min(_.chargeLimit,Math.round((_.battery+.8)*10)/10);let n=!1;_.battery>=_.chargeLimit&&(_.battery=_.chargeLimit,_.charging=!1,n=!0),it(),ot(),n&&_e(`已充至充电上限 ${_.chargeLimit}%`),nt==="charging"&&tn()}var tf=ll+".dock",Qs=!1,Z2=[["defrostFront","前除霜","windshield"],["defrostRear","后除霜","rearDefog"],["seat","左侧座椅","seatHeat"],["wheel","方向盘加热","heatedWheel"],["temp","温度","fanCN"],["wiper","雨刮器","wiperCN"]],Ki=bl.map(([n])=>n);try{let n=JSON.parse(localStorage.getItem(tf));Array.isArray(n)&&n[4]==="apps"&&n.length===7&&new Set(n).size===7&&n.every(e=>e==="apps"||xa.some(t=>t.id===e))&&(Ki=n)}catch{}var Yi,fl=!1;function nf(){let n=Ki.every((t,i)=>t===bl[i][0]);w.dockApps.classList.toggle("default-order",n);let e=fl&&n;w.dockApps.innerHTML=Ki.map((t,i)=>{let s=e&&t==="nav"?"rear":t,r=xa.find(c=>c.id===s),a=r?.name||"应用程序",o=r?.icon||"appsCN";return`<button class="dock-app" type="button" data-slot="${i}" data-app="${s}" title="${a}" aria-label="${a}">${ht(o)}</button>`}).join(""),ml()}function K2(n){if(n==="apps"){Bt();return}if(!Yi){Yi=n,_e("现在点按底栏中要替换的应用"),nr();return}let e=Ki.indexOf(n),t=Ki.indexOf(Yi);if(e<0){Yi=n,nr();return}t>=0&&(Ki[t]=n),Ki[e]=Yi,Yi=null;try{localStorage.setItem(tf,JSON.stringify(Ki))}catch{}nf(),nr(),_e("已更新底栏")}function nr(){w.customApps.setAttribute("aria-pressed",String(Qs)),w.customApps.textContent=Qs?"完成":"自定义",w.trayTools.innerHTML=Z2.map(([n,e,t])=>{let i=n==="seat"?_.seatHeat.driver>0:n==="wheel"?!!_.wheelHeat:n==="wiper"?_.wiper&&_.wiper!=="off":_[n];return`<button type="button" data-tool="${n}" aria-pressed="${!!i}">${ht(t)}<span>${e}</span></button>`}).join(""),w.appGrid.innerHTML=xa.map(({id:n,name:e,icon:t})=>`<button type="button" class="app-item${Yi===n?" picked":""}" data-app="${n}" aria-label="${e}">
       ${ht(t)}<span>${e}</span>
     </button>`).join("")}function j2(n){n==="seat"?rl("driver"):n==="temp"?(Bt(!0),co("driver")):n==="wiper"?(Bt(!0),Is("quick")):n==="wheel"?(_.wheelHeat=!_.wheelHeat,nr(),it()):Vg(n)}function J2(){if(_.petMode){_e("宠物模式开启中，请先关闭宠物模式");return}Mn&&_n(!0),nt&&zt(!0),en(),bn(),Vn(),Wt(),ui=!0,w.trayScrim.hidden=!1,w.traySheet.hidden=!1,w.screen.dataset.sheet="tray",nr()}function Bt(n=!1){!ui&&w.traySheet.hidden||(ui=!1,Qs=!1,Yi=null,w.trayScrim.hidden=!0,w.traySheet.hidden=!0,w.screen.dataset.sheet==="tray"&&(w.screen.dataset.sheet="none"),n||w.dockApps.querySelector("[data-app=apps]")?.focus({preventScroll:!0}))}function zt(n=!1){!nt&&w.appOverlay.hidden||(nt=null,w.appOverlay.hidden=!0,w.screen.dataset.sheet==="app"&&(w.screen.dataset.sheet="none"),setTimeout(()=>{!nt&&w.appBody&&w.appBody.replaceChildren()},270))}var ho=ep();function Wg(n){n==="play"?O2():n==="prev"?B2():n==="next"?Xd(!1):n==="shuffle"?H2():n==="repeat"?V2():n==="like"&&(ho.like(at.index),tn())}function Q2(){let n=Ta(_),e=_.charging?Math.max(1,Math.ceil((_.chargeLimit-_.battery)/.8*.9/60)):null,t=_.charging?"充电中":_.battery>=_.chargeLimit?"已充至上限":"未在充电";return`
    <div class="charge-hero">
      <div class="charge-card${_.charging?" is-charging":""}">
        <div class="ch-top"><span>当前电量</span><span>${ht("chargeBolt")} ${_.chargePortOpen?"充电口已打开":"充电口已关闭"}</span></div>
        <div class="ch-big"><strong>${Math.round(_.battery)}</strong><span>%</span></div>
        <div class="ch-sub"><i class="ch-dot"></i><span>${t} · 预计续航 ${n} km</span></div>
      </div>
      <div class="charge-side">
        <div class="charge-info"><div><b>充电上限 · ${_.chargeLimit}%</b><small>约 ${Ta(_,_.chargeLimit)} km · ${_.charging&&e!==null?`预计 ${e} 分钟充满（演示）`:"可在控制面板中调整"}</small></div>${ht("battery")}</div>
        <div class="charge-info"><div><b>${ht("chargePort")} 充电口</b><small>${_.chargePortOpen?"已打开，可连接充电枪":"已关闭"}</small></div><button type="button" class="ctrl-pill" data-charge-act="port">${_.chargePortOpen?"关闭":"打开"}</button></div>
        <div class="charge-info"><div><b>${ht("clock")} 演示充电</b><small>每 0.9 秒约充电 0.8%，达上限自动停止</small></div></div>
        <div class="charge-actions">
          <button type="button" class="charge-btn primary${_.charging?" is-stop":""}" data-charge-act="toggle">${_.charging?"停止充电":"开始充电"}</button>
          <button type="button" class="charge-btn" data-charge-act="settings">上限设置</button>
        </div>
      </div>
    </div>
    <p class="charge-note">充电为本地界面模拟，不会与真实车辆或充电网络通信。${_.battery>=_.chargeLimit?"当前电量已达到设定的充电上限。":""}</p>`}function ew(){let n=It(_);if(qt){let t=yo(_).find(r=>r.id===qt.contactId),i=Math.floor((Date.now()-qt.startedAt)/1e3),s=qt.connected?"通话中":"正在呼叫…";return`
      <div class="phone-hero">
        <div class="phone-avatar">${ht("user")}</div>
        <h3>${We(t.name)}</h3>
        <p>${qt.connected?"蓝牙免提通话 · 车厢音响":"正在通过车载蓝牙呼叫"} · ${We(s)} <span id="callTimer">${qt.connected?tr(i):""}</span></p>
        <button type="button" class="call-btn hang" data-call-act="hangup" aria-label="挂断电话">${ht("hangup")} 挂断</button>
      </div>
      <p class="charge-note">演示通话：接通后计时会继续；点击挂断结束通话。</p>`}let e=_.bluetooth&&n.device===0;return`
    <div class="phone-overview">
      <img class="driver-photo" src="${Qi(n.avatar)}" alt="">
      <div><strong>${We(n.name)}</strong><small>${We(n.phone)}${n.number?" · "+We(n.number):""}</small></div>
      <button type="button" data-manage="devices">手机设置</button>
    </div>
    <div class="phone-hero phone-history">
      <span class="app-eyebrow">${_.bluetooth?e?"蓝牙已连接 · "+We(n.phone):"仅媒体音频 · "+We(El(n)):"蓝牙已关闭"}</span>
      <div class="phone-actions"><h3>通讯录</h3><button type="button" data-manage="contacts">管理联系人</button></div>
      <p>${e?"点击联系人发起模拟通话":"连接手机蓝牙后即可模拟通话"}</p>
    </div>
    ${e?"":`<button type="button" class="pair-phone" data-pop-act="set-device" data-index="0">连接 ${We(n.phone)}</button>`}
    <div class="phone-list">
      ${n.contacts.length?"":'<p class="charge-note">暂无联系人，点击「管理联系人」添加。</p>'}
      ${n.contacts.map(t=>`<button type="button" class="phone-row" ${e?"":"disabled"} data-call="${t.id}" aria-label="呼叫 ${We(t.name)}">
        <span class="phone-row-av">${We(t.initial)}</span>
        <span class="phone-row-copy"><b>${We(t.name)}</b><small>${t.note?We(t.note)+" · ":""}${We(t.phone)}</small></span>
        ${ht("phone")}
      </button>`).join("")}
    </div>
    <p class="charge-note">电话功能为本地演示，不会真的拨打电话或访问通讯录。</p>`}function tw(){let n=new Date,e=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"][n.getDay()];return`
    <div class="cal-day">
      <div class="cal-date">${n.getDate()}</div>
      <div class="cal-copy"><b>${n.getMonth()+1} 月 · ${e}</b><small>${n.getFullYear()} 年 · 今日 ${xo.length} 项日程</small></div>
    </div>
    <div class="cal-list">
      ${xo.map((t,i)=>`<button type="button" class="cal-event${t.color==="amber"?" is-warm":t.color==="teal"?" is-green":""}" data-event="${i}" aria-label="${We(t.time)} ${We(t.title)}，点击规划路线">
        <span class="cal-time">${We(t.time)}<br><small style="font-size:10px;font-weight:500;color:#9a9ea5">${We(t.end||"")}</small></span>
        <span class="cal-bar" aria-hidden="true"></span>
        <span class="cal-copy"><b>${We(t.title)}</b><small>${We(t[rt.city]||"尚未设置地点")} · ${We(t.note||"")}</small></span>
        <span class="cal-go" aria-hidden="true">${ht("arrowRight")}</span>
      </button>`).join("")}
    </div>
    <p class="charge-note">点击任意日程可载入对应的模拟目的地并生成路线卡片；日历为本地演示数据。</p>`}var yi={energy:0,rated:0,lock:!1,speaker:!1};function nw(n){if(n==="lock")yi.lock=!yi.lock;else if(n.endsWith("Spk"))yi.speaker=n==="rearSpk";else if(yi.lock){_e("后显示屏已锁定");return}else if(n==="power")yt.rearPower=!yt.rearPower;else if(n==="more"||n==="less")yt.rearFan=An(yt.rearFan+(n==="more"?1:-1),1,7),yt.rearPower=!0;else if(n==="climate"||n==="seat"){zt(!0),co("driver"),yt.rear=!0,dl();return}else if(n==="music"){al("qq");return}else if(n==="video"||n==="arcade"){_e("此应用未接入在线服务");return}else if(n==="control"){Is("display");return}else n==="volUp"||n==="volDown"?$d(n==="volUp"?1:-1):n==="mute"?Og():/^(top|down)[01]$/.test(n)&&(yi[n]=!yi[n]);nt==="rear"&&tn()}function tn(){if(w.appOverlay){if(!nt){w.appOverlay.hidden=!0;return}w.appOverlay.hidden=!1,w.screen.dataset.sheet="app",["rear","energy","media"].includes(nt)?w.appOverlay.dataset.view=nt:delete w.appOverlay.dataset.view,nt==="energy"||nt==="rear"?(w.appEyebrow.textContent="",w.appTitle.textContent=nt==="energy"?"能量":"后屏幕",w.appBody.innerHTML=nt==="energy"?Yf(yi,rt.located?"nearby":rt.city,_):Zf(yi,yt,Kd(),ca.temp,_)):nt==="media"?(w.appEyebrow.textContent="",w.appTitle.textContent=Ds==="qq"?"QQ 音乐":"网易云音乐",ho.draw(w.appBody,at,_,Ds)):nt==="charging"?(w.appEyebrow.textContent="",w.appTitle.textContent="充电",w.appBody.innerHTML=Q2()):nt==="phone"?(w.appEyebrow.textContent="",w.appTitle.textContent="电话",w.appBody.innerHTML=ew()):nt==="calendar"?(w.appEyebrow.textContent="",w.appTitle.textContent="日历",w.appBody.innerHTML=tw()):zt(!0)}}function Qn(n){if(rr(!1),!!["media","charging","phone","calendar","rear","energy"].includes(n)){if(_.petMode){_e("宠物模式开启中，请先关闭宠物模式");return}Ht&&la(!0),Mn&&_n(!0),ui&&Bt(!0),en(),bn(),Vn(),Wt(),n==="media"&&ho.reset(),nt=n,w.appOverlay.style.removeProperty("--sheet-exit"),w.appBody.scrollTop=0,w.appOverlay.hidden=!1,w.screen.dataset.sheet="app",tn()}}function al(n){if(_.petMode&&n!=="pet"){_e("宠物模式开启中，请先关闭宠物模式");return}switch(n!=="apps"&&rr(!1),n){case"nav":Ht&&la(!0),Bt(!0),zt(!0),_n(!0),Wt(),en(),Ot?ha(""):rt?.reset();break;case"bluetooth":zt(!0),_n(!0),Bt(!0),Vd("btPop");break;case"qq":case"cloud":if(nt==="media"&&Ds===n){zt();break}Ds=n,Qn("media"),ml();break;case"media":Qn("media"),_e("媒体 · 本地演示歌单");break;case"spotify":Qn("media"),_e("Spotify · 已切换至媒体播放器");break;case"music":Qn("media");break;case"radio":Qn("media"),_e("电台与音频 · 媒体播放器");break;case"camera":Bt(!0),Ht?la(!1):yg(_.gear==="R"?"rear":"front",{source:"manual"});break;case"pet":Bt(!0),_.petMode||Qd();break;case"settings":Bt(!0),Is("quick");break;case"charging":Qn("charging");break;case"apps":ui?Bt():J2();break;case"phone":nt==="phone"?zt():Qn("phone");break;case"calendar":Qn("calendar");break;case"energy":nt===n?zt():Qn(n);break;case"recorder":Bt(!0),yg("front",{source:"manual"});break;case"child":Bt(!0),Is("locks");break;case"rear":nt===n?zt():Qn(n);break;case"guide":Bt(!0),_e("拖动车身旋转，双击复位。点击分隔条切换视图，地球图标切换地图。",4800);break;default:_e((xa.find(e=>e.id===n)?.name||"此应用")+"仅展示图标，未接入服务")}}function Yd(n){return n.kind===5?"chargeBolt":n.kind===10?"railCN":n.kind===4?"parking":n.kind===3?"briefcase":"mapPin"}function Ns(){let n=!!(w.navSearchInput&&w.navSearchInput.value.trim());w.navSearchClear&&(w.navSearchClear.hidden=!n),w.navSearchForm&&w.navSearchForm.classList.toggle("has-value",n||!!w.navSearchInput?.value)}function Wt(){w.searchResults&&(w.searchResults.hidden=!0,delete w.searchResults.dataset.view),ei=-1}var ei=-1,aa=[],rt;function ir(n="",e=!1){if(!rt||_.petMode){Wt();return}en(),bn(),Vn(),sr(),e?w.searchResults.dataset.view="charging":delete w.searchResults.dataset.view,aa=e?rt.chargers():rt.search(n);let i='<div class="sr-heading">'+(e?rt.city==="nearby"?"附近充电地点":"附近超级充电站":n.trim()?"搜索结果":rt.located?"附近地点":"常用地点")+" · "+rt.region+"</div>";aa.forEach((s,r)=>{let a=s.dist/1e3,o=e?s.name.replace(/超级充电站$/,""):s.name;i+=`<button type="button" class="sr-item" role="option" data-dest="${r}">
      <span class="sr-ic">${ht(Yd(s))}</span>
      <span class="sr-copy"><b>${We(o)}</b><small>${We(s.address)}</small></span>
      <span class="sr-meta">${a>=1?a.toFixed(1)+" km":Math.round(s.dist)+" m"}</span></button>`}),aa.length||(i+='<div class="sr-empty">当前地图范围内没有匹配地点。</div>'),e&&(i+='<p class="pop-note">站点按所在建筑或地段标注。空位与运营状态未实时更新。</p>'),w.searchResults.innerHTML=i,w.searchResults.hidden=!1,ei=-1,Ns()}function ol(n){if(!(!n||!rt)){if(Wt(),!n.xy){let e=rt.search(n.shortName||n.name)[0];if(!e){_e("当前离线区域未收录这一地点");return}n=e}$g(n)}}function pl(){let n=w.routeCard;if(!n)return;if(!Ot){n.hidden=!0,n.innerHTML="";return}let e=Ot.dest;if(!e.available||e.nearby){n.innerHTML=`<div class="rc-head"><span class="rc-pin">${ht(Yd(e))}</span>
      <div class="rc-title"><h3>${We(e.name)}</h3><p>${e.nearby?"车辆已在附近":"地图范围内没有连通路线"}</p></div>
      <button type="button" class="rc-close" data-route="cancel" aria-label="清除目的地">${ht("close")}</button></div>`,n.hidden=!1;return}let t=An(Math.round(_.battery)-(e.battery??5),0,100),i=new Date(Date.now()+(e.eta||10)*6e4),s=`${_i(i.getHours())}:${_i(i.getMinutes())}`;n.innerHTML=`
    <div class="rc-head">
      <span class="rc-pin">${ht(Yd(e))}</span>
      <div class="rc-title"><h3>${We(e.name)}</h3><p>${We(e.address)}</p></div>
      <button type="button" class="rc-close" data-route="cancel" aria-label="清除路线">${ht("close")}</button>
    </div>
    <div class="rc-stats">
      <div class="rc-stat"><b>${e.eta}<small>分钟</small></b><span>预计用时</span></div>
      <div class="rc-stat"><b>${e.km}<small>km</small></b><span>模拟里程</span></div>
      <div class="rc-stat"><b>${s}</b><span>预计到达</span></div>
    </div>
    <div class="rc-battery" title="到达时预计剩余电量"><i style="width:${t}%"></i></div>
    <div class="rc-steps">
      ${(e.steps||[]).map(r=>`<div class="rc-step"><span class="rc-step-ic">${ht(r.icon||"arrowRight")}</span><span class="rc-step-copy"><b>${We(r.instruction)}</b><small>${We(r.dist||"")}${r.road?` · ${We(r.road)}`:""}</small></span></div>`).join("")}
    </div>
    <div class="rc-foot">
      <button type="button" class="rc-btn primary${Ot.started?" is-driving":""}" data-route="go">${ht(Ot.started?"flag":"nav")} ${Ot.started?"结束导航":"开始导航"}</button>
      <button type="button" class="rc-btn ghost" data-route="cancel">取消</button>
    </div>
    <p class="rc-tip">按区域路网估算，到达时剩余 ${t}% 电量。仅供界面演示，请勿用于实际驾驶。</p>`,n.hidden=!1}function sf(){Ot||rt?.clear(),w.originArrow.classList.toggle("is-navigating",!!Ot?.started)}function $g(n){if(!n||!rt)return;if((!n.xy||n.city!==rt.city)&&(n=rt.search(n.shortName||n.name)[0],!n)){_e("当前离线区域内未找到对应地点");return}if(rr(!1),_.petMode){_e("宠物模式开启中，请先关闭宠物模式");return}_n(!0),Bt(!0),zt(!0),en(),bn(),Vn(),Wt(),w.navSearchInput?.blur();let e=rt.plan(n),{points:t,...i}=e||{};n={...n,...i,available:!!e},Ot={dest:n,started:!1},w.navSearchInput&&(w.navSearchInput.value=n.name),Ns(),sf(),pl(),w.originArrow&&(w.originArrow.classList.remove("is-pulse"),w.originArrow.offsetWidth,w.originArrow.classList.add("is-pulse")),e||_e("已标记目的地，未找到区域内的连通道路")}function ha(n="已清除路线"){Ot&&(Ot=null,w.navSearchInput&&(w.navSearchInput.value=""),Ns(),sf(),pl(),Wt(),n&&_e(n))}function iw(n){let e=n.dataset.route;Ot&&(e==="go"?(Ot.started=!Ot.started,sf(),pl(),Ot.started?(w.originArrow?.classList.add("is-navigating"),_e(`已开始导航 · 前往 ${Ot.dest.shortName||Ot.dest.name}（演示）`,2800)):(w.originArrow?.classList.remove("is-navigating"),_e("导航已结束 · 可重新开始或清除路线"))):e==="cancel"&&(w.originArrow?.classList.remove("is-navigating"),ha("已清除路线")))}function ua(){let n=(e,t)=>e.setAttribute("aria-pressed",String(t));pn("[data-area]").forEach(e=>n(e,!rt.located&&e.dataset.area===rt.city)),n(w.locateButton,rt.located),er||(w.locateText.textContent=rt.located?"重新定位":"定位到我附近"),pn("[data-style]").forEach(e=>n(e,e.dataset.style===rt.theme)),n(Qt(".detail-toggle"),rt.details)}var er=0,sw=0;function sr(){Xg(),w.mapOptions.hidden=!0}function Xg(){er&&(rt.cancelLocation(),er=0,w.locateButton.removeAttribute("aria-busy"),ua())}async function rw(){if(er){Xg();return}let n=er=++sw;w.locateButton.setAttribute("aria-busy","true"),w.locateText.textContent="正在定位 · 取消";let e=await rt.useLocation(()=>{w.locateText.textContent="正在加载附近地图 · 取消"});n===er&&(er=0,w.locateButton.removeAttribute("aria-busy"),ua(),e&&(ha(""),sr(),w.navSearchInput.value="",Ns(),Wt(),_e(e,3e3)))}function aw(n){if(rt)if(n==="globe"){if(en(),Wt(),!w.mapOptions.hidden){sr();return}w.mapOptions.hidden=!1,ua()}else if(n==="nearby")rw();else if(n==="details")rt.setDetails(!rt.details),ua();else if(n==="layers"){let e=rt.toggleTraffic();Qt("[data-map=layers]").setAttribute("aria-pressed",String(e)),_e(e?"模拟路况已开启，颜色仅作演示":"已关闭模拟路况",1550)}else n==="pin"?rt.reset():n==="bolt"&&(!w.searchResults.hidden&&w.searchResults.dataset.view==="charging"?Wt():ir("",!0))}function ow(){rt?.compass()}function cw(n){let e=n.target;if(!(e instanceof Element))return;let t=e.closest("[data-energy],[data-rated],[data-rear]");if(t){t.dataset.rear?nw(t.dataset.rear):(t.dataset.energy!=null&&(yi.energy=Number(t.dataset.energy)),t.dataset.rated!=null&&(yi.rated=Number(t.dataset.rated)),tn());return}let i=e.closest("[data-browse]");if(i){let h=i.dataset.browse;h==="switch"?al(Ds==="qq"?"cloud":"qq"):(ho.navigate(h),ho.draw(w.appBody,at,_,Ds,!0));return}let s=e.closest("[data-mact]");if(s){Wg(s.dataset.mact);return}let r=e.closest("[data-track]");if(r){F2(r.dataset.track,{autoplay:!0,fromQueue:!0}),_e(`正在播放：${bi().title}`);return}let a=e.closest("[data-charge-act]");if(a){let h=a.dataset.chargeAct;h==="toggle"?Gg():h==="port"?Jd("chargePortOpen"):h==="settings"&&(zt(!0),Is("charging"));return}let o=e.closest("[data-call]");if(o){lw(o.dataset.call);return}let c=e.closest("[data-call-act]");if(c&&c.dataset.callAct==="hangup"){hw();return}let l=e.closest("[data-event]");if(l){let h=xo[Number(l.dataset.event)];if(h){if(!h[rt.city]){_e("附近地图未设置日程地点");return}let u=rt.search(h[rt.city])[0];zt(!0),u&&($g(u),_e(`已从日程载入目的地：${u.name}`,2800))}}}function lw(n){let e=yo(_).find(i=>i.id===n);if(!e||!_.bluetooth||It(_).device!==0)return;let t=qt={owner:It(_),contactId:n,startedAt:Date.now(),connected:!1};nt==="phone"&&tn(),_e(`正在呼叫 ${e.name}…`),setTimeout(()=>{qt===t&&!qt.connected&&(qt.connected=!0,nt==="phone"&&tn(),_e(`已接通：${e.name}`))},2200)}function hw(){if(!qt)return;let n=yo(_).find(e=>e.id===qt.contactId);qt=null,nt==="phone"&&tn(),_e(`已挂断${n?` · ${n.name}`:""}`)}function uw(){if(!qt||!qt.connected)return;let n=document.getElementById("callTimer");n&&(n.textContent=tr((Date.now()-qt.startedAt)/1e3))}function dw(){_.petMode&&(p2++,kg())}var As=0;function fw(){let e=_.gear==="D"?24:0;As!==e&&(Math.abs(As-e)<.1?As=e:As+=(e-As)*.12,w.driveSpeed&&(w.driveSpeed.textContent=String(Math.round(As))))}function pw(){w.driveHud.hidden=_.gear==="P",_.gear!=="D"&&(As=0),w.driveSpeed&&(w.driveSpeed.textContent=String(Math.round(As)))}function mw(){[["frunkOpen","打开","关闭"],["trunkOpen","打开","关闭"]].forEach(([t,i,s])=>{let r=document.querySelector(`[data-part-state="${t}"]`);r&&(r.textContent=_[t]?s:i);let a=document.querySelector(`.car-label[data-part="${t}"]`);a&&(a.classList.toggle("is-open",!!_[t]),a.setAttribute("aria-pressed",String(!!_[t])),a.setAttribute("aria-label",`${t==="frunkOpen"?"前备箱":"后备箱"}：${_[t]?"已打开，点击关闭":"已关闭，点击打开"}`))});let n=document.querySelector(".label-charge");n&&(n.classList.toggle("is-open",!!_.chargePortOpen),n.setAttribute("aria-pressed",String(!!_.chargePortOpen)),n.setAttribute("aria-label",`充电口：${_.chargePortOpen?"已打开，点击关闭":"已关闭，点击打开"}`),n.title=_.chargePortOpen?"充电口已打开 · 点击关闭":"充电口 · 点击打开");let e=document.querySelector(".label-door");e&&(e.classList.toggle("is-open",!!_.doorsOpen),e.setAttribute("aria-pressed",String(!!_.doorsOpen)),e.title=_.doorsOpen?"车门已打开 · 点击关闭":"车门 · 点击打开"),pn("#hotspots .part-pin").forEach(t=>{let i=!!_[t.dataset.part];t.classList.toggle("is-active",i),t.setAttribute("aria-pressed",String(i))})}function ot(){let n=w.screen;if(!n)return;n.dataset.gear=_.gear,n.dataset.locked=String(_.locked),n.dataset.pet=String(_.petMode),n.dataset.tempSplit=String(_.tempSplit),n.dataset.climateAuto=String(_.climateAuto),n.dataset.camera=Ht?"open":"closed",n.classList.toggle("is-charging",!!_.charging),n.classList.toggle("is-pet",!!_.petMode);let e=ht(_.locked?"lockSolid":"unlockSolid");w.topLockBtn&&(w.topLockBtn.innerHTML=e,w.topLockBtn.setAttribute("aria-label",_.locked?"车辆已锁定，点击解锁":"车辆已解锁，点击锁定"),w.topLockBtn.setAttribute("aria-pressed",String(_.locked)),w.topLockBtn.title=_.locked?"车辆已锁定 · 点击解锁":"车辆已解锁 · 点击锁定",w.topLockBtn.classList.toggle("is-unlocked",!_.locked)),w.carLockBtn&&(w.carLockBtn.innerHTML=e,w.carLockBtn.setAttribute("aria-label",_.locked?"车辆已锁定，点击解锁":"车辆已解锁，点击锁定"),w.carLockBtn.setAttribute("aria-pressed",String(_.locked)),w.carLockBtn.title=_.locked?"车辆已锁定 · 点击解锁":"车辆已解锁 · 点击锁定",w.carLockBtn.classList.toggle("is-unlocked",!_.locked)),w.gearRail&&(w.gearRail.dataset.gear=_.gear),w.topGearBtn&&(pn("#topGearBtn span").forEach(t=>t.classList.toggle("selected",t.textContent===_.gear)),w.topGearBtn.dataset.gear=_.gear,w.topGearBtn.setAttribute("aria-label",`当前 ${_.gear} 挡 ${Hd[_.gear]}，点击展开驾驶模式条`)),w.topGearLetter&&(w.topGearLetter.textContent=_.gear),w.topGearLabel&&(w.topGearLabel.textContent=Hd[_.gear]),pn("#gearMenu [data-gear]").forEach(t=>t.setAttribute("aria-checked",String(t.dataset.gear===_.gear))),pn("#gearMenu [data-gear]").forEach(t=>t.classList.toggle("is-active",t.dataset.gear===_.gear)),w.batteryPct.textContent=_.showPercent?Math.round(_.battery)+"%":Ta(_)+" km",w.totalKm.textContent=_.odometer,w.tripKm.textContent=_.tripA.toFixed(1),w.tripKWh.textContent=(_.tripA*.1705).toFixed(1),w.sinceKm.textContent=_.sinceCharge.toFixed(1),w.sinceKWh.textContent=(_.sinceCharge*.1807).toFixed(1),da?.refresh(),w.batteryFill&&(w.batteryFill.style.width=`${An(_.battery,0,100)}%`),w.petBattery&&(w.petBattery.textContent=`${Math.round(_.battery)}%`),w.driverTemp&&(w.driverTemp.innerHTML=Es(_.driverTemp).replace(/(\.\d)$/,"<small>$1</small>")),w.passengerTemp&&(w.passengerTemp.innerHTML=Es(_.passengerTemp).replace(/(\.\d)$/,"<small>$1</small>")),w.driverModeLabel&&(w.driverModeLabel.textContent=_.climateAuto?"自动":"手动"),w.passengerModeLabel&&(w.passengerModeLabel.textContent=_.climateAuto?"自动":"手动"),pn(".temp-group").forEach(t=>{t.classList.toggle("is-split",!!_.tempSplit),t.classList.toggle("is-auto",!!_.climateAuto)}),w.driverTempBtn?.setAttribute("aria-label",`主驾温度 ${Es(_.driverTemp)}°C，点击打开空调`),w.passengerTempBtn?.setAttribute("aria-label",`副驾温度 ${Es(_.passengerTemp)}°C，点击打开温度控制`),w.driverTempBtn?.classList.toggle("is-controlling",!w.tempPopover.hidden&&(_.tempSplit?hi==="driver":!0)),w.passengerTempBtn?.classList.toggle("is-controlling",!w.tempPopover.hidden&&_.tempSplit&&hi==="passenger"),w.tempPopover?.classList.toggle("is-passenger",!w.tempPopover.hidden&&_.tempSplit&&hi==="passenger"),bg(w.driverSeatBtn,_.seatHeat.driver),bg(w.passengerSeatBtn,_.seatHeat.passenger),w.passSeatMode&&(w.passSeatMode.textContent=_.passSeatMode==="auto"?"自动":"手动",w.passSeatMode.setAttribute("aria-label",`副驾座椅加热模式：${_.passSeatMode==="auto"?"自动":"手动"}，点击切换`)),w.passengerSeatBtn?.closest(".passenger-seat-wrap")?.classList.toggle("is-manual",_.passSeatMode==="manual"),w.sentryBtn&&(w.sentryBtn.innerHTML=ht("sentry"),w.sentryBtn.classList.toggle("is-on",_.sentry),w.sentryBtn.setAttribute("aria-pressed",String(_.sentry)),w.sentryBtn.setAttribute("aria-label",_.sentry?"哨兵模式已开启，点击关闭":"哨兵模式已关闭，点击开启"),w.sentryBtn.title=_.sentry?"哨兵模式已开启":"哨兵模式已关闭"),w.wifiBtn&&(w.wifiBtn.innerHTML=ht(_.wifi?"wifi":"wifiOff"),w.wifiBtn.classList.toggle("is-off",!_.wifi),w.wifiBtn.setAttribute("aria-label",_.wifi?"Wi-Fi 已连接，点击查看网络":"Wi-Fi 已关闭，点击查看网络"),w.wifiBtn.title=_.wifi?"Wi-Fi 已连接":"Wi-Fi 已关闭"),w.muteBtn&&(w.muteBtn.innerHTML=ht(_.muted||_.volume<=0?"mute":"volume"),w.muteBtn.setAttribute("aria-label",_.muted||_.volume<=0?"已静音，点击取消静音":`音量 ${_.volume}，点击静音`),w.muteBtn.title=_.muted||_.volume<=0?"已静音 · 点击恢复":"静音 / 取消静音"),uo(),w.weatherText&&(w.weatherText.textContent=`${ca.temp}°`),w.clockText&&(w.clockText.textContent=Kd()),w.clockBtn.classList.toggle("long",!_.time24),Qt(".defog-icons i:first-child").classList.toggle("on",!!_.defrostFront),Qt(".defog-icons i:last-child").classList.toggle("on",!!_.defrostRear),mw(),w.carHotspots&&(w.carHotspots.hidden=_.gear!=="P"),w.hotspots&&(w.hotspots.hidden=_.gear!=="P"),pw(),w.tempPopover&&!w.tempPopover.hidden&&dl(),Mi&&w[Mi]&&jd(Mi),w.petOverlay&&(w.petOverlay.hidden=!_.petMode),w.petTemp&&(w.petTemp.textContent=Es(_.petTemp)),w.petLockState&&(w.petLockState.textContent=_.locked?"车辆已锁定":"车辆已解锁"),_.petMode&&kg(),Mn&&fa(),ui&&nr(),U2(),nt==="charging"&&w.appOverlay.hidden,Rg()}var rf,Ds="qq",Sg;function cl(){let{yaw:n,pitch:e,zoom:t}=_.view,i=!w.stage.classList.contains("is-fallback")&&(Math.abs(n-fi.yaw)>.005||Math.abs(e-fi.pitch)>.005||Math.abs(t-1)>.005),s=i&&_.gear==="P"||_.gear!=="P"&&_.paint!=="silver"||_.lights!=="auto"&&_.lights!=="on"||_.frunkOpen||_.trunkOpen||_.doorsOpen||_.chargePortOpen;if(s&&!il&&Cg(),w.stage.classList.toggle("is-orbit",i&&Zd),w.stage.classList.toggle("requires-live",s),w.stage.dataset.skin!==_.skin||w.stage.dataset.paint!==_.paint){w.stage.dataset.skin=_.skin,w.stage.dataset.paint=_.paint,gl?.prepare(_);let r=(a,o)=>{a.getAttribute("src")!==o&&(a.src=o,a.decode().then(()=>{a.getAttribute("src")===o&&a.offsetWidth&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&a.animate([{filter:"brightness(1.1)"},{filter:getComputedStyle(a).filter}],{duration:260})}).catch(()=>{}))};r(Qt(".parked-render:not(.wide-render)"),Ji(_)),r(Qt(".wide-render"),Ji(_,!0))}clearTimeout(Sg),s&&!w.stage.classList.contains("is-fallback")?w.stage.classList.contains("is-live")||w.stage.classList.add("is-live"):_.gear!=="P"?w.stage.classList.remove("is-live","is-rendered"):w.stage.classList.contains("is-live")&&(Sg=setTimeout(()=>w.stage.classList.remove("is-live","is-rendered"),880))}function uo(){let n=It(_),e=Qi(n.avatar),t=n.saved&&_.gear==="P"&&!fl&&!Mn&&!nt&&!Ht;w.profileName.textContent=t?"已保存":n.name,w.profileBtn.classList.toggle("saved-profile",t),w.profileBtn.setAttribute("aria-label","驾驶员个人资料 · "+n.name),w.profileBtn.title=n.name,w.profileBtn.classList.toggle("keep-profile",!n.saved);for(let i of pn("[data-quicknav=home],[data-quicknav=work]"))i.title=n.places[rt?.city]?.[i.dataset.quicknav]||"搜索地点";w.profileImage.hidden=t,w.settingsProfile.textContent=n.name;for(let i of[w.profileImage,w.settingsImage,Qt(".music-avatar")])i&&i.getAttribute("src")!==e&&(i.src=e);w.btButton.title=_.bluetooth?"蓝牙 · "+El(n):"蓝牙已关闭",w.btButton.setAttribute("aria-pressed",String(_.bluetooth)),w.networkButton.title=(_.wifi?_.networks[_.network]+" · ":"")+_.cellular+" · "+_.signal+" 格",w.networkButton.querySelector("small").textContent=_.cellular,pn(".cell-signal i").forEach((i,s)=>i.classList.toggle("no-signal",s>=_.signal))}function ia(){let n=It(_);qt&&(qt.owner!==n||!_.bluetooth||n.device!==0||!n.contacts.some(t=>t.id===qt.contactId))&&(qt=null),uo(),Mn&&Ls==="software"&&fa(),nt==="phone"&&tn(),Mi&&jd(Mi),da?.refreshPersonal();let e=it();return!e&&w.parametersPanel.hidden&&_e("浏览器未能保存偏好，本次修改只在当前页面有效"),e}function ml(){let e=ui?"apps":Ht?"camera":nt==="media"?Ds:nt||(fl?null:"nav");pn("#dockApps button").forEach(t=>{let i=t.dataset.app===e&&!Mn;t.classList.toggle("is-active",i),t.dataset.app==="apps"&&t.setAttribute("aria-label",ui?"关闭应用菜单":"应用程序"),t.setAttribute("aria-pressed",String(i))})}var gl;function rr(n,e=!1){gl?.go(n,e)}function gw(n){sr(),w.screen.classList.toggle("wide-car",n);let e=n?"恢复分屏":"展开车辆视图";w.splitHandle.title=e,w.splitHandle.setAttribute("aria-label",e),w.splitHandle.setAttribute("aria-expanded",String(n));let t=n&&!w.screen.classList.contains("portrait");w.mapBg.tabIndex=t?-1:0,w.chargerTag.tabIndex=t?-1:0,n&&(zt(!0),_n(!0),Bt(!0),en(),Wt())}function vw(n){fl=n,uo(),w.dockApps.classList.contains("default-order")?nf():ml()}function xw(){nf(),rf=zf(w),new MutationObserver(()=>{ml(),uo()}).observe(w.screen,{attributes:!0,attributeFilter:["data-sheet","data-camera"]}),gl=Hf({dom:w,onTarget:gw,onHalfway:vw,getVehicle:()=>Zi}),pn("[data-quicknav]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.quicknav;if(rr(!1),!t){w.navSearchInput.focus();return}if(rt.city==="nearby"){w.navSearchInput.focus(),_e("附近地图未设置家庭和公司地址");return}let i=It(_).places[rt.city]?.[t],s=i&&rt.search(i).find(r=>r.name===i);s?ol(s):(w.navSearchInput.focus(),_e("当前地图未收录此地点，可在驾驶员资料中更改"))})),rt=Ff({onPick:ol,onCity:e=>{da?.refreshPersonal(),uo(),ca.city=e==="nearby"?"附近":e==="sh"?"上海静安":"合肥包河",rt&&ua(),w.searchResults.hidden||ir(w.navSearchInput.value,w.searchResults.dataset.view==="charging")},onError:_e})}function yw(n){let e=n.target;if(!(e instanceof Element)||performance.now()<oo&&e.closest("#gearWrap"))return;let t=e.closest("[data-manage]");if(t){en(),da.edit(t.dataset.manage);return}let i=e.closest("[data-air]");if(i){k2(i.dataset.air);return}let s=e.closest("[data-pop-act]");if(s){T2(s);return}let r=e.closest("[data-pop]");if(r){n.preventDefault(),Vd(r.dataset.pop);return}let a=e.closest("[data-rail]");if(a){Ig(a.dataset.rail);return}if(e.closest("#topGearBtn")){Pg();return}let o=e.closest("button[data-gear]");if(o){Rs(o.dataset.gear);return}let c=e.closest("[data-part]");if(c){Jd(c.dataset.part);return}if(e.closest("#customApps")){Qs=!Qs,Yi=null,nr(),Qs&&_e("选择一个应用，再点按底栏里要替换的位置");return}let l=e.closest("[data-tool]");if(l){j2(l.dataset.tool);return}let h=e.closest("[data-app]");if(h&&Qs){K2(Ki[h.dataset.slot]??h.dataset.app);return}if(h){al(h.dataset.app);return}let u=e.closest(".app-item");if(u){al(u.dataset.app);return}let d=e.closest("[data-ctrl]");if(d){q2(d);return}let f=e.closest("[data-cat]");if(f){Hg(f.dataset.cat);return}let g=e.closest("[data-temp-side][data-temp-delta]");if(g){sl(g.dataset.tempSide,Number(g.dataset.tempDelta));return}let v=e.closest("[data-map]");if(v){aw(v.dataset.map);return}if(e.closest("#camTitle")){Wd(Qt(".camera-controls").hidden);return}if(e.closest("[data-switch-view]")){_g(ln==="rear"?"front":"rear");return}if(e.closest(".camera-main")&&!e.closest(".camera-controls")){Wd(Qt(".camera-controls").hidden);return}let m=e.closest("#camTabs [data-cam]");if(m){_g(m.dataset.cam);return}let p=e.closest("[data-charge-site]");if(p){_e(`超级充电站 · ${p.dataset.chargeSite} · 已选为模拟目的地`,2600);return}let M=e.closest("[data-route]");if(M){iw(M);return}let y=e.closest(".sr-item");if(y){ol(aa[Number(y.dataset.dest)]);return}let x=e.closest("[data-area]");if(x){sr(),ha(""),w.navSearchInput.value="",Ns(),rt.changeCity(x.dataset.area);return}let P=e.closest("[data-style]");if(P){_.displayMode=P.dataset.style==="night"?"夜间":"日间",lo(),it(),ua();return}let A=e.closest("[data-card]");if(A){rf(+A.dataset.card);return}if(e.closest("#sosBtn")){_e("紧急呼叫演示 · 不会拨打电话");return}if(e.closest("#dockCarBtn")){$2();return}if(e.closest("#batteryBtn")){if(_.petMode){_e("宠物模式中请在控制面板关闭后查看充电");return}Is("charging");return}let E=e.closest("#miniTransport [data-mact]");if(E){Wg(E.dataset.mact);return}if(e.closest("#mediaSourceBtn")){if(_.petMode)return;nt==="media"?zt():Qn("media");return}if(e.closest("#driverTempBtn")){co("driver");return}if(e.closest("#passengerTempBtn")){co("passenger");return}if(e.closest("#tempPopClose")){bn();return}if(e.closest("#tempPopMinus")){sl(_.tempSplit?hi:"driver",-.5);return}if(e.closest("#tempPopPlus")){sl(_.tempSplit?hi:"driver",.5);return}if(e.closest("#splitTempBtn")){Fg();return}if(e.closest("#climateAutoBtn")){Bg();return}if(e.closest("#topLockBtn")||e.closest("#carLockBtn")){Ng();return}if(e.closest("#sentryBtn")){Dg();return}if(e.closest("#airbagBtn")){Vd("airbagPop");return}if(e.closest("#driverSeatBtn")){rl("driver");return}if(e.closest("#passengerSeatBtn")){rl("passenger");return}if(e.closest("#passSeatMode")){D2();return}if(e.closest("#volDown")){$d(-1);return}if(e.closest("#volUp")){$d(1);return}if(e.closest("#muteBtn")){Og();return}if(e.closest("#controlsClose")){_n();return}if(e.closest("#appClose")){zt();return}if(e.closest("#trayClose")||e.closest("#trayScrim")){Bt();return}if(e.closest("#cameraClose")){la(!1);return}if(e.closest("#camSidesToggle")){I2();return}if(e.closest("#petClose")){Ug();return}if(e.closest("#petMinus")){Mg(-.5);return}if(e.closest("#petPlus")){Mg(.5);return}if(e.closest("#compassBtn")){ow();return}if(e.closest("#navSearchClear")){Ot&&ha(""),w.navSearchInput.value="",Ns(),w.navSearchInput.focus({preventScroll:!0}),ir("");return}e.closest("#controlsSearch")||e.closest(".controls-search")}function _w(n){let e=n.target;if(e instanceof Element){if(e.id==="navSearchInput"){Ns(),ir(e.value);return}if(e.id==="controlsSearch"){qd(e.value);return}if(e.id==="mediaProgress"){let t=An(Number(e.value)||0,0,bi().duration);at.progress=t,fo();let i=document.getElementById("mediaCur");i&&(i.textContent=tr(t));return}}}function Mw(n){if(w.personalDialog.open)return;let e=n.target;if(n.key!=="Escape"&&e.closest?.("#parametersPanel,#simTools,#exitFull"))return;let t=e instanceof Element&&(e.matches("input, textarea, select")||e.isContentEditable);if(n.key==="Escape"){if(!w.mapOptions.hidden){sr();return}if(Mi){en();return}if(!w.tempPopover.hidden){bn();return}if(!w.gearMenu.hidden){Vn();return}if(w.searchResults&&!w.searchResults.hidden){Wt(),w.navSearchInput?.blur();return}if(Ht){la(!1);return}if(ui){Bt();return}if(nt){zt();return}if(Mn){_n();return}if(w.screen.classList.contains("wide-car")){rr(!1);return}if(Ot){ha("");return}return}if(t){if(e.id==="navSearchInput"&&(n.key==="ArrowDown"||n.key==="ArrowUp")){let i=pn("#searchResults .sr-item");if(!i.length)return;n.preventDefault(),ei=(ei+(n.key==="ArrowDown"?1:-1)+i.length)%i.length,i.forEach((s,r)=>s.classList.toggle("is-active",r===ei)),i[ei].scrollIntoView({block:"nearest"})}return}if(n.key==="r"||n.key==="R"){if(Mn||nt||ui||Ht||_.petMode)return;Lg()}}function bw(){ul=jf(w.airPanel,yt),document.addEventListener("click",yw),document.addEventListener("input",_w),document.addEventListener("pointerdown",t=>{let i=t.target;i instanceof Element&&(i.closest("#parametersPanel,#personalDialog,#simTools,#exitFull,#fullEdge")||(Mi&&!i.closest(".popover")&&!i.closest("[data-pop]")&&en(),!w.tempPopover.hidden&&!i.closest("#tempPopover,.temp-group")&&bn(),!w.gearMenu.hidden&&!i.closest("#gearWrap,#topGearBtn")&&Vn(),i.closest("#mapOptions,[data-map=globe]")||sr(),w.searchResults&&!w.searchResults.hidden&&!i.closest("#searchWrap")&&!i.closest("#routeCard")&&!i.closest('[data-app="nav"],[data-map=bolt]')&&Wt()))}),w.navSearchForm.addEventListener("submit",t=>{t.preventDefault();let i=(w.navSearchInput.value||"").trim();if(!i){w.navSearchInput.focus(),ir("");return}let s=pn("#searchResults .sr-item");if(ei>=0&&s[ei]){s[ei].click();return}(w.searchResults.hidden||!s.length)&&ir(i),aa[0]&&ol(aa[0])}),w.navSearchInput.addEventListener("focus",()=>{_.petMode||(Ns(),ir(w.navSearchInput.value))}),w.navSearchInput.addEventListener("keydown",t=>{if(t.key==="Enter"){if(ei>=0){t.preventDefault();let i=pn("#searchResults .sr-item");i[ei]&&i[ei].click()}}else t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),Wt(),w.navSearchInput.blur())}),w.controlsSearch.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),w.controlsSearch.value="",qd(""),w.controlsSearch.blur())}),w.controlsSearch.addEventListener("search",()=>qd(w.controlsSearch.value)),w.appBody.addEventListener("click",cw);let n=null;w.appOverlay.addEventListener("pointerdown",t=>{if(!(!(t.target instanceof Element)||!t.target.closest(".app-head")||t.target.closest("#appClose"))&&!(t.pointerType==="mouse"&&t.button!==0)){n={id:t.pointerId,startY:t.clientY,dy:0,scale:w.screen.getBoundingClientRect().width/w.screen.offsetWidth},w.appOverlay.classList.add("is-dragging");try{w.appOverlay.setPointerCapture(t.pointerId)}catch{}}}),w.appOverlay.addEventListener("pointermove",t=>{if(!n||n.id!==t.pointerId)return;let i=Math.max(0,(t.clientY-n.startY)/n.scale);n.dy=i,w.appOverlay.style.transform=`translateY(${i}px)`});let e=t=>{if(!n||n.id!==t.pointerId)return;let i=n;n=null,w.appOverlay.classList.remove("is-dragging"),w.appOverlay.style.transform="",i.dy>90&&t.type==="pointerup"?(w.appOverlay.style.setProperty("--sheet-exit",Math.max(120,i.dy+90)+"px"),zt()):i.dy&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&w.appOverlay.animate([{transform:"translateY("+i.dy+"px)"},{transform:"translateY(0)"}],{duration:235,easing:"cubic-bezier(.18,.8,.2,1)"})};w.appOverlay.addEventListener("pointerup",e),w.appOverlay.addEventListener("pointercancel",e),document.addEventListener("keydown",Mw),window.addEventListener("resize",Rn),window.addEventListener("orientationchange",Rn),document.addEventListener("visibilitychange",()=>{document.hidden||hl()}),R2()}function ww(){clearInterval(dg),clearInterval(fg),clearInterval(pg),clearInterval(mg),clearInterval(gg),dg=setInterval(hl,5e3),fg=setInterval(z2,250),pg=setInterval(Y2,900),mg=setInterval(()=>{uw(),dw()},500),gg=setInterval(fw,120)}function qg(){ug||(ug=!0,Rn(),w.gearWrap&&w.screen&&w.gearWrap.parentElement!==w.screen&&w.screen.appendChild(w.gearWrap),Eg(),_=m2(),Qt(".label-charge").innerHTML=ht("unplug"),xw(),da=$f({state:_,roadMap:rt,onPersonal:ia,onChange:n=>{"battery"in n&&_.battery>=_.chargeLimit&&(_.charging=!1),"displayMode"in n&&lo(),ot(),it(),(nt==="energy"||nt==="charging")&&tn(),Ot&&pl()}}),ef(),lo(),at={index:_.trackIndex||0,playing:!1,progress:0},w.stage.classList.add("is-deferred"),Ag=af(w.carCanvas,w.stage,n=>{_.view=n,cl(),Zi?.setView(n)}),hl(),bw(),Ps(),ot(),ww(),Rn(),window.dispatchEvent(new Event("tesla:ready")))}document.addEventListener("DOMContentLoaded",qg,{once:!0});document.readyState!=="loading"&&qg();try{window.__teslaUI={loadVehicle:Cg,get state(){return JSON.parse(JSON.stringify(_))},get media(){return{...at}},get route(){return Ot?{dest:Ot.dest.name,started:Ot.started}:null},get camera(){return{open:Ht,mode:ln,source:Cs}},reset:()=>{try{localStorage.removeItem(tf),localStorage.removeItem(ll)}catch{}window.location.reload()}}}catch{}})();
