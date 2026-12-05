const spanBasis = {u:[1.2,.2,.48],v:[.15,1.15,.34]};
const addVectors = (u,v,k=1) => u.map((value,i)=>value+k*v[i]);
const multiplyVector = (matrix,vector) => matrix.map(row=>row.reduce((total,value,i)=>total+value*vector[i],0));
const determinant3 = ([a,b,c]) =>
 a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const format = value => String(Math.round(value*1000)/1000).replace('-', '−');
const tuple = values => '('+values.map(format).join(', ')+')';
const identity = [[1,0,0],[0,1,0],[0,0,1]];

function transformAt(mode,t,custom=identity){
 if(mode==='nhap')return identity.map((row,i)=>row.map((v,j)=>v+t*(custom[i][j]-v)));
 if(mode==='xoay'){
  const c=Math.cos(t*Math.PI/2),s=Math.sin(t*Math.PI/2);
  return [[c,-s,0],[s,c,0],[0,0,1]];
 }
 if(mode==='truot')return [[1,t,0],[0,1,0],[0,0,1]];
 if(mode==='chieu')return [[1,0,0],[0,1,0],[0,0,1-t]];
 return [[1+.55*t,0,0],[0,1+.1*t,0],[0,0,1-.2*t]];
}

function eliminated(input){
 const epsilon=1e-9;
 const rows=input.map(row=>row.slice());
 const steps=[];
 const push=(note,marked=[],pivot=null)=>steps.push({rows:rows.map(row=>row.slice()),note,marked,pivot});
 let rank=0,determinant=1;
 push('Bắt đầu từ ma trận A. Dò phần tử trụ từ cột trái sang phải.');
 for(let col=0;col<rows[0].length&&rank<rows.length;col++){
  let pivot=rank;
  for(let i=rank+1;i<rows.length;i++)if(Math.abs(rows[i][col])>Math.abs(rows[pivot][col]))pivot=i;
  if(Math.abs(rows[pivot][col])<epsilon)continue;
  if(pivot!==rank){
   [rows[rank],rows[pivot]]=[rows[pivot],rows[rank]];
   determinant*=-1;
   push('R'+(rank+1)+' ↔ R'+(pivot+1)+' · Đổi chỗ hai hàng, định thức đổi dấu.',[rank,pivot],[rank,col]);
  }
  const value=rows[rank][col];
  determinant*=value;
  push('Chọn phần tử trụ '+format(value)+' ở hàng '+(rank+1)+', cột '+(col+1)+'.',[rank],[rank,col]);
  for(let i=rank+1;i<rows.length;i++){
   const factor=rows[i][col]/value;
   if(Math.abs(rows[i][col])<epsilon)continue;
   rows[i]=rows[i].map((v,j)=>j===col?0:v-factor*rows[rank][j]);
   push('R'+(i+1)+' ← R'+(i+1)+' − ('+format(factor)+') × R'+(rank+1)+'. Phép cộng bội hàng giữ nguyên định thức.',[rank,i],[rank,col]);
  }
  rank++;
 }
 push('Dạng bậc thang có '+rank+' phần tử trụ. Hạng bằng số trụ. Định thức lấy tích đường chéo, có tính dấu của các lần đổi hàng.');
 return {steps,rank,det:rank===rows.length?determinant:0};
}
const gaussExample=[[2,1,0],[4,3,1],[0,1,2]];
function cellFields(rows,name,limit){
 return rows.flatMap((row,i)=>row.map((v,j)=>'<input name="'+name+i+j+'" aria-label="Hàng '+(i+1)+', cột '+(j+1)+'" type="number" required min="'+(-limit)+'" max="'+limit+'" step="any" value="'+v+'">')).join('');
}
function labControls(kind){
 const range=(id,text,min,max,value)=>'<label for="'+id+'">'+text+' <output id="'+id+'-out">'+format(value)+'</output></label><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step=".05" value="'+value+'" data-lab-range>';
 const modes=[['co','Co giãn'],['xoay','Xoay quanh z'],['truot','Trượt theo x'],['chieu','Chiếu xuống xy'],['nhap','Nhập ma trận']];
 return '<div class="card controls"><h2>Điều khiển mô phỏng</h2>'+
 (['vectors','matrix'].includes(kind)?'<div class="view-toggle" role="group" aria-label="Số chiều hiển thị">'+button('2D','data-lab-view="2" aria-pressed="false"','tab')+button('3D','data-lab-view="3" aria-pressed="true"','tab active')+'</div>':'')+
 (kind==='matrix'?field('Phép biến đổi',select('transform',modes,'co','data-transform'))+'<form id="custom-transform" hidden><div class="matrix-fields">'+cellFields(identity,'m',2)+'</div>'+button('Áp dụng ma trận','type="submit"','btn btn-secondary')+'</form>':'')+
 (kind==='plane'?range('a','Hệ số a',-1.5,1.5,.75)+range('b','Hệ số b',-1.5,1.5,.9)+'<label class="checkline"><input type="checkbox" data-dependent> Đặt v = 0,8u</label>':
 kind==='matrix'?range('amount','Tiến độ t',0,1,1):
 kind==='vectors'?range('amount','Hệ số k',-1.2,1.2,1):
 kind==='eigen'?range('amount','Trị riêng λ',-1.8,1.8,1.6):
 kind==='projection'?range('amount','Độ cao z',-2,2,1.55):
 kind==='det'?range('amount','Hệ số trục z',-1,1,1):'')+
 '<label class="checkline"><input type="checkbox" checked data-grid> Hiện lưới tọa độ</label>'+
 (['matrix','det'].includes(kind)?'<label class="checkline"><input type="checkbox" checked data-base> Hiện khối ban đầu</label>':'')+
 (kind==='gauss'?'':button('Chạy hoạt ảnh','data-lab-play','btn btn-primary lab-play','play'))+'</div>';
}
function liveMath(kind,view){
 const {amount=1,a=.75,b=.9,dependent=false,dimension=3,transformMode='co',custom=identity}=view;
 if(kind==='vectors'){
  const u=[2,1,1].slice(0,dimension),v=[-.5,1.1,1.8].slice(0,dimension);
  return '<span>Vectơ tổng</span><strong>u + '+(amount<0?'('+format(amount)+')':format(amount))+'v = '+tuple(addVectors(u,v,amount))+'</strong>';
 }
 if(kind==='matrix'){
  const current=transformAt(transformMode,amount,custom);
  const visible=current.slice(0,dimension).map(row=>row.slice(0,dimension));
  const result=multiplyVector(visible,Array(dimension).fill(1));
  const det=dimension===2?visible[0][0]*visible[1][1]-visible[0][1]*visible[1][0]:determinant3(visible);
  return '<span>Ma trận tại t = '+format(amount)+'</span><strong>A(t) = ['+visible.map(tuple).join(' ; ')+']</strong><small>A(t) · '+tuple(Array(dimension).fill(1))+' = '+tuple(result)+' · det A(t) = '+format(det)+'</small>';
 }
 if(kind==='plane'){
  const v=dependent?spanBasis.u.map(x=>x*.8):spanBasis.v;
  return '<span>Không gian sinh · dim = '+(dependent?1:2)+'</span><strong>au + bv = '+tuple(addVectors(spanBasis.u.map(u=>a*u),v,b))+'</strong><small>'+ (dependent?'Hai vectơ cùng phương, tổ hợp chạy trên một đường thẳng.':'Hai vectơ độc lập, tổ hợp chạy trên một mặt phẳng qua gốc.')+'</small>';
 }
 if(kind==='eigen')return '<span>Vectơ riêng</span><strong>A v = '+format(amount)+'v</strong><small>'+ (amount<0?'Ảnh ngược chiều v.':amount===0?'Ảnh là vectơ 0.':'Ảnh cùng chiều v.')+'</small>';
 if(kind==='projection')return '<span>Chiếu vuông góc lên xy</span><strong>'+tuple([1.05,1.15,amount])+' → (1.05, 1.15, 0)</strong><small>Khoảng cách đến mặt phẳng = '+format(Math.abs(amount))+'</small>';
 if(kind==='det')return '<span>Định thức đo hệ số đổi thể tích có dấu</span><strong>det(A) = '+format(amount)+' · V sau = '+format(8*Math.abs(amount))+'</strong><small>V ban đầu = 8. '+(amount===0?'Khối ép xuống mặt phẳng, thể tích bằng 0.':amount<0?'Chiều theo trục z bị đảo.':'Chiều theo trục z được giữ.')+'</small>';
 return '<span>Nghiệm chung</span><strong>P = (0, 0, 0)</strong><small>z = 0 · 5x − 9y = 0 · 27x + 34y = 0</small>';
}

function gaussPractice(){
 const result=state.gauss||eliminated(gaussExample);
 const i=state.gaussStep||0, frame=result.steps[i];
 const last=i===result.steps.length-1;
 return workspace(heading('LUYỆN TẬP','Máy tính ma trận từng bước','Nhập ma trận 3 × 3, theo dõi từng phép biến đổi hàng rồi đọc hạng và định thức.',button('Luyện nhân ma trận','data-mode-product','btn btn-secondary','matrix'))+
 '<div class="split-layout"><section class="card panel"><h2>Ma trận đầu vào</h2><form id="gauss-form"><div class="matrix-fields">'+cellFields(state.gaussInput||gaussExample,'g',99)+'</div><div class="toolbar">'+button('Khử Gauss','type="submit"','btn btn-primary','play')+button('Ma trận mẫu','type="button" data-gauss-reset')+'</div></form></section>'+
 '<section class="card panel gauss-result"><div class="section-head"><h2>Dạng bậc thang</h2>'+label('Bước '+i+' / '+(result.steps.length-1))+'</div><div class="matrix-fields matrix-result" aria-live="polite">'+frame.rows.flatMap((row,r)=>row.map((v,c)=>'<span class="'+(frame.pivot?.[0]===r&&frame.pivot[1]===c?'pivot':frame.marked.includes(r)?'marked':'')+'">'+format(v)+'</span>')).join('')+'</div><p class="gauss-note">'+frame.note+'</p><div class="toolbar">'+button('← Lùi bước','data-gauss-step="-1" '+(!i?'disabled':''))+button('Tiến bước →','data-gauss-step="1" '+(last?'disabled':''),'btn btn-primary')+'</div>'+(last?'<div class="feedback good">Hạng = '+result.rank+' · det(A) = '+format(result.det)+'</div>':'')+'</section></div>');
}

function updateLab(stage,delta){
 const view=diagrams.get(stage)?.(delta);
 if(!view)return;
 const math=app.querySelector('.live-math');
 if(math)math.innerHTML=liveMath(stage.dataset.diagram,view);
 for(const key of ['amount','a','b']){
  const field=app.querySelector('#'+key);
  if(field&&delta[key]!==undefined){field.value=view[key];document.querySelector('#'+key+'-out').textContent=format(view[key]);}
 }
}
function stopLab(){
 if(labMotion===null)return;
 cancelAnimationFrame(labMotion);
 labMotion=null;
 const b=app.querySelector('[data-lab-play]');
 if(b)b.innerHTML=icon('play',18)+'<span>Chạy hoạt ảnh</span>';
}
let labMotion=null;
function runLab(b,stage){
 if(labMotion!==null){stopLab();return;}
 const field=app.querySelector('#amount');
 const target=field?Number(field.value):Number(app.querySelector('#b').value);
 const key=field?'amount':'b';
 const fallback=['eigen','det'].includes(stage.dataset.diagram)?-1:1;
 const end=target===0?fallback:target;
 const start=stage.dataset.diagram==='det'?1:0;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){updateLab(stage,{[key]:target===start?end:start});return;}
 b.innerHTML=icon('pause',18)+'<span>Tạm dừng</span>';
 const begun=performance.now();
 function frame(now){
  const t=Math.min((now-begun)/1750,1);
  const eased=t*t*(3-2*t);
  updateLab(stage,{[key]:start+(end-start)*eased});
  if(t<1)labMotion=requestAnimationFrame(frame);
  else {labMotion=null;b.innerHTML=icon('play',18)+'<span>Chạy lại</span>';}
 }
 labMotion=requestAnimationFrame(frame);
}
