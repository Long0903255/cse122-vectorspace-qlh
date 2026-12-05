/* Geometric examples that accompany the original lecture slides. */
const studyModels = [
  {
    title: 'Cộng vectơ và nhân với một số',
    controls: [['k', 'Hệ số k của v', -2, 2, 0.1, 1]],
    help: 'Đổi dấu k để đảo chiều vectơ v. So sánh đầu mút u + kv với hình bình hành.',
    scene([k]) {
      const u = [2, 1, 0.7], kv = [k, 1.6*k, -0.4*k], w = studyAdd(u, kv);
      return {vectors: [[u, 'u', 0], [kv, 'kv', 1], [w, 'u + kv', 2]],
        lines: [[u, w, 0, true], [kv, w, 1, true]], result: 'u + kv = '+studyCoord(w)};
    }
  },
  {
    title: 'Giao của hai phương trình tuyến tính',
    controls: [['m', 'Hệ số m', -2, 3, 0.25, 0], ['b', 'Vế phải b', -1, 3, 0.25, 2]],
    help: 'Cho m = 1. Đổi b giữa 1 và 2 để phân biệt hai phương trình trùng nhau và song song.',
    scene([m, b]) {
      const x = Math.abs(m-1)<1e-8 ? null : (b-1)/(m-1);
      const l1 = [[-3,-2,0],[3,4,0]], l2 = [[-3,b-3*m,0],[3,b+3*m,0]];
      const plane = ([a,b]) => [[a[0],a[1],-2],[b[0],b[1],-2],[b[0],b[1],2],[a[0],a[1],2]];
      const line = x === null ? [] : [[[x,x+1,-2],[x,x+1,2],2,false]];
      return {lines: [[...l1,0],[...l2,1],...line], faces: [[plane(l1),0],[plane(l2),1]],
        points: x === null ? [] : [[[x,x+1,0],'P',2]],
        result: 'y = x + 1, y = mx + b. '+(x===null ? (b===1 ? 'Hai phương trình trùng nhau, vô số nghiệm.' : 'Hai đường song song, hệ vô nghiệm.') : 'Nghiệm trong mặt phẳng: '+studyCoord([x,x+1])+'; trong không gian, z tự do.')};
    }
  },
  {
    title: 'Định thức và hệ số diện tích, thể tích',
    controls: [['s', 'Hệ số s trên trục y', -2, 2, 0.1, 1.4]],
    help: 'Thử s = 0 và s < 0. Đọc diện tích hoặc thể tích theo trị tuyệt đối của định thức.',
    scene([s], dimension) {
      return {lines: [...studyCell((p)=>p,dimension,0,true),...studyCell(([x,y,z])=>[x,s*y,z],dimension,1)],
        vectors: [[[0,s,0],'Ae₂',2]],result:'A = diag(1, '+studyNum(s)+(dimension===3?', 1':'')+'). det(A) = '+studyNum(s)+'. Hệ số '+(dimension===3?'thể tích':'diện tích')+' = '+studyNum(Math.abs(s))+'.'};
    }
  },
  {
    title: 'Không gian con và mặt phẳng affine',
    controls: [['h', 'Độ lệch h trong y − x = h', -2, 2, 0.1, 0], ['t', 'Hệ số t', -2, 2, 0.1, 1]],
    help: 'Cho h khác 0, rồi thử t = 2. Tập dịch rời gốc và nhân một vectơ với 2 có thể ra khỏi tập.',
    scene([h,t]) {
      const p = [1,1+h,0.7], scaled = studyScale(p,t);
      return {faces: [[[[-2,h-2,-2],[2,h+2,-2],[2,h+2,2],[-2,h-2,2]],0]],
        lines: [[[-2,h-2,0],[2,h+2,0],0]], vectors: [[p,'v',1],[scaled,'tv',2]],
        result:'y−x của tv = '+studyNum(t*h)+'. '+(Math.abs(h)<1e-8?'Tập chứa gốc và đóng với tổ hợp tuyến tính.':'Tập không chứa gốc; chỉ h = 0 mới cho không gian con.')};
    }
  },
  {
    title: 'Hạng ma trận và chiều hạt nhân',
    controls: [['t', 'Phần tử chéo t', -2, 2, 0.1, 1]],
    help: 'Đưa t về 0 để quan sát ảnh bị ép và đếm số cột trụ còn lại.',
    scene([t], dimension) {
      return {lines:[...studyCell(p=>p,dimension,0,true),...studyCell(([x,y,z])=>[x,t*y,z],dimension,1)],
        vectors: [[[1,0,0],'Ae₁',0],[[0,t,0],'Ae₂',1],...(dimension===3?[[[0,0,1],'Ae₃',2]]:[])],
        result:'rank(A) = '+(dimension-(t===0?1:0))+'. dim ker(A) = '+(t===0?1:0)+(t===0?' với ker(A) = span{e₂}.':'.')};
    }
  },
  {
    title: 'Không gian sinh khi hai vectơ đổi phương',
    controls: [['s', 'Độ lệch phương của v', -2, 2, 0.1, 1], ['a', 'Hệ số a của u', -2, 2, 0.1, 1], ['b','Hệ số b của v',-2,2,0.1,0.8]],
    help: 'Cho s = 0 để hai vectơ cùng phương. Đổi a hoặc b để thấy các tổ hợp lúc này chỉ nằm trên một đường.',
    scene([s,a,b]) {
      const u=[1,0,0],v=[1,s,s*0.7],w=studyAdd(studyScale(u,a),studyScale(v,b));
      const p=(x,y)=>studyAdd(studyScale(u,x),studyScale(v,y));
      return {faces:s===0?[]:[[[p(-2,-2),p(2,-2),p(2,2),p(-2,2)],0]],lines:s===0?[[[-3,0,0],[3,0,0],0,true]]:[],
        vectors:[[u,'u',0],[v,'v',1],[w,'au + bv',2]],result:'au + bv = '+studyCoord(w)+'. dim span{u,v} = '+(s===0?1:2)+'.'};
    }
  },
  {
    title: 'Hướng riêng và dấu của trị riêng',
    controls: [['l', 'Trị riêng λ trên trục x', -2, 2, 0.1, 1.5], ['a','Góc của v trong mặt xy (°)',0,180,5,0]],
    help: 'Thử góc 0° với λ âm, rồi thử góc 45°. Theo dõi xem Av còn cùng phương với v hay không.',
    scene([l,a]) {
      const angle=a*Math.PI/180, v=[1.6*Math.cos(angle),1.6*Math.sin(angle),0], w=[l*v[0],0.6*v[1],0];
      const parallel=Math.abs(v[0]*w[1]-v[1]*w[0])<1e-8;
      return {vectors:[[v,'v',0],[w,'Av',1]],lines:[[[-2.5,0,0],[2.5,0,0],2,true]],
        result:'A = diag('+studyNum(l)+', 0,6, 1). '+(parallel?'v là vectơ riêng theo hướng đang chọn.':'v và Av không cùng phương, nên v không là vectơ riêng.')};
    }
  },
  {
    title: 'Gram–Schmidt và thành phần trực giao',
    controls: [['x','Hoành độ x của v', -2, 2, 0.1, 2], ['z','Độ cao z của v', -2, 2, 0.1, 0.6]],
    help: 'Quan sát q = v − projᵤ(v). Trong 2D, z được đặt về 0 để đọc trực tiếp trên mặt xy.',
    scene([x,z], dimension) {
      const u=[1,1,0],v=[x,0.5,dimension===3?z:0],p=studyScale(u,(x+0.5)/2),q=studySub(v,p);
      return {vectors:[[u,'u',0],[v,'v',1],[q,'q',2]],lines:[[p,v,2,true]],
        result:'q = '+studyCoord(q)+'. u·q = '+studyNum(q[0]+q[1])+'.'};
    }
  },
  {
    title: 'Phép chiếu và tổng bình phương phần dư',
    controls: [['b','Hệ số góc b', -2, 2, 0.025, 0.4], ['a','Hệ số tự do a', -2, 2, 0.025, 0.4]],
    help: 'Đổi đường y = a + bx để làm tổng bình phương phần dư nhỏ nhất. Chế độ 3D thể hiện thêm mặt z = a + bx.',
    scene([b,a],dimension) {
      const pairs=[[-2,-1],[-1,0],[1,0.5],[2,2]];
      const data = pairs.map(([x,y])=>dimension===3?[x,0,y]:[x,y,0]);
      const pred = ([x])=>dimension===3?[x,0,a+b*x]:[x,a+b*x,0];
      const plane=[[-2.5,-1,a-2.5*b],[2.5,-1,a+2.5*b],[2.5,1,a+2.5*b],[-2.5,1,a-2.5*b]];
      const dot=data.map((p,i)=>[p,'P'+(i+1),0]);
      const sse=pairs.reduce((sum,[x,y])=>sum+(y-a-b*x)**2,0);
      return {faces:dimension===3?[[plane,1]]:[],points:dot,lines:[[pred([-2.5]),pred([2.5]),1],...data.map(p=>[p,pred(p),2,true])],
        result:'Tổng bình phương phần dư = '+studyNum(sse)+'. Mức nhỏ nhất tại a = 0,375 và b = 0,65.'};
    }
  },
  {
    title: 'Dạng toàn phương và tính xác định dương',
    controls: [['l','Hệ số λ của y²', -1.5, 2, 0.1, 1]],
    help: 'Đổi dấu λ. Góc nhìn 3D cho thấy bát, máng hoặc yên ngựa. Góc nhìn 2D là lát cắt x = 0 (trục ngang y, trục dọc z).',
    scene([l],dimension) {
      const f=(x,y)=>(x*x+l*y*y)*0.36;
      const lines=[];
      for(let a=-2;a<=2;a+=0.5) for(let b=-2;b<2;b+=0.25){
        if(dimension===3){
          lines.push([[a,b,f(a,b)],[a,b+0.25,f(a,b+0.25)],0]);
          lines.push([[b,a,f(b,a)],[b+0.25,a,f(b+0.25,a)],1]);
        }else if(a===0)lines.push([[b,f(0,b),0],[b+0.25,f(0,b+0.25),0],1]);
      }
      return {lines,axes:dimension===2?['y','z']:null,result:'q(x,y) = x² + '+studyNum(l)+'y². A '+(l>0?'xác định dương.':l===0?'nửa xác định dương.':'không xác định, vì q nhận cả dấu âm và dương.')};
    }
  },
  {
    title: 'SVD biến đường tròn thành elip',
    controls: [['s','Giá trị suy biến σ₂',0,2,0.1,0.6],['a','Góc quay của U (°)',0,180,5,35]],
    help: 'Cho σ₂ = 0 để quan sát ảnh giảm hạng. Khi σ₂ > 0, hai bán trục của elip có độ dài σ₁ và σ₂.',
    scene([s,a]) {
      const angle=a*Math.PI/180, c=Math.cos(angle), t=Math.sin(angle);
      const p=(x,y)=>[c*2*x-t*s*y,t*2*x+c*s*y,0];
      const circle=Array.from({length:49},(_,i)=>[Math.cos(i*Math.PI/24),Math.sin(i*Math.PI/24),0]);
      return {lines:[...circle.slice(1).map((x,i)=>[circle[i],x,0,true]),...circle.slice(1).map((x,i)=>[p(...circle[i]),p(...x),1])],
        vectors:[[p(1,0),'σ₁u₁',1],[p(0,1),'σ₂u₂',2]],result:'A = UΣVᵀ với V = I, Σ = diag(2, '+studyNum(s)+'). rank(A) = '+(s===0?1:2)+'.'};
    }
  },
  {
    title: 'Quay quanh gốc và phép tịnh tiến',
    controls: [['a','Góc quay quanh z (°)',-180,180,5,45],['t','Tịnh tiến trên trục x',-2,2,0.1,0]],
    help: 'Khi t = 0, gốc giữ nguyên và phép quay là tuyến tính. Kéo t khác 0 để kiểm tra T(0).',
    scene([a,t],dimension) {
      const angle=a*Math.PI/180, c=Math.cos(angle),s=Math.sin(angle);
      const p=([x,y,z])=>[c*x-s*y+t,s*x+c*y,z];
      return {lines:[...studyCell(v=>v,dimension,0,true),...studyCell(p,dimension,1)],points:[[p([0,0,0]),'T(0)',2]],
        result:'T(0) = '+studyCoord(p([0,0,0]))+'. '+(t===0?'Phép quay tuyến tính.':'Có tịnh tiến nên đây là phép affine.')};
    }
  },
  {
    title: 'Giả nghịch đảo và nghiệm chuẩn nhỏ nhất',
    controls: [['p','Số đo b₁', -4, 4, 0.2, 2], ['q','Số đo b₂',-3,3,0.2,1.6], ['t','Thử thành phần tự do t',-2,2,0.1,1]],
    help: 'Đổi t để thấy mọi nghiệm bình phương tối thiểu cho cùng ảnh. Khi t = 0, chuẩn của nghiệm đạt nhỏ nhất.',
    scene([p,q,t]) {
      const b=[p,q,0],projection=[p,0,0],solution=[p/2,t,0],minimum=[p/2,0,0];
      return {vectors:[[b,'b',0],[projection,'A x̂',1],[solution,'x(t)',2]],
        lines:[[projection,b,0,true],[minimum,solution,2,true]],points:[[minimum,'A⁺b',1]],
        result:'A = diag(2, 0). A⁺b = '+studyCoord(minimum.slice(0,2))+'. ‖b − Ax‖ = '+studyNum(Math.abs(q))+', ‖x(t)‖ = '+studyNum(Math.hypot(p/2,t))+'.'};
    }
  }
];

const studyNum = (n) => (typeof VSLabelEngine !== 'undefined' ? VSLabelEngine.fmt(n, 2) : String(Math.abs(n) < 1e-6 ? 0 : Math.round(n * 100) / 100).replace('-', '−'));
const studyCoord = (p) => '('+p.map(studyNum).join(', ')+')';
const studyAdd = (a,b) => a.map((x,i)=>x+b[i]);
const studySub = (a,b) => a.map((x,i)=>x-b[i]);
const studyScale = (a,s) => a.map(x=>x*s);

function studyCell(transform, dimension, color, faded=false) {
  const vertices = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
  const edges = [[0,1],[1,2],[2,3],[3,0],...(dimension===3?[[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]:[])];
  return edges.map(([a,b])=>[transform(vertices[a]),transform(vertices[b]),color,faded]);
}

function mountStudyModel(root, model) {
  const canvas=root.querySelector('canvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const result=root.querySelector('[data-study-result]');
  const buttons=[...root.querySelectorAll('[data-study-dimension]')];
  const inputs=[...root.querySelectorAll('input[type=range]')];
  const gridToggle=root.querySelector('[data-study-grid]');
  const labelToggle=root.querySelector('[data-study-labels]');
  let dimension=Number(root.dataset.initialDimension)||3;
  let azimuth=-0.7, elevation=0.54, zoom=1, panX=0, panY=0, grab=null;
  let showGrid=true, showLabels=true;
  const W=720, H=440;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=W*dpr; canvas.height=H*dpr;
  const colors=['#78BCFF','#59E0B5','#FFBB67'];

  function point([x,y,z=0], scale) {
    const ox=W/2+panX, oy=H/2+panY;
    if(dimension===2)return [ox+x*scale, oy-y*scale];
    const c=Math.cos(azimuth),s=Math.sin(azimuth);
    return [ox+scale*(c*x-s*y),oy-scale*(Math.sin(elevation)*(s*x+c*y)+Math.cos(elevation)*z)];
  }
  function render() {
    const values=inputs.map((input)=>Number(input.value));
    root.querySelectorAll('output').forEach((output,i)=>output.value=studyNum(values[i]));
    const scene=model.scene(values,dimension);
    if(result&&result.textContent!==scene.result)result.textContent=scene.result;
    const faces=dimension===3?(scene.faces||[]):[];
    const coordinates=[...(scene.lines||[]).flatMap(line=>line.slice(0,2)),...faces.flatMap(([points])=>points),...(scene.vectors||[]).map(([v])=>v),...(scene.points||[]).map(([p])=>p)];
    const extent=Math.max(3,...coordinates.flatMap(v=>v.map(Math.abs)));
    const projected=coordinates.map(value=>point(value,1));
    const ox=W/2+panX, oy=H/2+panY;
    const horizontal=Math.max(1,...projected.map(([x])=>Math.abs(x-ox)));
    const vertical=Math.max(1,...projected.map(([,y])=>Math.abs(y-oy)));
    const baseScale=Math.min(57,190/extent,300/horizontal,182/vertical);
    const scale=baseScale*zoom;
    const p=(v)=>point(v,scale);

    ctx.save();
    ctx.scale(dpr,dpr);

    const placer=VSLabelEngine.createPlacer({width:W,height:H,pad:8,ctx});
    const seenProj=new Set();

    function line(a,b,stroke,width=1,dash=false,alpha=1) {
      ctx.save();
      ctx.globalAlpha=alpha;
      ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.setLineDash(dash?[6,5]:[]);
      ctx.beginPath();ctx.moveTo(...p(a));ctx.lineTo(...p(b));ctx.stroke();
      ctx.restore();
    }
    function queueTag(q,label,color,opts={}) {
      if(!showLabels||!label)return;
      const [x,y]=p(q);
      const [ox0,oy0]=p([0,0,0]);
      placer.enqueue({
        x,y,text:label,color,
        bg:opts.bg??'rgba(11, 22, 42, 0.90)',
        border:opts.border??color,
        fontSize:opts.fontSize||12.5,
        pillPadX:opts.pillPadX??5,
        pillPadY:opts.pillPadY??2.5,
        priority:opts.priority??2,
        dirX:opts.dirX??(x-ox0||1),
        dirY:opts.dirY??(y-oy0||-1),
        leader:opts.leader!==false,
        minLeaderDist:opts.minLeaderDist??18,
        kind:opts.kind||'label'
      });
    }
    function drawProjections(v,color) {
      if(!showLabels)return;
      const [vx,vy,vz=0]=v;
      if(dimension===2){
        if(Math.abs(vy)>0.05)line([vx,vy,0],[vx,0,0],color,1.25,true,0.65);
        if(Math.abs(vx)>0.05)line([vx,vy,0],[0,vy,0],color,1.25,true,0.65);
        if(Math.abs(vx)>0.05){
          const [ax,ay]=p([vx,0,0]);
          ctx.fillStyle=color;ctx.beginPath();ctx.arc(ax,ay,3.2,0,2*Math.PI);ctx.fill();
          const tx=studyNum(vx);
          if(!seenProj.has('x:'+tx)){
            seenProj.add('x:'+tx);
            queueTag([vx,0,0],tx,'#eef6ff',{border:color,fontSize:11,pillPadX:4,pillPadY:2,priority:3,dirX:0,dirY:vy>=0?1:-1,kind:'proj'});
          }
        }
        if(Math.abs(vy)>0.05){
          const [bx,by]=p([0,vy,0]);
          ctx.fillStyle=color;ctx.beginPath();ctx.arc(bx,by,3.2,0,2*Math.PI);ctx.fill();
          const ty=studyNum(vy);
          if(!seenProj.has('y:'+ty)){
            seenProj.add('y:'+ty);
            queueTag([0,vy,0],ty,'#eef6ff',{border:color,fontSize:11,pillPadX:4,pillPadY:2,priority:3,dirX:vx>=0?-1:1,dirY:0,kind:'proj'});
          }
        }
      }else{
        if(Math.abs(vz)>0.05)line([vx,vy,vz],[vx,vy,0],color,1.2,true,0.62);
        if(Math.abs(vy)>0.05)line([vx,vy,0],[vx,0,0],color,1.1,true,0.45);
        if(Math.abs(vx)>0.05)line([vx,vy,0],[0,vy,0],color,1.1,true,0.45);
        if(Math.abs(vz)>0.05){
          const [fx,fy]=p([vx,vy,0]);
          ctx.fillStyle=color;ctx.globalAlpha=0.75;ctx.beginPath();ctx.arc(fx,fy,2.8,0,2*Math.PI);ctx.fill();ctx.globalAlpha=1;
        }
      }
    }

    ctx.fillStyle='#102039';ctx.fillRect(0,0,W,H);
    if(showGrid){
      for(let i=-4;i<=4;i++){
        line([-4,i,0],[4,i,0],'#2A4666',1,false,0.72);
        line([i,-4,0],[i,4,0],'#2A4666',1,false,0.72);
      }
    }
    const axes=scene.axes||['Ox','Oy','Oz'];
    const [ox0,oy0]=p([0,0,0]);
    placer.addPoint(ox0,oy0,10);
    [[3.6,0,0],[0,3.6,0],...(dimension===3?[[0,0,3.4]]:[])].forEach((v,i)=>{
      const neg=studyScale(v,-0.9);
      line(neg,v,'#7894B4',1.4);
      const [a1,b1]=p(neg),[a2,b2]=p(v);
      placer.addSegment(a1,b1,a2,b2,1.2);
      queueTag(v,axes[i],'#d8e9ff',{border:'rgba(148,180,220,0.5)',fontSize:12.5,priority:1,leader:false,kind:'axis'});
    });
    queueTag([0,0,0],'O','#ffffff',{border:'rgba(255,255,255,0.4)',fontSize:12,pillPadX:4,pillPadY:2,priority:1,dirX:-1,dirY:1,leader:false,kind:'origin'});

    faces.forEach(([vertices,i])=>{
      ctx.fillStyle=colors[i]+'33';ctx.beginPath();ctx.moveTo(...p(vertices[0]));
      vertices.slice(1).forEach(v=>ctx.lineTo(...p(v)));ctx.closePath();ctx.fill();
      vertices.forEach((v,j)=>line(v,vertices[(j+1)%vertices.length],colors[i]+'A6',1.35));
    });
    (scene.lines||[]).forEach(([a,b,i,faded])=>{
      line(a,b,colors[i]+(faded?'AA':'FF'),faded?1.5:2,faded);
      if(!faded){const [x1,y1]=p(a),[x2,y2]=p(b);placer.addSegment(x1,y1,x2,y2,0.8);}
    });
    (scene.vectors||[]).forEach(([v,,i])=>drawProjections(v,colors[i]));
    (scene.vectors||[]).forEach(([v,label,i])=>{
      const [x,y]=p(v), [sx,sy]=p([0,0,0]), angle=Math.atan2(y-sy,x-sx);
      line([0,0,0],v,colors[i],3);
      placer.addSegment(sx,sy,x,y,1.6);
      placer.addPoint(x,y,9);
      if(Math.hypot(x-sx,y-sy)>7){
        ctx.fillStyle=colors[i];ctx.beginPath();ctx.moveTo(x,y);
        ctx.lineTo(x-12*Math.cos(angle-0.48),y-12*Math.sin(angle-0.48));
        ctx.lineTo(x-12*Math.cos(angle+0.48),y-12*Math.sin(angle+0.48));
        ctx.closePath();ctx.fill();
      }
      const coordTag=dimension===2?`${label}(${studyNum(v[0])}, ${studyNum(v[1])})`:`${label}(${studyNum(v[0])}, ${studyNum(v[1])}, ${studyNum(v[2]||0)})`;
      queueTag(v,coordTag,colors[i],{priority:2,dirX:x-sx||1,dirY:y-sy||-1,kind:'vector'});
    });
    (scene.points||[]).forEach(([q,label,i])=>{
      drawProjections(q,colors[i]);
      const [qx,qy]=p(q);
      placer.addPoint(qx,qy,9);
      ctx.fillStyle=colors[i];ctx.beginPath();ctx.arc(qx,qy,5,0,2*Math.PI);ctx.fill();
      const ptTag=dimension===2?`${label}(${studyNum(q[0])}, ${studyNum(q[1])})`:`${label}(${studyNum(q[0])}, ${studyNum(q[1])}, ${studyNum(q[2]||0)})`;
      queueTag(q,ptTag,colors[i],{priority:2,kind:'point'});
    });
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ox0,oy0,3.4,0,2*Math.PI);ctx.fill();
    placer.renderCanvas(ctx);
    ctx.restore();
  }
  function selectDimension(mode) {
    dimension=mode;
    buttons.forEach(button=>{
      const active=Number(button.dataset.studyDimension)===mode;
      button.setAttribute('aria-pressed',active);
      button.classList.toggle('active',active);
    });
    canvas.classList.toggle('can-rotate',true);
    render();
  }
  function reset() {
    inputs.forEach((input,i)=>{input.value=model.controls[i][5];});
    azimuth=-0.7;elevation=0.54;zoom=1;panX=0;panY=0;showGrid=true;showLabels=true;
    if(gridToggle)gridToggle.checked=true;
    if(labelToggle)labelToggle.checked=true;
    render();
  }
  inputs.forEach(input=>input.addEventListener('input',render));
  buttons.forEach(button=>button.addEventListener('click',()=>selectDimension(Number(button.dataset.studyDimension))));
  root.querySelector('[data-study-reset]')?.addEventListener('click',reset);
  root.querySelectorAll('[data-study-zoom]').forEach(btn=>btn.addEventListener('click',()=>{
    zoom=Math.max(0.45,Math.min(2.6,zoom*Number(btn.dataset.studyZoom)));
    render();
  }));
  gridToggle?.addEventListener('change',e=>{showGrid=e.target.checked;render();});
  labelToggle?.addEventListener('change',e=>{showLabels=e.target.checked;render();});

  canvas.addEventListener('pointerdown',event=>{
    if(!event.isPrimary || event.button!==0)return;
    grab=[event.clientX,event.clientY];canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!grab)return;
    const dx=event.clientX-grab[0], dy=event.clientY-grab[1];
    if(dimension===3){
      azimuth+=dx*0.012;
      elevation=Math.max(-1.3,Math.min(1.3,elevation+dy*0.012));
    }else{
      panX+=dx; panY+=dy;
    }
    grab=[event.clientX,event.clientY];render();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{grab=null;}));
  canvas.addEventListener('wheel',event=>{
    event.preventDefault();
    zoom=Math.max(0.45,Math.min(2.6,zoom*(event.deltaY<0?1.1:0.9)));
    render();
  },{passive:false});
  canvas.addEventListener('keydown',event=>{
    if(dimension!==3 || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();
    if(event.key==='ArrowLeft'||event.key==='ArrowRight')azimuth+=event.key==='ArrowLeft'?-0.12:0.12;
    else elevation=Math.max(-1.3,Math.min(1.3,elevation+(event.key==='ArrowUp'?0.12:-0.12)));
    render();
  });
  selectDimension(dimension);
}
