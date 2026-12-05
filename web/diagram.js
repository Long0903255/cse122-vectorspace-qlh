const icons = {
  bell:'<path d="M18 16H6l1.4-2.3V9a4.6 4.6 0 0 1 9.2 0v4.7L18 16Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  logo:'<path d="M3 8.2 12 3l9 5.2v7.6L12 21l-9-5.2z"/><path d="m3 8.2 9 5.2 9-5.2M12 13.4V21M7.6 10.8 16.5 5.6"/>',
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
  courses:'<path d="M4 4h13a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2zm0 13a2 2 0 0 1 2-2h13M8 8h7"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  matrix:'<path d="M7 3H4v18h3m10-18h3v18h-3M9 8h1m4 0h1m-6 8h1m4 0h1"/>',
  vector:'<path d="M4 20 20 4M12 4h8v8M4 10v10h10"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
  bars:'<path d="M3 3v17h18M7 16v-4m5 4V8m5 8V5"/>',
  cards:'<rect x="6" y="5" width="14" height="15" rx="2"/><path d="M3 15V5a3 3 0 0 1 3-3h10m-5 10h4m-4 4h3"/>',
  edit:'<path d="M12 20H4v-8L16 2l6 6-10 12zm1-15 6 6M4 12l8 8"/>',
  people:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-17a3 3 0 0 1 0 6m4 11v-3a6 6 0 0 0-3-5"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  exam:'<path d="M6 3h9l4 4v14H6zm8 0v5h5M9 12h7m-7 4h5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  sparkle:'<path d="M12 2a10 10 0 0 0 10 10 10 10 0 0 0-10 10A10 10 0 0 0 2 12 10 10 0 0 0 12 2z"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  left:'<path d="m15 6-6 6 6 6"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  play:'<path d="m8 5 12 7-12 7z"/>',
  pause:'<path d="M9 5v14m6-14v14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.8 14A8.8 8.8 0 0 1 10 3.2 9 9 0 1 0 20.8 14z"/>',
  device:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8"/>',
  reset:'<path d="M3 11a9 9 0 1 1 2 6m-2-6V5m0 6h6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  filter:'<path d="M4 6h16m-14 6h12m-9 6h6"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/>',
  checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>'
};

function icon(name, size=20) {
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(icons[name]||icons.cube)+'</svg>';
}

const diagramPalette = {u:'#70b6ff',v:'#5ee1ca',w:'#ffbe82',before:'#8ea3c5'};
const demoNames = {vectors:'Cộng vectơ trong ℝ³', matrix:'Biến đổi khối lập phương', plane:'Không gian con trong ℝ³', gauss:'Giao của ba mặt phẳng', eigen:'Vectơ riêng trong ℝ³', projection:'Chiếu vuông góc lên mặt phẳng',det:'Định thức và thể tích'};
function diagramMarkup(kind='matrix', options={}) {
  const {yaw=-0.77,pitch=0.48, amount=1, grid=true, marks=true, mini=false, showBase=true, transformMode='co', custom=identity, dimension=3, a=.75, b=.9, dependent=false}=options;
  const sw=440, sh=mini ? 226 : 308;
  const activeMatrix=kind==='matrix'?transformAt(transformMode,amount,custom):null;
  const extent=activeMatrix&&transformMode==='nhap'?Math.max(...activeMatrix.map(row=>row.reduce((total,x)=>total+Math.abs(x),0))):1;
  const scale=(mini ? 34 : 43)/Math.max(1,extent/2.4);
  const u=[2,1,dimension===2?0:1],v=[-.5,1.1,dimension===2?0:1.8];
  const project = ([x,y,z]) => {
    if(dimension===2)return [sw/2+x*scale,sh/2-y*scale];
    const dep = Math.sin(yaw)*x + Math.cos(yaw)*y;
    return [sw/2+(Math.cos(yaw)*x - Math.sin(yaw)*y)*scale,sh*(mini?.51:.52)+(dep*Math.sin(pitch)-z*Math.cos(pitch))*scale];
  };
  const output=[];
  const placer = typeof VSLabelEngine !== 'undefined' ? VSLabelEngine.createPlacer({ width: sw, height: sh, pad: 6 }) : null;
  const [ox0, oy0] = project([0, 0, 0]);
  placer?.addPoint(ox0, oy0, 8);
  function line(a,b,color,width=1,opacity=1,dash='',motion=''){
    const [x1,y1]=project(a),[x2,y2]=project(b);
    output.push('<line x1="'+x1.toFixed(2)+'" y1="'+y1.toFixed(2)+'" x2="'+x2.toFixed(2)+'" y2="'+y2.toFixed(2)+'" stroke="'+color+'" stroke-width="'+width+'" stroke-opacity="'+opacity+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+(motion?' data-motion="'+motion+'"':'')+' stroke-linecap="round"/>');
    if(!dash&&width>=1.1)placer?.addSegment(x1,y1,x2,y2,width>=2?1.5:1);
  }
  function face(coords,color,opacity){
    output.push('<polygon points="'+coords.map(c=>project(c).map(a=>a.toFixed(2)).join(',')).join(' ')+'" fill="'+color+'" fill-opacity="'+opacity+'"/>');
  }
  function point(p,color,r=3.5){
    const [x,y]=project(p);
    output.push('<circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="'+r+'" fill="'+color+'"/>');
    placer?.addPoint(x,y,r+4);
  }
  function label(p,value,color,dx=7,dy=-7,priority=2){
    if(!marks) return;
    const [projectedX,projectedY]=project(p);
    if(placer){
      placer.enqueue({
        x: projectedX, y: projectedY, text: String(value), color,
        fontSize: mini ? 11.5 : 13, pillPadX: 4, pillPadY: 2,
        priority, dirX: projectedX - ox0 || dx, dirY: projectedY - oy0 || dy,
        leader: priority > 1, minLeaderDist: 16
      });
      return;
    }
    const width=String(value).length*(mini?8:9);
    const x=Math.max(4-dx,Math.min(sw-4-width-dx,projectedX));
    const y=Math.max(16-dy,Math.min(sh-5-dy,projectedY));
    output.push('<text x="'+(x+dx).toFixed(2)+'" y="'+(y+dy).toFixed(2)+'" fill="'+color+'" font-size="'+(mini?13:15)+'" font-family="monospace" font-weight="bold">'+value+'</text>');
  }
  function vector(from,to,color,value,dx=7,dy=-7){
    line(from,to,color,2.8);
    const [x,y]=project(to), [a,b]=project(from), dir=Math.atan2(y-b,x-a);
    if (Math.hypot(x-a,y-b)>2) {
      const arrow=[[x,y],[x-12*Math.cos(dir-.39),y-12*Math.sin(dir-.39)],[x-12*Math.cos(dir+.39),y-12*Math.sin(dir+.39)]];
      output.push('<polygon points="'+arrow.map(p=>p.map(c=>c.toFixed(2)).join(',')).join(' ')+'" fill="'+color+'"/>');
    }
    if(value) label(to,value,color,dx,dy);
  }
  const zero=[0,0,0];
  if(grid){
    for(let i=-8;i<=8;i++){
      const n=i/2;
      line([-4,n,0],[4,n,0],'#4872a4',i%2===0?1:.7,i%2===0?.45:.29);
      line([n,-4,0],[n,4,0],'#4872a4',i%2===0?1:.7,i%2===0?.45:.29);
    }
  }
  for(const [axis,title] of [[[3.1,0,0],'Ox'],[[0,3.1,0],'Oy'],[[0,0,2.65],'Oz']]){
    if(dimension===2&&title==='Oz')continue;
    line(axis.map(x=>-x),axis,'#8aa5cc',1.15,.58);
    label(axis,title,'#cfe1fa',6,-5,1);
  }
  if(kind==='matrix'||kind==='det'){
    const points=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const faces=[[0,1,2,3],[0,1,5,4],[0,3,7,4],[3,2,6,7],[1,2,6,5],[4,5,6,7]];
    const matrix=kind==='det'?[[1,0,0],[0,1,0],[0,0,amount]]:activeMatrix;
    const original=dimension===2?points.slice(0,4).map(([x,y])=>[x,y,0]):points;
    const shape=original.map(p=>multiplyVector(matrix,p));
    const shownEdges=dimension===2?edges.slice(0,4):edges;
    if(showBase)shownEdges.forEach(([i,j])=>line(original[i],original[j],diagramPalette.before,1,.9,'4 4'));
    (dimension===2?faces.slice(0,1):faces).forEach((ids,i)=>face(ids.map(j=>shape[j]),diagramPalette.u,.10+i*.032));
    shownEdges.forEach(([i,j],index)=>line(shape[i],shape[j],diagramPalette.u,1.65,.95,'','Cạnh '+(index+1)));
    if(kind==='matrix'){
      const endpoint=dimension===2?2:6;
      if(showBase)vector(zero,original[endpoint],diagramPalette.w,'u',1,16);
      vector(zero,shape[endpoint],diagramPalette.u,'A u',9,-9);
    } else {
      vector(zero,[0,0,amount],diagramPalette.v,'A e₃');
    }
  }
  if(kind==='vectors'){
    const t=v.map(e=>e*amount);
    const sum=u.map((e,i)=>e+t[i]);
    face([zero,u,sum,t],diagramPalette.u,.13);
    line(u,sum,diagramPalette.v,1.3,.85,'5 4');
    line(t,sum,diagramPalette.u,1.3,.85,'5 4');
    vector(zero,u,diagramPalette.u,'u');
    vector(zero,t,diagramPalette.v,amount===1?'v':'k·v',-13,-13);
    vector(zero,sum,diagramPalette.w,amount===1?'u + v':'u + k·v',6,-8);
  }
  if(kind==='plane' || kind==='gauss' || kind==='projection'){
    function pane(coords,color,n=.23){
      face(coords,color,n);
      coords.forEach((p,i)=>line(p,coords[(i+1)%coords.length],color,1.3,.8));
    }
    if(kind==='gauss'){
      pane([[-2,-1.7,0],[2,-1.7,0],[2,1.7,0],[-2,1.7,0]],diagramPalette.u);
      pane([[-1.8,-1,-1.35],[1.8,1,-1.35],[1.8,1,1.35],[-1.8,-1,1.35]],diagramPalette.v);
      pane([[-1.7,1.35,-1.4],[1.7,-1.35,-1.4],[1.7,-1.35,1.4],[-1.7,1.35,1.4]],diagramPalette.w,.19);
      point(zero,'#ffffff',5);label(zero,'P','#ffffff',8,-10);
    } else if(kind==='projection'){
      pane([[-2,-1.7,0],[2,-1.7,0],[2,1.7,0],[-2,1.7,0]],diagramPalette.u,.16);
      const p=[1.05,1.15,amount],q=[1.05,1.15,0];
      vector(zero,p,diagramPalette.u,'u');vector(zero,q,diagramPalette.v,'proj u',10,13);
      line(p,q,diagramPalette.w,1.7,1,'4 4');point(q,diagramPalette.w);
    } else {
      const u=spanBasis.u,v=dependent?u.map(n=>n*.8):spanBasis.v;
      const mix=(k,l)=>addVectors(u.map(n=>k*n),v,l);
      if(dependent)line(mix(-2.6,0),mix(2.6,0),diagramPalette.v,1.5,.65,'5 4');
      else pane([mix(-1.7,-1.7),mix(1.7,-1.7),mix(1.7,1.7),mix(-1.7,1.7)],diagramPalette.u);
      const q=mix(a,b);
      line(mix(a,0),q,diagramPalette.w,1,.8,'4 4');
      vector(zero,v,diagramPalette.v,'v',5,-13);
      vector(zero,u,diagramPalette.u,'u',5,16);
      vector(zero,q,diagramPalette.w,'au + bv',8,-7);
    }
  }
  if(kind==='eigen'){
    const p=[1.35,.55,.6],q=p.map(e=>e*amount);
    line(p.map(e=>-2*e),p.map(e=>2*e),diagramPalette.v,1.4,.9,'5 4');
    vector(zero,q,diagramPalette.v,'λv');vector(zero,p,diagramPalette.u,'v',-9,17);
  }
  point(zero,'#d7e7fb',2.8);
  label(zero,'O','#ffffff',-10,12,1);
  if(placer) output.push(placer.renderSvg());
  return '<svg class="plot-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+sw+' '+sh+'" aria-hidden="true">'+output.join('')+'</svg>';
}
