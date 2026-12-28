/* Parking studio for the existing Highland GLB. The soft boxes are evaluated
   in reflection space, so the highlights travel with the orbit camera. */
import * as THREE from 'three';

const vertexShader = `
varying vec3 N, P, rest;
void main(){
  rest = position;
  P = (modelMatrix * vec4(position, 1.)).xyz;
  N = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`;
const fragmentShader = `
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
}`;

export function makeStudio(){
  const paint = { value: new THREE.Color(.65,.66,.67) };
  const lamps = { value: 1 }, rear = { value: .7 };
  const lift={value:0}, bonnet={value:0};
  const palette = new Map();
  function material(kind, part, mirrored = false){
    if (kind===11 && part.startsWith('wheel-')) kind=18;
    if (kind===15 && !part.startsWith('headlights')) kind=part.startsWith('seat-')?22:11;
    if (kind===10 && !part.startsWith('headlights')) kind=11;
    if (kind===7 && part==='headlights') kind=20;
    if (kind===11 && part.startsWith('door-')) kind=21;
    const lid = mirrored?0:part==='lid'?1:part==='body-shell'||part==='taillights'?-1:0;
    const key = lid+':' + (mirrored?'reflection':'car')+kind;
    if (palette.has(key)) return palette.get(key);
    const glass = [5,7,8,20].includes(kind);
    const opacity = kind===8 ? .91 : kind===20 ? .2 : glass ? .82 : 1;
    const mat = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, side: THREE.DoubleSide,
      uniforms: { paint, lamps, rear, lift, bonnet, lid:{value:lid}, opacity:{value:opacity}, kind:{value:kind}, mirror:{value:+mirrored} },
      transparent: glass || mirrored, depthWrite: !mirrored && ![8,20].includes(kind), toneMapped: false
    });
    mat.forceSinglePass = true;
    palette.set(key, mat);
    return mat;
  }

  function illuminate(color, lights, tail){
    paint.value.copy(color).convertLinearToSRGB();
    lamps.value=lights;
    rear.value=tail;
  }

  // One soft contact shadow directly below the chassis, with a separate
  // darker spot below each tire. No hard-edged directional drop shadow.
  const shadow = document.createElement('canvas');
  shadow.width=1200; shadow.height=640;
  const c=shadow.getContext('2d');
  const patch=(x,y,w,h,blur,alpha,radius)=>{
    c.filter='blur('+blur+'px)';
    c.fillStyle='rgba(17,18,21,'+alpha+')';
    c.beginPath();
    c.roundRect(x-w/2,y-h/2,w,h,radius);
    c.fill();
  };
  patch(600,320,888,340,25,.12,146);
  patch(620,320,830,297,18,.24,126);
  patch(600,320,808,275,14,.33,111);
  patch(600,320,799,277,9,.68,102);
  patch(602,320,799,261,6,.72,84);
  patch(985,320,86,216,10,.29,38);
  patch(976,320,116,218,12,.13,41);
  for (const x of [-1.437,1.437]) for(const z of [-.81,.81]){
    patch(600+x*200,320+z*200,104,42,8,.61,27);
    patch(600+x*200,320+z*200,82,35,4,.85,20);
  }
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(6,3.2),
    new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadow),transparent:true,depthWrite:false,toneMapped:false}));
  plane.material.opacity=.955;
  plane.material.map.colorSpace = THREE.SRGBColorSpace;
  plane.rotation.x=-Math.PI/2;
  plane.position.y=.002;
  plane.renderOrder=1;
  return { material, illuminate, plane, lift, bonnet };
}
