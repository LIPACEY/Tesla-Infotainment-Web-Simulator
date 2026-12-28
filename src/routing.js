// Road preview within an extract. No turn restrictions or real-time traffic.
// Each node is a half-metre grid coordinate from the OSM geometry.
const graphs=new WeakMap();
const speed=[86,60,45,38,34,29,25,18,12];

function network(raw){
  if(graphs.has(raw))return graphs.get(raw);
  const nodes=new Map();
  const node=(x,y)=>{
    const id=x*65536+y;
    if(!nodes.has(id))nodes.set(id,{xy:[x,y],edges:[],arrivals:0});
    return nodes.get(id);
  };
  for(const road of raw.roads){
    const [kind,name,flags]=road;
    if(kind>8 || flags&16)continue;
    for(let i=3;i<road.length-2;i+=2){
      const a=node(road[i],road[i+1]),b=node(road[i+2],road[i+3]);
      const meters=Math.hypot(road[i]-road[i+2],road[i+1]-road[i+3])/2;
      if(meters===0) continue;
      const cost=meters*3.6/((flags&2)?28:speed[kind]);
      a.edges.push({to:b,cost,meters,name,kind});b.arrivals++;
      if(!(flags&1)){
        b.edges.push({to:a,cost,meters,name,kind});a.arrivals++;
      }
    }
  }
  graphs.set(raw,nodes);
  return nodes;
}

function nearby(nodes,[x,y],start){
  const out=[];
  for(const n of nodes.values()){
    if(start?!n.edges.length:!n.arrivals)continue;
    let d=Math.hypot(x-n.xy[0],y-n.xy[1])/2;
    if(d>550)continue;
    if(n.edges.length&&n.edges.every(e=>e.kind<=1))d+=115;
    out.push({n,d});
  }
  return out.sort((a,b)=>a.d-b.d).slice(0,16);
}

// Binary min-heap for Dijkstra's frontier.
function push(q,item){
  let i=q.length;
  while(i){
    const p=(i-1)>>1;
    if(q[p].cost<=item.cost)break;
    q[i]=q[p];i=p;
  }
  q[i]=item;
}
function pop(q){
  const first=q[0],tail=q.pop();
  if(!q.length)return first;
  let i=0;
  while(i*2+1<q.length){
    let j=i*2+1;
    if(j+1<q.length && q[j+1].cost<q[j].cost)j++;
    if(q[j].cost>=tail.cost)break;
    q[i]=q[j];i=j;
  }
  q[i]=tail;
  return first;
}

export function routeTo(raw,dest,origin=[0,0]){
  const graph=network(raw), costs=new Map(), prev=new Map(), queue=[];
  const starts=nearby(graph,origin,true);
  const ends=new Map(nearby(graph,dest.xy,false).map(({n,d})=>[n,d]));
  if(!starts.length||!ends.size)return null;
  for(const {n,d} of starts){
    const cost=d*1.25;
    push(queue,{node:n,cost});costs.set(n,cost);
  }
  let target,best=Infinity;
  while(queue.length){
    const {node,cost}=pop(queue);
    if(cost>best)break;
    if(cost!==costs.get(node))continue;
    if(ends.has(node) && cost+ends.get(node)*1.25<best){
      best=cost+ends.get(node)*1.25;target=node;
    }
    for(const edge of node.edges){
      const next=cost+edge.cost;
      if(next>=(costs.get(edge.to)??Infinity))continue;
      costs.set(edge.to,next);
      prev.set(edge.to,{from:node,edge});
      push(queue,{node:edge.to,cost:next});
    }
  }
  if(!target)return null;
  const points=[target.xy],segments=[];
  let meters=0,seconds=0;
  while(prev.has(target)){
    const {from,edge}=prev.get(target);
    meters+=edge.meters;seconds+=edge.cost;
    const name=raw.names[edge.name] || (edge.kind===0?'匝道':'无名道路');
    if(segments.length && segments[0].name===name)segments[0].meters+=edge.meters;
    else segments.unshift({name,meters:edge.meters});
    points.push(from.xy);target=from;
  }
  points.reverse();
  const dist=m=>m<950?Math.max(1,Math.round(m))+' m':(m/1000).toFixed(1)+' km';
  const steps=segments.filter(s=>s.meters>50).slice(0,3).map(s=>({
    instruction:s.name,dist:dist(s.meters),icon:'nav'
  }));
  return {points,steps,eta:Math.max(1,Math.ceil(seconds/60)),km:(meters/1000).toFixed(1),
    battery:Math.ceil(meters/4600),nearby:meters<10};
}
