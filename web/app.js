const pages=[
 ['index','Trang chủ'],['courses','Bài giảng'],['vector-visual','Thực hành 3D'],
 ['lesson-view','Học bài'],['matrix-practice','Bài tập'],['exam-taking','Bài kiểm tra'],
 ['my-progress','Tiến độ'],['flashcards','Flashcard'],
 ['lesson-editor','Soạn bài giảng'],['assignment-manager','Quản lý bài tập'],
 ['grading','Chấm bài'],['class-stats','Thống kê lớp học'],
 ['admin-users','Người dùng'],['admin-courses','Nội dung'],['admin-dashboard','Tổng quan quản trị'],
 ...sharedPages
];
const modules = [
 ['Vectơ & hình học','Cộng vectơ, độ dài và tích vô hướng.','vectors','vector','2'],
 ['Ma trận & hệ phương trình','Biến đổi không gian và khử Gauss.','matrix','matrix','3'],
 ['Không gian vectơ','Không gian con, cơ sở và số chiều.','plane','cube','1'],
 ['Trị riêng & vectơ riêng','Tìm phương được giữ lại sau biến đổi.','eigen','target','1'],
 ['Trực giao & phép chiếu','Tìm hình chiếu và khoảng cách đến mặt phẳng.','projection','grid','1'],
];
const lessons = [
 {id:'vectors',unit:0,title:'Cộng vectơ trong không gian',desc:'Quan sát cách hai vectơ tạo thành một hình bình hành và vì sao đường chéo biểu diễn tổng của chúng.'},
 {id:'dot',demo:'projection',unit:0,title:'Tích vô hướng và góc',desc:'Liên hệ tích vô hướng với độ dài hình chiếu và góc giữa hai vectơ.'},
 {id:'matrix',unit:1,title:'Ma trận như một phép biến đổi',desc:'Thay đổi hệ số và quan sát một khối lập phương bị kéo giãn, xoay hoặc trượt trong không gian.'},
 {id:'gauss',unit:1,title:'Khử Gauss và nghiệm của hệ',desc:'Xoay góc nhìn để thấy một nghiệm được biểu diễn bằng giao điểm của ba mặt phẳng.'},
 {id:'det',unit:1,title:'Định thức và thể tích',desc:'Kéo hệ số theo trục z để xem thể tích, sự đổi chiều và trường hợp khối bị ép thành mặt phẳng.'},
 {id:'plane',unit:2,title:'Không gian sinh và cơ sở',desc:'Quan sát mặt phẳng được sinh bởi hai vectơ độc lập tuyến tính.'},
 {id:'eigen',unit:3,title:'Vectơ riêng và trị riêng',desc:'So sánh mũi tên gốc với mũi tên sau biến đổi để nhìn thấy một phương bất biến.'},
 {id:'projection',unit:4,title:'Chiếu vuông góc lên mặt phẳng',desc:'Nhìn từ các góc khác nhau để phân biệt vectơ gốc, hình chiếu và thành phần vuông góc.'}
];
const questions = [
 ['Trong ℝ³, (1, 2, 0) + (2, −1, 3) bằng bao nhiêu?',['(3, 1, 3)','(2, −2, 0)','(3, 3, 3)','(−1, 3, −3)'],0],
 ['Cho A = [[2, 0], [0, 3]]. Khi đó det(A) bằng bao nhiêu?',['5','3','6','2'],2],
 ['Hai vectơ khác 0 vuông góc khi nào?',['Chúng cùng phương','Tích vô hướng bằng 0','Tổng bằng 0','Độ dài bằng nhau'],1],
 ['Một mặt phẳng đi qua gốc trong ℝ³ có số chiều bằng bao nhiêu?',['3','1','0','2'],3],
 ['Nếu A v = 4v với v khác 0, trị riêng ứng với v là bao nhiêu?',['1','2','4','8'],2],
 ['Hình chiếu của (2, −3, 5) lên mặt phẳng xy là điểm nào?',['(2, −3, 0)','(0, 0, 5)','(2, 0, 5)','(0, −3, 5)'],0]
];
const flash = [
 ['Thế nào là hai vectơ độc lập tuyến tính?','Phương trình a u + b v = 0 chỉ có nghiệm a = b = 0. Hai vectơ khác 0 độc lập khi chúng khác phương.','Độc lập tuyến tính'],
 ['Vì sao ma trận vuông có định thức khác 0 thì khả nghịch?','Các cột độc lập tuyến tính, nên ánh xạ tương ứng là song ánh và có ma trận nghịch đảo.','Ma trận'],
 ['Số chiều của một không gian vectơ là gì?','Là số phần tử trong một cơ sở của không gian đó.','Không gian vectơ'],
 ['Khi nào v là vectơ riêng của A?','Khi v khác 0 và A v = λ v với một số λ.','Trị riêng'],
 ['Phép chiếu vuông góc có ý nghĩa gì?','Đưa một điểm về điểm gần nó nhất trên đường thẳng hoặc mặt phẳng chiếu.','Trực giao'],
 ['Hạng của ma trận là gì?','Là số chiều của không gian cột. Sau khử Gauss, hạng bằng số hàng khác 0 trong dạng bậc thang.','Hạng'],
 ['Khi nào một tập là không gian con?','Tập chứa vectơ 0 và đóng đối với phép cộng vectơ và phép nhân vô hướng.','Không gian con']
];
const app=document.querySelector('#app');
const standalone=document.body.hasAttribute('data-standalone');
const initialViewState=()=>({card:0,flipped:false,known:new Set(),practice:0,editorTab:0,lab3dGroup:'all',lab3dScenario:'single_vec'});
let state=initialViewState();
let viewOwner='';
const params=()=>new URLSearchParams(standalone?location.hash.split('?')[1]:location.search);
const named=(name)=>pages.find(page=>page[0]===name);
const href=(name,query='')=>(standalone?'#'+name:name+'.html')+(query?'?'+query:'');
const route=()=>named(standalone?(location.hash.slice(1).split('?')[0]||'index'):(location.pathname.split('/').pop().replace(/\.html$/,'')||'index'))||named('404');
let active=route();

function link(name,labelText,klass='btn btn-secondary',i='',query=''){
 return '<a class="'+klass+'" href="'+escapeHtml(href(name,query))+'" data-target="'+name+'">'+(i?icon(i,18):'')+'<span>'+labelText+'</span></a>';
}
function button(labelText,attr,klass='btn btn-secondary',i=''){
 return '<button class="'+klass+'" '+attr+'>'+(i?icon(i,18):'')+'<span>'+labelText+'</span></button>';
}
function label(text,kind='blue'){return '<span class="badge '+escapeHtml(kind??'neutral')+'">'+escapeHtml(text)+'</span>';}

// Role-specific horizontal top navigation (strictly separated & respects dynamic Permissions)
const navigationByRole={
 guest:[
  ['Trang chủ','index','','view_home'],
  ['Bài giảng','courses','','view_public_lessons','lesson-view'],
  ['Thực hành 3D','vector-visual','','use_3d_lab']
 ],
 student:[
  ['Tổng quan','index','','view_home'],
  ['Bài giảng','courses','','view_public_lessons','lesson-view'],
  ['Bài tập','matrix-practice','','do_exercises','exam-taking','flashcards'],
  ['Thực hành 3D','vector-visual','','use_3d_lab'],
  ['Tiến độ','my-progress','','do_exercises']
 ],
 teacher:[
  ['Tổng quan','index','','view_home'],
  ['Bài giảng','lesson-editor','','author_lessons','lesson-view','courses'],
  ['Quản lý bài tập','assignment-manager','','manage_assignments'],
  ['Chấm bài','grading','','grade_submissions'],
  ['Thống kê','class-stats','','view_class_stats']
 ],
 admin:[
  ['Tổng quan','admin-dashboard','','manage_system','index'],
  ['Tài khoản','admin-users','','manage_accounts'],
  ['Lớp học','admin-users','muc=lop-hoc','manage_classes'],
  ['Phân quyền','admin-users','muc=phan-quyen','edit_permissions'],
  ['Nội dung','admin-courses','','manage_system','lesson-editor','assignment-manager','lesson-view','courses'],
  ['Hệ thống','admin-dashboard','muc=he-thong','manage_system']
 ]
};

function brand(){
 const homePage=roleHome();
 return '<a class="brand" href="'+href(homePage)+'" aria-label="VectorSpace · Trang chính"><span class="brand-mark">'+icon('logo',24)+'</span><span>Vector<span class="brand-accent">Space</span></span></a>';
}

function themeMenu(){
 const symbol=document.documentElement.dataset.theme==='dark'?'moon':'sun';
 return '<details class="theme-switch header-menu"><summary class="icon-button" title="Giao diện" aria-label="Giao diện">'+icon(symbol,20)+'</summary><div class="pop-menu"><strong>Giao diện</strong>'+
  [['light','sun','Sáng'],['dark','moon','Tối'],['system','device','Theo thiết bị']].map(([value,mark,text])=>
   button(text,'type="button" data-theme-choice="'+value+'" aria-pressed="'+(saved('theme','system')===value)+'"','menu-option',mark)
  ).join('')+'</div></details>';
}

function accountMenu(){
 const account=currentAccount();
 const profile=profileData();
 const subInfo=currentRole()==='student'&&profile.studentCode
  ? escapeHtml(account.role)+' · '+escapeHtml(profile.studentCode)+' ('+escapeHtml(VSStore.classCodeOf(profile.classId))+')'
  : escapeHtml(account.role);
 return '<details class="account-switch header-menu"><summary class="btn btn-secondary account-trigger" title="Tài khoản" aria-label="Tài khoản">'+icon('people',18)+'<span>Tài khoản</span></summary>'+
  '<div class="pop-menu"><strong>'+escapeHtml(profile.name||account.name)+'</strong><small class="account-role">'+subInfo+'</small>'+
  link('profile','Hồ sơ cá nhân','menu-option','people')+link('settings','Cài đặt','menu-option','device')+
  button('Đăng xuất','type="button" data-logout','menu-option','right')+'</div></details>';
}

function previewBar(){
 if(previewRole===null)return '';
 return '<div class="preview-bar"><div class="wrap preview-inner"><span>'+icon('info',16)+'<strong>Xem thử · Dữ liệu mẫu</strong></span>'+
  '<label>Vai trò '+select('preview-role',Object.entries(roleNames),previewRole,'data-preview-role')+'</label>'+
  button('Thoát xem thử','type="button" data-exit-preview','btn btn-secondary compact')+'</div></div>';
}

function siteHeader(readingMeter=''){
 const role=currentRole();
 const section=params().get('muc');
 const subpage=(active[0]==='admin-users'&&(section==='phan-quyen'||section==='lop-hoc'))||(active[0]==='admin-dashboard'&&section==='he-thong');
 const activeQuery=subpage?'muc='+section:'';
 const rawItems=navigationByRole[role]||navigationByRole.guest;
 // Hide learning nav items if student has not completed profile
 const incompleteStudent=needsStudentProfileCompletion();
 const menu=incompleteStudent
  ? '<a href="'+href('profile','buoc=hoan-thien')+'" class="nav-link active" aria-current="page"><span>Hoàn thiện hồ sơ</span></a>'
  : rawItems.filter(([, , , permKey])=>!permKey||hasPerm(permKey,role)).map(([text,page,query='', , ...related])=>{
     const selected=(page===active[0]&&query===activeQuery)||(!query&&related.includes(active[0]));
     return '<a href="'+href(page,query)+'" class="nav-link'+(selected?' active':'')+'" data-nav-item="'+page+'?'+query+'"'+(selected?' aria-current="page"':'')+'><span>'+text+'</span></a>';
    }).join('');
 let personal=link('login','Đăng nhập','btn btn-secondary guest-login')+link('register','Đăng ký','btn btn-primary guest-register');
 if(role!=='guest'){
  const read=readNotifications();
  const hasUnread=notificationItems().some(([key])=>!read.has(key));
  const noticeLabel=hasUnread?'Thông báo chưa đọc':'Thông báo';
  personal='<a class="icon-button notification-trigger" title="'+noticeLabel+'" aria-label="'+noticeLabel+'" href="'+href('notifications')+'">'+icon('bell',20)+(hasUnread?'<i aria-hidden="true"></i>':'')+'</a>'+accountMenu();
 }
 return '<header class="site-header'+(readingMeter?' study-reading-header':'')+'"><div class="wrap topbar">'+brand()+
  '<button type="button" class="icon-button nav-toggle" title="Điều hướng" aria-label="Điều hướng" aria-expanded="false" aria-controls="main-navigation" data-navigation-toggle>'+icon('menu',20)+'</button>'+
  '<nav id="main-navigation" aria-label="Điều hướng chính" class="top-links">'+menu+'</nav>'+
  '<div class="top-actions">'+readingMeter+themeMenu()+personal+'</div></div>'+previewBar()+'</header>';
}
function footer(){
 return '<footer><div class="wrap footer-bar">'+brand()+'<span>Đại số tuyến tính · Nền tảng học tập tương tác 2D & 3D</span><div>'+
  link('courses','Bài giảng','plain-link')+link('vector-visual','Thực hành 3D','plain-link')+'</div></div></footer>';
}
function pillIcon(name,cls=''){return '<span class="tile-icon '+cls+'">'+icon(name,22)+'</span>';}
function crumbs(items){return '<div class="crumbs">'+items.map((el,i)=>(i?icon('right',13):'')+(Array.isArray(el)?link(el[0],el[1],'plain-link'):'<span>'+el+'</span>')).join('')+'</div>';}
function heading(kicker,title,desc,action=''){
 return '<div class="page-heading"><div><p class="eyebrow">'+kicker+'</p><h1>'+title+'</h1><p class="lede">'+desc+'</p></div>'+action+'</div>';
}
function subhead(title,action=''){return '<div class="section-head"><h2>'+title+'</h2>'+action+'</div>';}
function plot(kind,where='standard',opts={}){
 const {caption=demoNames[kind]||'Mô hình 3D',controls=true,dimension=3}=opts;
 const mini=where==='mini';
 const amount=opts.amount??({eigen:1.6,projection:1.55,det:.65}[kind]??1);
 const mode=opts.mode??'co';
 const title=escapeHtml(caption);
 return '<div class="plot '+where+'"><div class="plot-top"><span>'+icon('cube',17)+title+'</span><span class="plot-tag">'+dimension+'D</span></div>'+
  '<div class="plot-stage" data-diagram="'+kind+'" data-amount="'+amount+'" data-mode="'+mode+'" data-dimension="'+dimension+'"'+
  (mini?'':' tabindex="0" role="group" aria-label="'+title+'. Kéo hoặc dùng các phím mũi tên để xoay."')+'>'+
  diagramMarkup(kind,{amount,mini,transformMode:mode,dimension})+'</div>'+
  (controls?'<div class="plot-bottom"><span>'+icon('device',16)+' Kéo để xoay</span>'+button('Đặt lại','data-reset','plot-tool','reset')+'</div>':'')+'</div>';
}
function topicCards(){
 const ic=['vector','matrix','target','cube','bars'];
 return '<div class="topics">'+studyChapters.slice(0,5).map((raw,index)=>{
  const chapter=getMergedChapterById(raw);
  return '<article class="card topic-card">'+pillIcon(ic[index],'sky')+'<p class="small topic-chapter">Chương '+(index+1)+'</p><h3>'+studyEscape(chapter.title)+'</h3><p>'+studyEscape(chapter.description)+'</p>'+
  (index===0?link('lesson-view','Xem bài mẫu','plain-link','','bai='+chapter.id+'&mau=1'):link('courses','Xem trong lộ trình','plain-link','','bai='+chapter.id))+'</article>';
 }).join('')+'</div>';
}

function home(){
 const exerciseCount=studyChapters.reduce((total,chapter)=>total+chapter.questions.length,0);
 return siteHeader()+'<main><section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><p class="eyebrow hero-kicker">ĐẠI SỐ TUYẾN TÍNH TƯƠNG TÁC</p><h1>Đại số tuyến tính<br><span>trong không gian 2D & 3D</span></h1><p>Nền tảng chuyên biệt cho sinh viên CNTT & Trí tuệ nhân tạo với '+studyChapters.length+' bài giảng trực quan, '+exerciseCount+' bài tập trắc nghiệm và 24 mô hình thực hành 3D Oxyz.</p><div class="hero-actions">'+link('courses','Khám phá 13 bài giảng','btn btn-primary','courses')+link('vector-visual','Mở Thực hành 3D','btn btn-secondary','cube')+'</div></div><div class="hero-visual">'+plot('matrix','hero-plot',{controls:false})+'<div class="hero-visual-foot"><span><i></i> Khối sau biến đổi</span>'+button('Chạy mô phỏng','data-animate','btn btn-sim','play')+'</div></div></div></section><section class="wrap home-curriculum"><div class="section-head"><div><p class="eyebrow">LỘ TRÌNH HỌC</p><h2>Từ vectơ đến không gian & SVD</h2></div>'+link('courses','Xem toàn bộ 13 chương','btn btn-secondary','courses')+'</div>'+topicCards()+'</section><section class="wrap home-lab"><div class="lab-banner">'+pillIcon('target','mint')+'<div><h2>Hiểu bản chất hình học qua từng công thức</h2><p>Đăng ký tài khoản sinh viên, hoàn thiện Mã SV & Lớp học để học trọn bộ 13 bài giảng, luyện 130 bài tập và nộp bài tự luận PDF/ảnh.</p></div>'+link('register','Đăng ký học ngay','btn btn-primary','people')+'</div></section></main>'+footer();
}

function courses(){
 const role=currentRole();
 const requested=params().get('bai');
 const focused=studyChapters.findIndex(chapter=>chapter.id===requested);
 const exerciseCount=studyChapters.reduce((total,chapter)=>total+chapter.questions.length,0);
 const available=role==='student'?studyLastAvailable():studyChapters.length-1;
 const uid=studyUserId();
 const outline=studyChapters.map((raw,index)=>{
  const chapter=getMergedChapterById(raw);
  const sample=role==='guest'&&index===0;
  const locked=role==='student'&&index>available;
  const completed=role==='student'&&uid&&VSStore.isChapterCompleted(uid,raw.id);
  const reading=role==='student'&&uid?VSStore.getStudentReading(uid,raw.id):null;
  const action=sample?'Xem bài mẫu':role==='guest'?'Đăng nhập để học':locked?'🔒 Chưa mở (Cần hoàn thành Chương '+index+')':'Đọc bài giảng';
  return '<details class="card outline-row'+(locked?' is-locked-row':'')+'"'+(index===Math.max(0,focused)?' open':'')+'>'+
   '<summary>'+pillIcon('courses',completed?'mint':locked?'orange':'sky')+'<span><small>Chương '+(index+1)+' · '+chapter.questions.length+' câu trắc nghiệm'+(completed?' · ✓ Đã hoàn thành (20 phút & 100%)':locked?' · 🔒 Chưa mở':reading?(' · '+reading.percent+'% · '+studyTime(reading.milliseconds)+' / 20:00'):'')+(chapter.published===false?' · Đang ẩn':'')+
   '</small><b>'+studyEscape(chapter.title)+'</b></span>'+icon('down',20)+'</summary>'+
   '<div class="outline-inner"><p>'+studyEscape(chapter.description)+'</p><div class="toolbar inline-toolbar">'+
   (locked
    ? button('🔒 Chương đang khóa — Hoàn thành Chương '+(available+1)+' (20 phút & 100%)','type="button" disabled','btn btn-secondary compact','lock')
    : link('lesson-view',action,'btn btn-primary compact','play','bai='+chapter.id+(sample?'&mau=1':'')))+
   (role==='student'&&!locked?link('matrix-practice','Làm 10 câu trắc nghiệm','btn btn-secondary compact','matrix','chuong='+chapter.id):'')+
   ((role==='teacher'||role==='admin')?link('lesson-editor','Chỉnh sửa trực tiếp','btn btn-secondary compact','edit','sua='+chapter.id):'')+
   '</div></div></details>';
 }).join('');
 return siteHeader()+'<main class="wrap public-page">'+heading('LỘ TRÌNH ĐẠI SỐ TUYẾN TÍNH','13 Bài giảng Đại số tuyến tính','Mỗi chương yêu cầu hoàn thành đồng thời tối thiểu 20 phút học thực tế và 100% nội dung bài giảng để mở khóa chương tiếp theo.')+
  '<div class="inline-meta course-stats">'+label(studyChapters.length+' bài giảng')+label(exerciseCount+' bài tập trắc nghiệm','neutral')+label('24 mô hình 3D tương tác','green')+'</div>'+
  '<section class="study-outline">'+subhead('Nội dung 13 chương học')+outline+'</section></main>'+footer();
}

const galleryEntries=[
 ['vectors','Vectơ','Hai vectơ và tổng của chúng trong không gian.'],
 ['matrix','Ma trận','Khối lập phương trước và sau biến đổi.'],
 ['plane','Không gian','Mặt phẳng sinh bởi hai vectơ độc lập.'],
 ['gauss','Ma trận','Nghiệm chung của ba phương trình.'],
 ['eigen','Không gian','Một phương giữ nguyên qua phép biến đổi.'],
 ['projection','Không gian','Chiếu vectơ lên mặt phẳng tọa độ.'],
 ['det','Ma trận','Thể tích thay đổi khi một chiều bị thu hẹp.']
];

function galleryDetails(kind){
 const entry=galleryEntries.find(([id])=>id===kind);
 if(!entry)return null;
 const custom=saved('gallery-details',{})[kind];
 return {title:custom?.title||demoNames[kind],description:custom?.description||entry[2]};
}

function gallery(){
 const reqScenario=params().get('mo-hinh');
 if(reqScenario&&VSLab3D.SCENARIOS.some(s=>s.id===reqScenario))state.lab3dScenario=reqScenario;
 return siteHeader()+'<main class="wrap public-page">'+
  heading('THỰC HÀNH KHÔNG GIAN 3D','Phòng Lab 3D Đại số tuyến tính','24 mô hình không gian Oxyz tương tác theo 4 nhóm: Vectơ không gian, Hình học không gian, Biến đổi tuyến tính và Các trường hợp khó.')+
  VSLab3D.renderWorkspace(state.lab3dScenario||'single_vec',state.lab3dGroup||'all')+
  '</main>'+footer();
}

function workspace(body,readingMeter=''){
 const practice=['matrix-practice','exam-taking','flashcards'].includes(active[0]);
 return siteHeader(readingMeter)+'<main class="wrap work-main">'+(practice?practiceLinks():'')+body+'</main>'+footer();
}

function practiceLinks(){
 const muc=params().get('muc');
 const isHw=active[0]==='matrix-practice'&&(muc==='bai-tap-ve-nha'||muc==='da-giao');
 const routes=[
  ['matrix-practice','1. Trắc nghiệm cuối chương','',active[0]==='matrix-practice'&&!isHw],
  ['matrix-practice','2. Bài tập về nhà (PDF/Ảnh)','muc=bai-tap-ve-nha',isHw],
  ['exam-taking','3. Bài kiểm tra tự luận (PDF/Ảnh)','',active[0]==='exam-taking'],
  ['flashcards','Flashcard ôn nhanh','',active[0]==='flashcards'],
  ['my-progress','Tiến độ & Điểm số','',false]
 ];
 return '<nav class="local-links" aria-label="Phân loại bài tập sinh viên">'+routes.map(([id,text,query,selected])=>
  '<a class="local-link" href="'+href(id,query)+'"'+(selected?' aria-current="page"':'')+'>'+text+'</a>'
 ).join('')+'</nav>';
}

const exercises=[
 {text:'Tính tích A B bằng cách nhân từng hàng của A với từng cột của B.',name:'Nhân hai ma trận 2 × 2',a:[1,2,0,1],b:[2,1,3,0],out:[8,1,3,0],steps:['c₁₁ = 1·2 + 2·3 = 8','c₁₂ = 1·1 + 2·0 = 1','c₂₁ = 0·2 + 1·3 = 3','c₂₂ = 0·1 + 1·0 = 0']},
 {text:'Tính tích A B và so sánh kết quả với bài trước.',name:'Nhân với ma trận chéo',a:[2,0,0,3],b:[2,1,3,0],out:[4,2,9,0],steps:['c₁₁ = 2·2 + 0·3 = 4','c₁₂ = 2·1 + 0·0 = 2','c₂₁ = 0·2 + 3·3 = 9','c₂₂ = 0·1 + 3·0 = 0']},
 {text:'Dự đoán kết quả rồi kiểm tra bằng phép nhân.',name:'Nhân với ma trận đơn vị',a:[1,0,0,1],b:[4,-1,7,2],out:[4,-1,7,2],steps:['Hàng 1 của I chọn hàng 1 của B.','Hàng 2 của I chọn hàng 2 của B.','Kết quả của I B là B.']}
];
function matrix(values){return '<span class="mat">'+values.map(x=>'<span>'+x+'</span>').join('')+'</span>';}

function practice(){
 const muc=params().get('muc');
 if(muc==='bai-tap-ve-nha'||muc==='da-giao')return VSFeatures.renderStudentHomework();
 const mode=params().get('che-do');
 if(mode==='gauss')return gaussPractice();
 if(mode!=='nhan')return studyPractice();
 const ex=exercises[state.practice];
 return workspace(heading('LUYỆN TẬP','Luyện nhân ma trận 2 × 2','Điền từng ô kết quả và mở lời giải từng bước để đối chiếu.',link('matrix-practice','Máy tính khử Gauss','btn btn-secondary','matrix','che-do=gauss'))+'<div class="split-layout"><section class="card panel exercise"><div class="inline-meta">'+label('Bài '+(state.practice+1)+' / '+exercises.length)+label('Nhập kết quả','neutral')+'</div><h2>'+ex.name+'</h2><p>'+ex.text+'</p><div class="math-row"><span>A =</span>'+matrix(ex.a)+'<span>B =</span>'+matrix(ex.b)+'</div><form id="practice-form"><h3>Kết quả của bạn</h3><div class="math-row answer-row"><span>A B =</span><span class="mat">'+ex.out.map((_,i)=>'<input aria-label="Hàng '+(Math.floor(i/2)+1)+', cột '+(i%2+1)+'" type="number" required step="any" placeholder="?" name="c'+i+'">').join('')+'</span></div><div id="practice-feedback" class="feedback" aria-live="polite" hidden></div><div class="toolbar">'+button('Kiểm tra đáp án','type="submit"','btn btn-primary','check')+button('Bài kế tiếp','type="button" data-next-practice')+'</div></form><details class="solution"><summary>Xem lời giải từng bước</summary><ol>'+ex.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></details></section><div class="card panel context-card">'+pillIcon('matrix','sky')+'<h2>Cách đọc một ô</h2><p>Ô cᵢⱼ lấy hàng i của A nhân vô hướng với cột j của B.</p><div class="formula">cᵢⱼ = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ</div>'+link('matrix-practice','← Về trắc nghiệm cuối chương','plain-link')+'</div></div>');
}

function exam(){
 return VSFeatures.renderStudentExams();
}

function metrics(items,cls=''){return '<div class="metrics'+(cls?' '+cls:'')+'">'+items.map(([name,value,detail,i])=>'<div class="card metric">'+pillIcon(i||'bars','sky')+'<span>'+escapeHtml(name)+'</span><b>'+escapeHtml(value)+'</b><small>'+escapeHtml(detail)+'</small></div>').join('')+'</div>';}
function table(headers,rows,cls=''){return '<div class="table-scroll"><table class="data-table '+cls+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((d,i)=>i===0?'<th scope="row">'+d+'</th>':'<td>'+d+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}

function formatScoreDate(iso){
 if(!iso)return '—';
 const dt=new Date(iso);
 return Number.isNaN(dt.getTime())?String(iso):dt.toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
}

function getStudentScoreItems(kind,account){
 const catalog=kind==='exam'?VSStore.getExams():VSStore.getHomeworks();
 const grades=VSStore.getGrades();
 const subs=VSStore.getSubmissions().filter(s=>s.studentId===account.id&&s.kind===kind);
 const subMap=new Map(subs.map(s=>[s.targetId,s]));
 const assigned=catalog.filter(item=>VSStore.isAssignedToStudent(item,account.id));
 const seen=new Set();
 const combined=[];

 assigned.forEach(item=>{
  seen.add(item.id);
  combined.push({item,sub:subMap.get(item.id)||null});
 });
 subs.forEach(sub=>{
  if(seen.has(sub.targetId))return;
  seen.add(sub.targetId);
  const item=catalog.find(x=>x.id===sub.targetId)||null;
  combined.push({item,sub});
 });

 return combined.map(({item,sub})=>{
  const grade=sub?grades[sub.id]||null:null;
  const maxScore=grade?.maxScore||item?.maxScore||10;
  let status='Chưa nộp',tone='neutral',scoreText='—',timeText=item?.dueDate?('Hạn: '+formatScoreDate(item.dueDate)):'—';
  if(grade){
   status='Đã chấm';
   tone='green';
   scoreText=grade.score+' / '+maxScore;
   timeText=formatScoreDate(grade.gradedAt||sub?.submittedAt);
  }else if(sub){
   status='Chưa chấm';
   tone='orange';
   scoreText='Chưa chấm';
   timeText=formatScoreDate(sub.submittedAt);
  }
  return {
   id:item?.id||sub?.targetId||'',
   title:item?.title||sub?.targetId||'Bài tự luận',
   sub,grade,status,tone,scoreText,timeText,
   comment:grade?.comment||''
  };
 });
}

function scoreCardSummary(items,emptyLabel){
 if(!items.length)return emptyLabel;
 const graded=items.filter(x=>x.grade).length;
 const pending=items.filter(x=>x.sub&&!x.grade).length;
 const unsubmitted=items.filter(x=>!x.sub).length;
 if(graded&&pending)return graded+' bài đã chấm · '+pending+' chờ chấm';
 if(graded)return graded+' / '+items.length+' bài đã có điểm';
 if(pending)return pending+' bài đã nộp · Đang chờ chấm';
 return unsubmitted+' bài được giao · Chưa có bài chấm';
}

function openScoreDetailDialog(kind){
 const account=currentAccount();
 if(!account||currentRole()!=='student')return;
 const isExam=kind==='exam';
 const title=isExam?'Điểm bài kiểm tra':'Điểm bài tập về nhà';
 const emptyGraded=isExam?'Chưa có bài kiểm tra được chấm':'Chưa có bài tập được chấm';
 const items=getStudentScoreItems(kind,account);
 const gradedCount=items.filter(x=>x.grade).length;
 const rows=items.map(it=>[
  escapeHtml(it.title),
  label(it.status,it.tone),
  it.grade?'<strong>'+escapeHtml(it.scoreText)+'</strong>':'<span class="small">'+escapeHtml(it.scoreText)+'</span>',
  '<span class="small">'+escapeHtml(it.timeText)+'</span>',
  escapeHtml(it.comment||'—')
 ]);
 const bodyHtml=items.length
  ? ((gradedCount===0?'<p class="score-empty-note">'+emptyGraded+'. Danh sách các bài hiện có của bạn:</p>':'')+
     table(['Tên bài','Trạng thái','Điểm','Thời gian','Nhận xét GV'],rows))
  : '<div class="empty">'+pillIcon(isExam?'checkCircle':'exam','sky')+'<p>'+emptyGraded+'.</p></div>';
 const targetLink=isExam
  ? link('exam-taking','Mở trang Bài kiểm tra','btn btn-secondary','exam')
  : link('matrix-practice','Mở trang Bài tập về nhà','btn btn-secondary','exam','muc=bai-tap-ve-nha');

 openDialog(
  '<h2>'+title+'</h2>'+
  '<p>Danh sách điểm thực tế từng bài của sinh viên <strong>'+escapeHtml(profileData().name||account.name)+'</strong>.</p>'+
  '<div class="score-detail-body">'+bodyHtml+'</div>'+
  '<div class="toolbar">'+targetLink+button('Đóng','type="button" data-close-dialog','btn btn-primary')+'</div>',
  {wide:true}
 );
}

function progress(){
 const account=currentAccount();
 const a=VSStore.computeStudentAnalytics(account,studyChapters);
 const homeworks=VSStore.getHomeworks();
 const exams=VSStore.getExams();
 const hwItems=getStudentScoreItems('homework',account);
 const examItems=getStudentScoreItems('exam',account);

 const chapterRows=a.chapterDetails.map((d,idx)=>{
  const statusText=d.readDone?'Đã hoàn thành':(d.percent>0||d.milliseconds>0||d.quizAttempted)?'Đang học':'Chưa bắt đầu';
  const statusTone=d.readDone?'green':statusText==='Đang học'?'blue':'neutral';
  return [
   link('lesson-view','Chương '+String(idx+1).padStart(2,'0')+': '+studyEscape(d.title),'plain-link','','bai='+d.chapterId),
   '<div class="progress-bar-cell"><progress max="100" value="'+d.percent+'"></progress><span>'+d.percent+'% · '+studyTime(d.milliseconds)+'</span></div>',
   d.quizAttempted?(d.quizBest+' / '+d.quizTotal+' ('+d.quizScore10+'/10)'):'<span class="small">Chưa làm</span>',
   label(statusText,statusTone)
  ];
 });

 const subRows=a.submissions.map(s=>{
  const item=(s.kind==='exam'?exams:homeworks).find(x=>x.id===s.targetId);
  const g=a.grades[s.id];
  const maxScore=g?.maxScore||item?.maxScore||10;
  return [
   '<div><strong>'+escapeHtml(item?.title||s.targetId)+'</strong><div class="small">'+escapeHtml(formatScoreDate(s.submittedAt))+' · '+(s.imageMeta?.length||0)+' ảnh</div></div>',
   label(s.kind==='exam'?'Bài kiểm tra':'BTVN','neutral'),
   g?label(g.score+' / '+maxScore,'green'):label('Chưa chấm','orange'),
   escapeHtml(g?.comment||'—')
  ];
 });

 return workspace(
  heading('KẾT QUẢ HỌC TẬP THỰC TẾ','Tiến độ học tập',
   'Sinh viên: '+escapeHtml(profileData().name||account.name)+' · Mã SV: '+escapeHtml(a.studentCode)+' · Lớp: '+escapeHtml(a.classCode),
   link('courses','Mở lộ trình 13 bài giảng','btn btn-primary','courses'))+
  '<div class="progress-two-col">'+
   '<section class="card panel progress-left-col">'+
    '<div class="panel-head-inline"><div><h2>Tiến độ học tập 13 chương</h2><p class="small">Hoàn thành bài giảng khi đọc đủ 100% nội dung và tối thiểu 20 phút học chủ động.</p></div></div>'+
    table(['Bài giảng','Mức độ đọc & Thời gian','Trắc nghiệm','Trạng thái'],chapterRows)+
   '</section>'+
   '<div class="progress-right-col">'+
    '<button type="button" class="card score-action-card" data-open-score-detail="homework">'+
     '<span class="score-action-main">'+
      pillIcon('exam','sky')+
      '<span class="score-action-text"><strong>Điểm bài tập về nhà</strong><small>'+escapeHtml(scoreCardSummary(hwItems,'Chưa có bài tập được chấm'))+'</small></span>'+
     '</span>'+
     '<span class="score-action-cta"><span>Xem điểm từng bài</span>'+icon('right',16)+'</span>'+
    '</button>'+
    '<button type="button" class="card score-action-card" data-open-score-detail="exam">'+
     '<span class="score-action-main">'+
      pillIcon('checkCircle','sky')+
      '<span class="score-action-text"><strong>Điểm bài kiểm tra</strong><small>'+escapeHtml(scoreCardSummary(examItems,'Chưa có bài kiểm tra được chấm'))+'</small></span>'+
     '</span>'+
     '<span class="score-action-cta"><span>Xem điểm từng bài</span>'+icon('right',16)+'</span>'+
    '</button>'+
    '<section class="card panel progress-history-panel"><h2>Lịch sử nộp bài</h2>'+
     (subRows.length
      ? table(['Tên bài & Thời gian','Loại','Điểm / Trạng thái','Nhận xét GV'],subRows)
      : '<div class="empty">'+pillIcon('exam','sky')+'<p>Bạn chưa nộp bài tập về nhà hoặc bài kiểm tra nào.</p><div class="toolbar">'+link('matrix-practice','Xem BTVN','btn btn-secondary','','muc=bai-tap-ve-nha')+link('exam-taking','Xem Bài kiểm tra','btn btn-secondary')+'</div></div>')+
    '</section>'+
   '</div>'+
  '</div>'
 );
}

function flashQuiz(){
 const [q,opts,correct]=questions[3];
 const chosen=state.flashQuiz;
 return '<section class="card panel quick-check"><h2>Kiểm tra nhanh</h2><p>'+q+'</p><div class="toolbar">'+opts.map((option,i)=>button(option,'data-flash-answer="'+i+'" aria-pressed="'+(i===chosen)+'"','btn '+(i===chosen?'btn-primary':'btn-secondary'))).join('')+'</div>'+(chosen===undefined?'':'<p class="feedback '+(chosen===correct?'good':'')+'" role="status">'+(chosen===correct?'Đúng. Một mặt phẳng qua gốc có cơ sở gồm hai vectơ độc lập.':'Thử lại. Đếm số vectơ độc lập cần dùng để sinh cả mặt phẳng.')+'</p>')+'</section>';
}
function flashcards(){
 const [q,a,t]=flash[state.card];
 return workspace(heading('ÔN TẬP NHANH','Flashcard','Tự trả lời trong đầu, sau đó lật thẻ để kiểm tra.',label(state.known.size+' / '+flash.length+' thẻ đã nhớ','green'))+'<div class="flash-shell"><div class="flash-progress"><span>Thẻ '+(state.card+1)+' / '+flash.length+'</span><progress max="'+flash.length+'" value="'+(state.card+1)+'"></progress></div><button type="button" class="card flash-card" data-flip aria-label="Lật thẻ" aria-pressed="'+state.flipped+'"><span class="badge blue">'+t+'</span><strong>'+ (state.flipped?a:q)+'</strong><span class="flash-hint">'+icon('reset',18)+' '+(state.flipped?'Quay lại câu hỏi':'Bấm để lật thẻ')+'</span></button><div class="toolbar flash-nav">'+button('Thẻ trước','data-flash-step="-1"','btn btn-secondary','left')+button('Đã nhớ','data-known','btn btn-primary','check')+button('Thẻ sau','data-flash-step="1"','btn btn-secondary','right')+'</div>'+flashQuiz()+'</div>');
}

const initialCourses=[{title:'Đại số tuyến tính trực quan',status:'Đang mở',chapters:modules.map(m=>m[0])},{title:'Ôn tập Đại số tuyến tính',status:'Bản nháp',chapters:['Vectơ và ma trận','Không gian vectơ','Trực giao']}];
const escapeHtml = str=>String(str??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const displayDate=iso=>iso?iso.split('-').reverse().join('/'):'Chưa đặt';
const input=(name,placeholder,value='',type='text',extra='')=>'<input name="'+name+'" type="'+type+'" placeholder="'+placeholder+'" value="'+escapeHtml(value)+'" '+extra+'>';
const select=(name,values,selected,extra='')=>'<select name="'+name+'" '+extra+'>'+values.map(([val,t])=>'<option value="'+escapeHtml(val)+'"'+(val===selected?' selected':'')+'>'+escapeHtml(t)+'</option>').join('')+'</select>';
const field=(caption,control)=>'<label class="field"><span>'+caption+'</span>'+control+'</label>';
function rowActions(type,index){
 return '<div class="row-actions">'+button('Chỉnh sửa','data-edit="'+type+':'+index+'"','text-button')+
  button(type==='users'?'Vô hiệu hóa':'Lưu trữ','data-archive="'+type+':'+index+'"','text-button danger')+'</div>';
}

function editor(){ return VSFeatures.renderTeacherEditor(); }
function assignments(){ return VSFeatures.renderTeacherAssignments(); }
function grading(){ return VSFeatures.renderTeacherGrading(); }
function classStats(){ return VSFeatures.renderTeacherStats(); }
function users(){ return VSFeatures.renderAdminUsersHub(); }

function adminCourses(){
 const models=params().get('muc')==='mo-hinh';
 const library=params().get('muc')==='bo-hoc-lieu';
 const nav='<nav class="local-links" aria-label="Quản lý nội dung">'+
  link('admin-courses','Tổng quan học liệu','local-link'+(!models&&!library?' active':''))+
  link('admin-courses','Mô phỏng 3D','local-link'+(models?' active':''),'','muc=mo-hinh')+
  link('admin-courses','Bộ học liệu','local-link'+(library?' active':''),'','muc=bo-hoc-lieu')+'</nav>';
 let body;
 if(models){
  body='<section class="card panel"><h2>24 Mô hình thực hành 3D</h2>'+table(['Mô hình','Nhóm','Mô tả','Thao tác'],VSLab3D.SCENARIOS.map(s=>[
   '<b>'+escapeHtml(s.title)+'</b>',
   label(VSLab3D.GROUPS.find(g=>g.id===s.group)?.label||s.group,'neutral'),
   escapeHtml(s.short),
   link('vector-visual','Mở mô hình →','text-button','','mo-hinh='+s.id)
  ]))+'</section>';
 }else if(library){
  const list=saved('courses',initialCourses);
  const current=Math.min(state.course||0,Math.max(0,list.length-1));
  const collection=list[current];
  body='<div class="split-layout"><section class="card panel"><div class="section-head"><h2>Bộ học liệu</h2>'+
   button('Tạo bộ học liệu','data-edit="courses:-1"','btn btn-secondary','plus')+'</div>'+
   table(['Tên','Trạng thái','Thao tác'],list.map((record,index)=>[
    button(escapeHtml(record.title),'data-course="'+index+'" aria-pressed="'+(index===current)+'"','text-button'),
    label(record.status,record.status==='Đang mở'?'green':'neutral'),rowActions('courses',index)
   ]))+'</section><section class="card panel"><h2>Thứ tự mục</h2>'+
   (collection?'<p>'+escapeHtml(collection.title)+'</p><ol class="chapter-order">'+collection.chapters.map((chapter,index)=>
    '<li><b>'+escapeHtml(chapter)+'</b><div>'+
    button('Lên','data-reorder="'+current+':'+index+':-1" '+(index===0?'disabled':''),'btn btn-secondary compact')+
    button('Xuống','data-reorder="'+current+':'+index+':1" '+(index===collection.chapters.length-1?'disabled':''),'btn btn-secondary compact')+'</div></li>'
   ).join('')+'</ol>':'<p>Chưa có bộ học liệu.</p>')+'</section></div>';
 }else{
  body=metrics([
   ['Bài giảng chính thức',studyChapters.length,'13 chương Đại số tuyến tính','courses'],
   ['Bài tập trắc nghiệm',studyChapters.reduce((total,chapter)=>total+chapter.questions.length,0),'10 câu / chương','matrix'],
   ['Bài tập về nhà PDF',VSStore.getHomeworks().length,'Thuộc quyền Giảng viên','exam'],
   ['Bài kiểm tra PDF',VSStore.getExams().length,'Thuộc quyền Giảng viên','checkCircle']
  ])+'<div class="alert-banner info"><strong>Phân tách quyền hạn:</strong> Quản trị viên chỉ theo dõi thống kê tổng quan, quản lý cấu trúc bộ học liệu và mô phỏng 3D. Các quyền soạn/sửa bài giảng, chỉnh sửa/xóa bài tập, chấm điểm và thống kê lớp thuộc độc quyền của <b>Giảng viên</b>.</div>'+
   '<div class="split-layout"><section class="card panel"><h2>Lộ trình & Bộ học liệu</h2><p class="small">Xem danh sách bài giảng công khai hoặc quản lý cấu trúc bộ học liệu tổng quan.</p><div class="toolbar">'+
   link('admin-courses','Quản lý bộ học liệu','btn btn-primary','grid','muc=bo-hoc-lieu')+link('courses','Xem lộ trình 13 chương')+'</div></section>'+
   '<section class="card panel"><h2>Mô phỏng 3D & Học liệu</h2><p class="small">Theo dõi trạng thái 24 mô hình Oxyz và tổng quan bài tập hệ thống (chỉ đọc).</p><div class="toolbar">'+
   link('admin-courses','Xem mô phỏng 3D','btn btn-secondary','cube','muc=mo-phong')+link('vector-visual','Mở Phòng Lab 3D')+'</div></section></div>';
 }
 return workspace(heading('QUẢN TRỊ NỘI DUNG','Nội dung học tập','Quản lý 13 bài giảng, 130 bài tập trắc nghiệm, bài tự luận PDF và 24 mô hình 3D.')+nav+body);
}

function activityPanel(limit){
 const items=saved('activity',[]).slice(0,limit);
 return '<section class="card panel"><h2>Nhật ký hoạt động</h2>'+
  (items.length?table(['Thời gian','Tài khoản','Hoạt động'],items.map(entry=>[
   escapeHtml(new Date(entry.date).toLocaleString('vi-VN')),escapeHtml(entry.actor),escapeHtml(entry.message)
  ])):'<p>Chưa có hoạt động được ghi nhận.</p>')+'</section>';
}

function adminDashboard(){
 const system=params().get('muc')==='he-thong';
 if(system){
  const settings=systemSettings();
  const configuration='<section class="card panel"><h2>Cấu hình hệ thống</h2>'+
   '<p>Dữ liệu học liệu, hồ sơ, lớp học, phân quyền được duy trì trong LocalStorage và file PDF/ảnh lưu trong IndexedDB của trình duyệt.</p>'+
   '<form id="settings-form">'+field('Tên hiển thị',input('name','Tên hệ thống',settings.name,'text','required maxlength="70"'))+
   '<label class="checkline"><input type="checkbox" name="registration" '+(settings.registration?'checked':'')+'> Cho phép sinh viên tự đăng ký tài khoản</label>'+
   '<div class="toolbar">'+button('Lưu cấu hình','type="submit"','btn btn-primary','check')+'</div></form></section>';
  return workspace(heading('QUẢN TRỊ','Hệ thống','Cấu hình nền tảng và nhật ký hoạt động.')+'<div class="split-layout">'+configuration+activityPanel(30)+'</div>');
 }
 const list=accounts();
 const classes=VSStore.getClasses();
 return workspace(heading('QUẢN TRỊ','Tổng quan quản trị','Theo dõi tài khoản, lớp học và bảng phân quyền hệ thống.',
  '<div class="toolbar inline-toolbar">'+link('admin-users','Quản lý tài khoản','btn btn-primary','people')+link('admin-users','Quản lý lớp','btn btn-secondary','','muc=lop-hoc')+'</div>')+
  metrics([
   ['Tài khoản',list.length,list.filter(user=>user.status==='Chờ duyệt').length+' yêu cầu chờ duyệt','people'],
   ['Lớp học chuẩn',classes.length,list.filter(user=>user.role===roleNames.student).length+' sinh viên','grid']
  ],'metrics-2')+activityPanel(8));
}

function studentOverview(){
 const account=currentAccount();
 const a=VSStore.computeStudentAnalytics(account,studyChapters);
 const assignedHws=VSStore.getHomeworks().filter(hw=>VSStore.isAssignedToStudent(hw,account.id));
 const assignedExams=VSStore.getExams().filter(ex=>VSStore.isAssignedToStudent(ex,account.id));
 const notes=notificationItems().slice(0,4);

 return workspace(
  heading('KHÔNG GIAN HỌC TẬP SINH VIÊN','Xin chào, '+escapeHtml(profileData().name||account.name),
   'Mã sinh viên: '+escapeHtml(a.studentCode)+' · Lớp: '+escapeHtml(a.classCode)+' – '+escapeHtml(a.className))+
  '<div class="split-layout">'+
   '<section class="card panel"><h2>Bài tập về nhà được giao ('+assignedHws.length+')</h2>'+
    (assignedHws.length
     ? '<ul class="overview-list">'+assignedHws.map(hw=>{
        const sub=VSStore.findSubmission('homework',hw.id,account.id);
        const g=sub?VSStore.getGrades()[sub.id]:null;
        return '<li><div><b>'+escapeHtml(hw.title)+'</b><small>Hạn nộp: '+escapeHtml(hw.dueDate?new Date(hw.dueDate).toLocaleString('vi-VN'):'Chưa đặt')+'</small></div>'+
         label(g?('Đã chấm: '+g.score+'/'+(g.maxScore||10)):sub?'Đã nộp':'Chưa nộp',g?'green':sub?'blue':'orange')+'</li>';
       }).join('')+'</ul>'+link('matrix-practice','Mở danh sách Bài tập về nhà →','plain-link','','muc=bai-tap-ve-nha')
     : '<p class="small">Hiện chưa có bài tập về nhà nào được giao.</p>')+
    '<h2 class="section-heading-spaced">Bài kiểm tra sắp tới ('+assignedExams.length+')</h2>'+
    (assignedExams.length
     ? '<ul class="overview-list">'+assignedExams.map(ex=>{
        const sub=VSStore.findSubmission('exam',ex.id,account.id);
        const g=sub?VSStore.getGrades()[sub.id]:null;
        return '<li><div><b>'+escapeHtml(ex.title)+'</b><small>Hạn nộp: '+escapeHtml(ex.dueDate?new Date(ex.dueDate).toLocaleString('vi-VN'):'Chưa đặt')+'</small></div>'+
         label(g?('Điểm: '+g.score+'/'+(g.maxScore||10)):sub?'Đã nộp':'Sắp tới / Đang mở',g?'green':sub?'blue':'orange')+'</li>';
       }).join('')+'</ul>'+link('exam-taking','Mở trang Bài kiểm tra tự luận →','plain-link')
     : '<p class="small">Chưa có lịch bài kiểm tra sắp tới.</p>')+
   '</section>'+
   '<section class="card panel"><h2>Thông báo từ giảng viên</h2>'+
    (notes.length
     ? '<ul class="overview-list">'+notes.map(([,title,msg,page,query])=>
        '<li><div><b>'+escapeHtml(title)+'</b><small>'+escapeHtml(msg)+'</small></div>'+link(page,'Xem','text-button','',query)+'</li>'
       ).join('')+'</ul>'+link('notifications','Xem tất cả thông báo →','plain-link')
     : '<p class="small">Chưa có thông báo mới từ giảng viên.</p>')+
    '<div class="toolbar toolbar-spaced">'+
     link('matrix-practice','Luyện trắc nghiệm 13 chương','btn btn-secondary','matrix')+
     link('vector-visual','Mở Thực hành 3D','btn btn-secondary','cube')+
    '</div></section>'+
  '</div>'
 );
}

function teacherOverview(){
 const subs=VSStore.getSubmissions();
 const grades=VSStore.getGrades();
 const pending=subs.filter(s=>!grades[s.id]);
 const students=accounts().filter(u=>u.role===roleNames.student);
 const classes=VSStore.getClasses();
 const classSummary=classes.map(c=>{
  const members=students.filter(u=>VSStore.getStudentProfile(u.id)?.classId===c.id);
  const analytics=members.map(u=>VSStore.computeStudentAnalytics(u,studyChapters));
  const avgs=analytics.map(a=>a.overallAvg).filter(v=>v!==null);
  const avgText=avgs.length?(avgs.reduce((x,y)=>x+y,0)/avgs.length).toFixed(2):'—';
  const readAvg=analytics.length?Math.round(analytics.reduce((x,y)=>x+y.completionPercent,0)/analytics.length)+'%':'0%';
  return [escapeHtml(c.code),String(members.length),readAvg,avgText];
 });
 const usersList=accounts();
 const hws=VSStore.getHomeworks();
 const exams=VSStore.getExams();

 return workspace(heading('GIẢNG DẠY','Tổng quan giảng dạy','Truy cập nhanh khu vực chấm bài tự luận và theo dõi tổng quan lớp học từ dữ liệu thực tế.')+
  '<div class="split-layout teacher-overview-grid"><section class="card panel"><h2>Bài tập tự luận cần chấm ('+pending.length+')</h2>'+
  (pending.length?table(['Sinh viên','Mã SV','Tên bài','Số ảnh'],pending.slice(0,6).map(s=>{
   const u=usersList.find(x=>x.id===s.studentId);
   const p=VSStore.getStudentProfile(s.studentId);
   const item=(s.kind==='exam'?exams:hws).find(x=>x.id===s.targetId);
   return [escapeHtml(u?.name||s.studentId),'<code>'+escapeHtml(p?.studentCode||'—')+'</code>',escapeHtml(item?.title||s.targetId),(s.imageMeta?.length||0)+' ảnh'];
  })):'<p class="small">Hiện không có bài nộp nào đang chờ chấm.</p>')+
  '<div class="toolbar">'+link('grading','Trang chấm bài','btn btn-primary','check')+'</div></section>'+
  '<section class="card panel"><h2>Tổng quan lớp học</h2>'+
  table(['Lớp','Sĩ số','Đọc bài TB','Điểm TB thật'],classSummary)+
  '<div class="toolbar">'+link('class-stats','Xem thống kê chi tiết sinh viên','btn btn-secondary','bars')+'</div></section></div>');
}

function homeForRole(){
 const role=currentRole();
 if(role==='student')return studentOverview();
 if(role==='teacher')return teacherOverview();
 if(role==='admin')return adminDashboard();
 return home();
}
const renderers={
 'index':homeForRole,'courses':courses,'vector-visual':gallery,'lesson-view':studyLesson,
 'matrix-practice':practice,'exam-taking':exam,'my-progress':progress,'flashcards':flashcards,
 'lesson-editor':editor,'assignment-manager':assignments,'grading':grading,'class-stats':classStats,
 'admin-users':users,'admin-courses':adminCourses,'admin-dashboard':adminDashboard
};
const diagrams=new Map();
let motion=null;
function setTheme(choice=saved('theme','system')){
 if(!['system','light','dark'].includes(choice))choice='system';
 document.documentElement.dataset.theme=choice==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):choice;
 const trigger=app.querySelector('.theme-switch summary');
 if(trigger)trigger.innerHTML=icon(document.documentElement.dataset.theme==='dark'?'moon':'sun',20);
}
function draw(stage,values){
 stage.innerHTML=diagramMarkup(stage.dataset.diagram,{mini:!!stage.closest('.mini'),...values});
}
function bindDiagrams(){
 diagrams.clear();
 for(const stage of app.querySelectorAll('.plot-stage')){
  const original={yaw:-.77,pitch:.48,amount:Number(stage.dataset.amount??1),grid:true,marks:true,showBase:true,transformMode:stage.dataset.mode||'co',dimension:Number(stage.dataset.dimension??3)};
  let view={...original};
  const update=(delta={})=>{view={...view,...delta};draw(stage,view);return view;};
  diagrams.set(stage,update);
  let drag=null;
  stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);stage.classList.add('dragging');});
  stage.addEventListener('pointermove',e=>{if(!drag)return;update({yaw:view.yaw+(e.clientX-drag[0])*.010,pitch:Math.min(1.45,Math.max(-1.45,view.pitch+(e.clientY-drag[1])*.009))});drag=[e.clientX,e.clientY];});
  stage.addEventListener('lostpointercapture',()=>{drag=null;stage.classList.remove('dragging');});
  stage.addEventListener('keydown',e=>{const d={ArrowLeft:[-.13,0],ArrowRight:[.13,0],ArrowUp:[0,-.11],ArrowDown:[0,.11]}[e.key];if(d){e.preventDefault();update({yaw:view.yaw+d[0],pitch:Math.min(1.45,Math.max(-1.45,view.pitch+d[1]))});}});
  stage.closest('.plot')?.querySelector('[data-reset]')?.addEventListener('click',()=>update({yaw:original.yaw,pitch:original.pitch}));
 }
}
let glassResizeObserver;
let glassSelectionObserver;

function bindGlassChoices(previousEditorTab){
 glassResizeObserver?.disconnect();
 glassSelectionObserver?.disconnect();
 if(typeof ResizeObserver!=='function')return;
 const refreshers=new Map();
 glassResizeObserver=new ResizeObserver(entries=>{for(const {target} of entries)refreshers.get(target)?.();});
 glassSelectionObserver=new MutationObserver(records=>{
  const groups=new Set(records.map(({target})=>target.parentElement));
  for(const group of groups)refreshers.get(group)?.();
 });
 const previousNavigation=readBrowser(true,'vs-navigation-origin',null);
 if(previousNavigation)writeBrowser(true,'vs-navigation-origin',undefined);
 for(const group of app.querySelectorAll('.top-links, .tabs, .view-toggle')){
  const choices=Array.from(group.children).filter(item=>item.matches('.nav-link, .tab'));
  if(!choices.length)continue;
  group.classList.add('glass-choices');
  let hovered=null;
  const moveLens=choice=>{
   const width=choice?.offsetWidth;
   if(!width){delete group.dataset.glassReady;return;}
   const {offsetLeft,offsetTop,offsetHeight}=choice;
   group.style.setProperty('--lens-x',offsetLeft+'px');
   group.style.setProperty('--lens-y',offsetTop+'px');
   group.style.setProperty('--lens-width',width+'px');
   group.style.setProperty('--lens-height',offsetHeight+'px');
   group.dataset.glassReady='';
   if(choice.dataset.editorTab!==undefined)group.dataset.glassEditorTab=choice.dataset.editorTab;
   if(choice.dataset.navItem)group.dataset.glassNavItem=choice.dataset.navItem;
  };
  const refresh=()=>{
   if(!group.isConnected)return;
   const focused=choices.find(item=>item.matches(':focus-visible'));
   const selected=choices.find(item=>item.matches('.active,[aria-pressed="true"]'));
   moveLens(focused||hovered||selected);
  };
  const previousTab=previousEditorTab===undefined?null:choices.find(item=>item.dataset.editorTab===previousEditorTab);
  const selected=choices.find(item=>item.classList.contains('active'));
  const previousLink=selected?.dataset.navItem&&previousNavigation?.to===selected.dataset.navItem?
   choices.find(item=>item.dataset.navItem===previousNavigation.from):null;
  const previous=previousTab||previousLink;
  if(previous&&previous!==selected){moveLens(previous);void getComputedStyle(group,'::before').transform;}
  refresh();
  group.addEventListener('pointerover',event=>{if(event.pointerType!=='mouse')return;const choice=choices.find(item=>item.contains(event.target));if(!choice||choice===hovered)return;hovered=choice;refresh();});
  group.addEventListener('pointerleave',()=>{hovered=null;refresh();});
  group.addEventListener('focusin',refresh);
  group.addEventListener('focusout',()=>queueMicrotask(refresh));
  refreshers.set(group,refresh);
  glassResizeObserver.observe(group);
  for(const choice of choices)glassSelectionObserver.observe(choice,{attributeFilter:['aria-pressed']});
 }
}

function stopStudyView(){
 disposeStudyView?.();
 disposeStudyView=null;
}

function pageRedirect(){
 const role=currentRole();
 // Enforce mandatory Student Profile Completion Gate before any learning route
 if(needsStudentProfileCompletion()&&!['profile','settings','notifications','403','404'].includes(active[0])){
  return href('profile','buoc=hoan-thien');
 }
 if(!canVisit(active[0],role,params())){
  return role==='guest'?href('login',nextQuery(active[0],params())):href('403');
 }
 if(role!=='guest'&&['login','register','forgot-password'].includes(active[0]))return href(roleHome(role));
 return '';
}

function viewIdentity(){
 const account=currentAccount();
 return (previewRole===null?'live:':'preview:')+(account?.id??'guest')+':'+(account?.role??roleNames.guest);
}

function render(){
 const previousEditorTab=app.querySelector('.editor-tabs')?.dataset.glassEditorTab;
 stopStudyView();
 stopLab();
 if(typeof VSLab3D!=='undefined')VSLab3D.stopAnim();
 if(motion!==null){cancelAnimationFrame(motion);motion=null;}
 active=route();
 const redirect=pageRedirect();
 if(redirect){
  app.replaceChildren();
  location.replace(redirect);
  return;
 }
 const owner=viewIdentity();
 if(viewOwner!==owner){
  state=initialViewState();
  state.known=new Set(saved('known-cards',[]));
  viewOwner=owner;
 }
 document.title=active[1]+' · '+systemSettings().name;
 app.innerHTML=(renderers[active[0]]||sharedScreen)()+'<dialog id="dialog" aria-labelledby="dialog-title"><div id="dialog-content"></div></dialog><div id="toast" role="status" hidden></div>';
 bindStudentStudy();
 bindDiagrams();
 if(typeof VSViz2D!=='undefined')VSViz2D.mountAll(app);
 const lab3dRoot=app.querySelector('[data-lab3d-root]');
 if(lab3dRoot&&typeof VSLab3D!=='undefined')VSLab3D.mount(lab3dRoot);
 if(typeof VSFeatures!=='undefined')VSFeatures.hydrateMedia(app);
 bindGlassChoices(previousEditorTab);
}

let toastTimer;
function toast(message){
 const el=document.querySelector('#toast');
 if(!el)return;
 el.textContent=message;el.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3600);
}
const recordSets={courses:initialCourses,'editor-lessons':[]};
const recordLabels={users:'tài khoản',courses:'bộ học liệu','editor-lessons':'bài giảng'};
function canManage(key){
 if(key==='users')return hasPerm('manage_accounts');
 if(key==='courses')return hasPerm('manage_system');
 if(key==='editor-lessons')return hasPerm('author_lessons');
 return false;
}
function recordList(key){return key==='users'?accounts():saved(key,recordSets[key]);}

function commitAccounts(usersList,message){
 if(!canManage('users'))return;
 if(!usersList.some(user=>user.role===roleNames.admin&&user.status==='Hoạt động')){
  toast('Cần giữ ít nhất một quản trị viên đang hoạt động.');
  return;
 }
 if(!store('users',usersList)){toast('Trình duyệt chưa lưu được thay đổi.');return;}
 activity(message);
 afterRender(message);
}
function setAccountStatus(index,status,requestOnly=false,reasonFormatted=''){
 if(!canManage('users')||!accountStatuses.includes(status))return;
 const list=accounts();
 const account=list[index];
 if(!account||requestOnly&&account.status!=='Chờ duyệt')return;
 list[index]={...account,status};
 const suffix=reasonFormatted?' — Lý do: '+reasonFormatted:'';
 commitAccounts(list,'Đã cập nhật trạng thái tài khoản '+account.email+' ('+account.role+') thành '+status+suffix);
}

function openDialog(content,options={}){
 const dialog=document.querySelector('#dialog');
 dialog.classList.toggle('wide-dialog',Boolean(options.wide));
 const body=dialog.querySelector('#dialog-content');
 body.innerHTML=content;
 const title=body.querySelector('h2');
 if(title)title.id='dialog-title';
 if(!dialog.open)dialog.showModal();
}
function textarea(name,value,extra=''){
 return '<textarea name="'+name+'" rows="4" '+extra+'>'+escapeHtml(value)+'</textarea>';
}

function editDialog(key,index){
 if(!canManage(key)||!Number.isInteger(index)||index<-1)return;
 const list=recordList(key);
 if(index>=list.length)return;
 const data=list[index]??{};
 const identityField=field(key==='users'?'Họ và tên':'Tên hiển thị',input(key==='users'?'name':'title','Nhập tên',data.name??data.title??'','text','required maxlength="120"'));
 let fields='';
 if(key==='users'){
  const roleVal=data.role??roleNames.student;
  const prof=data.id?VSStore.getStudentProfile(data.id):null;
  const classes=VSStore.getClasses();
  const isStu=roleVal===roleNames.student;
  const needsReason=index>=0&&(data.role===roleNames.student||data.role===roleNames.teacher);
  const reasonBlock=needsReason
   ? '<div class="alert-banner warning reason-required-banner"><strong>Bắt buộc lý do chính đáng:</strong> Chỉnh sửa thông tin tài khoản <b>'+escapeHtml(data.role)+'</b> phải nêu rõ lý do hợp lệ để ghi nhận vào Nhật ký hoạt động và thông báo minh bạch tới người dùng.</div>'+
     field('Nhóm lý do chính đáng (bắt buộc)',select('reasonCategory',[['','— Chọn nhóm lý do chính đáng —'],...VSStore.ADMIN_REASON_CATEGORIES],''))+
     field('Mô tả chi tiết lý do (tối thiểu 10 ký tự, ít nhất 3 từ)',textarea('reasonDetail','','required minlength="10" placeholder="Ví dụ: Cập nhật đúng mã sinh viên theo danh sách phòng Đào tạo..."'))+
     '<p class="small reason-error" data-reason-error role="alert" aria-live="assertive" hidden></p>'
   : '';
  fields=field('Email đăng nhập',input('email','name@example.com',data.email,'email','required'))+
   field('Vai trò',select('role',accountRoles.map(role=>[role,role]),roleVal,'data-user-dialog-role'))+
   field('Trạng thái',select('status',accountStatuses.map(status=>[status,status]),data.status??'Hoạt động'))+
   `<div data-student-only-fields ${isStu?'':'hidden'}>`+
   field('Mã sinh viên (chỉ dành cho sinh viên)',input('studentCode','Ví dụ: SV24099',prof?.studentCode||''))+
   field('Lớp học',select('classId',[['','— Chưa xếp lớp —'],...classes.map(c=>[c.id,c.code+' · '+c.name])],prof?.classId||''))+
   '</div>'+
   field(index<0?'Mật khẩu khởi tạo (để trống sẽ dùng '+demoPassword+')':'Đặt mật khẩu mới (để trống nếu giữ nguyên)',input('newPassword','Nhập mật khẩu mới (tối thiểu 6 ký tự)','','password','minlength="6" autocomplete="new-password"'))+
   reasonBlock;
 }
 if(key==='courses'){
  fields=field('Trạng thái',select('status',[['Bản nháp','Bản nháp'],['Đang mở','Đang mở'],['Lưu trữ','Lưu trữ']],data.status))+
   field('Mỗi dòng là một mục học liệu',textarea('chapters',(data.chapters||[]).join('\n'),'required'));
 }
 openDialog('<h2>'+(index<0?'Tạo ':'Chỉnh sửa ')+recordLabels[key]+'</h2><form id="record-form" data-key="'+key+'" data-index="'+index+'">'+
  identityField+fields+'<div class="toolbar">'+button('Hủy','type="button" data-close-dialog')+button('Lưu','type="submit"','btn btn-primary','check')+'</div></form>');
}

function saveRecord(form,data){
 const {key}=form.dataset;
 const index=Number(form.dataset.index);
 if(!canManage(key)||!Number.isInteger(index)||index<-1)return;
 for(const k in data)data[k]=String(data[k]??'').trim();
 const list=recordList(key);
 if(index>=list.length)return;

 if(key==='users'){
  const email=normalizeEmail(data.email);
  if(!email||!data.name||!accountRoles.includes(data.role)||!accountStatuses.includes(data.status))return;
  if(list.some((user,position)=>position!==index&&user.email===email)){toast('Email này đã được sử dụng.');return;}
  const userId=list[index]?.id??newAccountId();
  if(data.role===roleNames.student&&data.studentCode){
   if(VSStore.isStudentCodeTaken(data.studentCode,userId)){
    toast('Mã sinh viên "'+data.studentCode.toUpperCase()+'" đã tồn tại trong hệ thống.');
    return;
   }
  }
  const existing=list[index];
  let reasonNote='';
  if(index>=0&&(existing?.role===roleNames.student||existing?.role===roleNames.teacher)){
   const check=VSStore.validateAdminReason(data.reasonCategory,data.reasonDetail);
   const errEl=form.querySelector('[data-reason-error]');
   if(!check.ok){
    if(errEl){errEl.textContent=check.error;errEl.hidden=false;}
    toast(check.error);
    return;
   }
   if(errEl)errEl.hidden=true;
   reasonNote=check.formatted;
  }
  const pwHash=data.newPassword
   ? VSStore.hashPassword(data.newPassword)
   : (existing?.passwordHash||VSStore.DEMO_PASSWORD_HASH);
  const value={
   id:userId,
   name:data.name,
   email,
   role:data.role,
   status:data.status,
   passwordHash:pwHash,
   createdAt:existing?.createdAt||new Date().toISOString()
  };
  if(index===-1)list.push(value);else list[index]=value;
  if(data.role===roleNames.student){
   if(data.studentCode&&data.classId){
    const res=VSStore.saveStudentProfile(userId,{studentCode:data.studentCode,classId:data.classId});
    if(!res.ok){toast(res.error);return;}
   }
  }else{
   VSStore.deleteStudentProfile(userId);
  }
  if(reasonNote){
   VSStore.pushNotification({
    recipientId:userId,
    recipientRole:'',
    title:'Thông tin tài khoản đã được quản trị viên cập nhật',
    message:'Lý do: '+reasonNote,
    page:'profile',
    query:''
   });
  }
  document.querySelector('#dialog')?.close();
  commitAccounts(list,reasonNote
   ? 'Chỉnh sửa thông tin '+existing.role+' '+email+' — Lý do: '+reasonNote
   : 'Đã lưu tài khoản '+email+'.');
  return;
 }

 if(!data.title)return;
 if(key==='courses'){
  data.chapters=data.chapters.split('\n').map(text=>text.trim()).filter(Boolean);
  if(!data.chapters.length||!['Bản nháp','Đang mở','Lưu trữ'].includes(data.status))return;
 }
 if(index===-1)list.push(data);else list[index]=data;
 if(!store(key,list)){toast('Trình duyệt chưa lưu được thay đổi.');return;}
 document.querySelector('#dialog')?.close();
 activity('Cập nhật '+recordLabels[key]);
 afterRender('Đã lưu '+recordLabels[key]+'.');
}

function archiveRecord(key,index){
 if(!canManage(key)||!['users','courses'].includes(key))return;
 if(key==='users'){
  const target=accounts()[index];
  if(target&&(target.role===roleNames.student||target.role===roleNames.teacher)){
   toast('Khóa/vô hiệu hóa tài khoản Sinh viên hoặc Giảng viên bắt buộc phải nhập lý do chính đáng.');
   return;
  }
  setAccountStatus(index,'Vô hiệu hóa');
  return;
 }
 const list=recordList(key);
 if(!list[index])return;
 list[index].status='Lưu trữ';
 store(key,list);
 activity('Lưu trữ '+recordLabels[key]);
 afterRender('Đã cập nhật trạng thái.');
}

function reorderCollection(collection,index,step){
 if(!canManage('courses')||(step!==-1&&step!==1))return;
 const list=recordList('courses');
 const chapters=list[collection]?.chapters;
 if(!chapters?.[index]||!chapters[index+step])return;
 [chapters[index],chapters[index+step]]=[chapters[index+step],chapters[index]];
 store('courses',list);
 activity('Sắp xếp bộ học liệu');
 afterRender('Đã đổi thứ tự mục.');
}
function afterRender(message){render();if(message)toast(message);}
function applyFilter(){
 if(app.querySelector('.admin-user-tools')){VSFeatures.applyAdminUserFilters();return;}
 const panel=app.querySelector('.table-tools')?.closest('section');
 if(!panel)return;
 const search=(panel.querySelector('[data-table-search]')?.value||'').trim().toLocaleLowerCase('vi');
 const status=panel.querySelector('[data-table-filter]')?.value||'';
 let shown=0;
 for(const row of panel.querySelectorAll('.data-table tbody tr')){
  row.hidden=!(row.textContent.toLocaleLowerCase('vi').includes(search)&&(!status||Array.from(row.querySelectorAll('.badge')).some(t=>t.textContent===status)));
  if(!row.hidden)shown++;
 }
 let empty=panel.querySelector('.filtered-empty');
 if(!shown&&!empty){empty=document.createElement('p');empty.className='filtered-empty';empty.textContent='Không tìm thấy kết quả phù hợp.';panel.querySelector('.table-scroll').after(empty);}
 if(empty)empty.hidden=!!shown;
}
function triggerMotion(b){
 const plotStage=app.querySelector('.hero-plot .plot-stage');
 const update=diagrams.get(plotStage);
 if(!update)return;
 if(motion!==null){cancelAnimationFrame(motion);motion=null;b.innerHTML=icon('play',18)+'<span>Chạy mô phỏng</span>';return;}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  const next=plotStage.dataset.paused==='yes'?1.35:0;update({amount:next});plotStage.dataset.paused=next===0?'yes':'no';return;
 }
 b.innerHTML=icon('pause',18)+'<span>Dừng mô phỏng</span>';
 const start=performance.now();
 const frame=(now)=>{
  const t=Math.min((now-start)/4200,1);
  update({amount:(1-Math.cos(t*2*Math.PI))*.73,yaw:-.77+t*.58});
  if(t<1){motion=requestAnimationFrame(frame);return;}
  motion=null;b.innerHTML=icon('play',18)+'<span>Chạy lại</span>';
 };
 motion=requestAnimationFrame(frame);
}
function actionAllowed(){
 if(viewOwner===viewIdentity()&&!pageRedirect())return true;
 render();
 return false;
}

function setNavigationOpen(open,returnFocus=false){
 const toggle=app.querySelector('[data-navigation-toggle]');
 if(!toggle)return;
 toggle.setAttribute('aria-expanded',String(open));
 toggle.closest('.site-header').toggleAttribute('data-nav-open',open);
 if(returnFocus)toggle.focus();
}

function closeHeaderMenus(except=null){
 app.querySelectorAll('.header-menu[open]').forEach(menu=>{if(menu!==except)menu.open=false;});
}

app.addEventListener('toggle',event=>{
 if(event.target.matches('.header-menu[open]')){
  closeHeaderMenus(event.target);
  setNavigationOpen(false);
 }
},true);

document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||app.querySelector('dialog[open]'))return;
 const openMenu=app.querySelector('.header-menu[open]');
 if(openMenu){event.preventDefault();openMenu.open=false;openMenu.querySelector('summary').focus();}
 else if(app.querySelector('.site-header[data-nav-open]')){event.preventDefault();setNavigationOpen(false,true);}
});
document.addEventListener('pointerdown',event=>{
 if(!event.target.closest('.header-menu'))closeHeaderMenus();
 if(!event.target.closest('.site-header'))setNavigationOpen(false);
});

app.addEventListener('click',async event=>{
 const control=event.target.closest('a,button,img[data-zoom-image]');
 if(!control)return;
 if(!actionAllowed()){event.preventDefault();return;}
 const data=control.dataset;

 // Delegate new subsystem clicks first
 if(await VSFeatures.handleClick(control,data))return;

 if('navigationToggle' in data){closeHeaderMenus();setNavigationOpen(control.getAttribute('aria-expanded')!=='true');return;}
 if(data.navItem&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
  const nav=control.closest('.top-links');
  if(nav?.dataset.glassNavItem)writeBrowser(true,'vs-navigation-origin',{from:nav.dataset.glassNavItem,to:data.navItem});
 }
 if('exitPreview' in data){exitPreview();return;}
 if('logout' in data&&currentAccount()){logout();return;}
 if(data.readNote&&active[0]==='notifications'){markNotification(data.readNote);return;}
 if(data.themeChoice&&['light','dark','system'].includes(data.themeChoice)){
  store('theme',data.themeChoice);
  setTheme(data.themeChoice);
  const details=control.closest('details');
  details.open=false;
  details.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===control)));
  details.querySelector('summary').focus();
  return;
 }

 if('modeProduct' in data)location.href=href('matrix-practice','che-do=nhan');
 if(data.gaussStep){state.gaussStep=(state.gaussStep||0)+Number(data.gaussStep);afterRender();}
 if('gaussReset' in data){state.gaussInput=gaussExample;state.gauss=eliminated(gaussExample);state.gaussStep=0;afterRender();}
 if(data.scroll){event.preventDefault();document.getElementById(data.scroll)?.scrollIntoView({behavior:'smooth'});}
 if('animate' in data)triggerMotion(control);
 if('nextPractice' in data){state.practice=(state.practice+1)%exercises.length;afterRender();}
 if(data.flashAnswer!==undefined){
  state.flashQuiz=Number(data.flashAnswer);afterRender();
  app.querySelector('[data-flash-answer="'+data.flashAnswer+'"]')?.focus({preventScroll:true});
 }
 if('flip' in data){state.flipped=!state.flipped;afterRender();app.querySelector('[data-flip]')?.focus({preventScroll:true});}
 if(data.flashStep){
  state.card=(state.card+Number(data.flashStep)+flash.length)%flash.length;state.flipped=false;afterRender();
  app.querySelector('[data-flash-step="'+data.flashStep+'"]')?.focus({preventScroll:true});
 }
 if('known' in data){state.known.add(state.card);store('known-cards',Array.from(state.known));afterRender('Đã đánh dấu thẻ.');}

 if(data.editorTab!==undefined&&canManage('editor-lessons')){
  state.editorTab=Number(data.editorTab);
  afterRender();
 }
 if('newLesson' in data&&canManage('editor-lessons')){
  state.draft=-2;state.editorTab=0;afterRender();app.querySelector('#editor-form input')?.focus();
 }
 if(data.editLesson!==undefined&&canManage('editor-lessons')){state.draft=Number(data.editLesson);state.editorTab=0;afterRender();}
 if(data.previewLesson!==undefined&&canManage('editor-lessons')){
  const lesson=saved('editor-lessons',[])[Number(data.previewLesson)];
  if(lesson){
   const mode=lesson.displayMode||'both';
   openDialog('<h2>'+escapeHtml(lesson.title)+'</h2><p class="submitted-response">'+escapeHtml(lesson.body)+'</p>'+
    (lesson.formula?'<p class="study-formula">'+escapeHtml(lesson.formula)+'</p>':'')+
    (lesson.example?'<div class="study-example-box"><strong>Ví dụ</strong><p>'+escapeHtml(lesson.example)+'</p></div>':'')+
    renderTeacherMaterialVisuals(lesson)+
    '<div class="toolbar">'+button('Đóng','data-close-dialog')+'</div>');
   VSViz2D.mountAll(document.querySelector('#dialog'));
   bindDiagrams();
  }
 }
 if(data.gradeStudent!==undefined&&hasPerm('grade_submissions')){
  state.gradeStudent=data.gradeStudent;
  VSFeatures.ui.gradePhotoIndex=0;
  VSFeatures.ui.gradePhotoZoom=1;
  afterRender();
 }
 if(data.course!==undefined&&canManage('courses')){state.course=Number(data.course);afterRender();}
 if(data.edit){const [key,index]=data.edit.split(':');editDialog(key,Number(index));}
 if(data.archive){
  const [key]=data.archive.split(':');
  if(canManage(key)&&['users','courses'].includes(key)){
   const status=key==='users'?'Vô hiệu hóa':'Lưu trữ';
   openDialog('<h2>'+status+' '+recordLabels[key]+'?</h2><p>Bạn có thể đổi lại trạng thái trong mục Chỉnh sửa.</p><div class="toolbar">'+
    button('Hủy','data-close-dialog')+button(status,'data-confirm-archive="'+escapeHtml(data.archive)+'"','btn btn-danger')+'</div>');
  }
 }
 if(data.confirmArchive){const [key,index]=data.confirmArchive.split(':');archiveRecord(key,Number(index));}
 if(data.delete?.startsWith('editor-lessons:')&&canManage('editor-lessons')){
  openDialog('<h2>Xóa bài giảng đã soạn?</h2><div class="toolbar">'+button('Hủy','data-close-dialog')+
   button('Xóa','data-confirm-delete="'+escapeHtml(data.delete)+'"','btn btn-danger')+'</div>');
 }
 if(data.confirmDelete?.startsWith('editor-lessons:')&&canManage('editor-lessons')){
  const index=Number(data.confirmDelete.split(':')[1]);
  const list=saved('editor-lessons',[]);
  if(Number.isInteger(index)&&index>=0&&list[index]){
   list.splice(index,1);store('editor-lessons',list);state.draft=-1;
   activity('Xóa bản soạn bài giảng');
   afterRender('Đã xóa bản soạn.');
  }
 }
 if('closeDialog' in data)document.querySelector('#dialog').close();
 if(data.openScoreDetail){openScoreDetailDialog(data.openScoreDetail);return;}
 if(data.approve!==undefined)setAccountStatus(Number(data.approve),'Hoạt động',true);
 if(data.reject!==undefined)setAccountStatus(Number(data.reject),'Từ chối',true);
 if(data.reorder)reorderCollection(...data.reorder.split(':').map(Number));
});

app.addEventListener('input',event=>{
 const el=event.target;
 if(VSFeatures.handleInput(el))return;
 if(el.hasAttribute('data-table-search'))applyFilter();
});

app.addEventListener('change',async event=>{
 if(!actionAllowed())return;
 const el=event.target;
 if(el.hasAttribute('data-preview-role')){switchPreview(el.value);return;}
 if(el.hasAttribute('data-user-dialog-role')){
  const box=el.closest('form')?.querySelector('[data-student-only-fields]');
  if(box)box.hidden=el.value!==roleNames.student;
  return;
 }
 if(await VSFeatures.handleChange(el))return;
 if(el.hasAttribute('data-table-filter'))applyFilter();
});

app.addEventListener('submit',async event=>{
 event.preventDefault();
 if(!actionAllowed())return;
 const form=event.target,data=Object.fromEntries(new FormData(form));
 if(await VSFeatures.handleSubmit(form,data,event.submitter))return;
 if(form.id==='study-quiz-form'){gradeStudyQuiz(form);return;}
 if(form.id==='shared-form'){sharedSubmit(form,data);return;}
 if(form.id==='record-form'){saveRecord(form,data);return;}
 if(form.id==='gauss-form'){
  state.gaussInput=gaussExample.map((row,r)=>row.map((_,c)=>Number(data['g'+r+c])));
  state.gauss=eliminated(state.gaussInput);state.gaussStep=0;afterRender();
 }
 if(form.id==='practice-form'){
  const ex=exercises[state.practice];
  const correct=ex.out.map((value,index)=>Number(data['c'+index])===value);
  const count=correct.filter(Boolean).length;
  const feedback=app.querySelector('#practice-feedback');
  feedback.hidden=false;feedback.classList.toggle('good',count===4);
  feedback.textContent=count===4?'Đúng cả 4 ô. Hãy thử bài kế tiếp.':
   'Đúng '+count+' / 4 ô. Hãy kiểm tra lại: '+correct.map((ok,index)=>ok?'':'c'+(Math.floor(index/2)+1)+(index%2+1)).filter(Boolean).join(', ')+'.';
 }
 if(form.id==='settings-form'&&hasPerm('manage_system')){
  if(!data.name.trim())return;
  store('settings',{name:data.name.trim(),registration:data.registration==='on'});
  activity('Cập nhật cấu hình hệ thống');
  afterRender('Đã lưu cấu hình hệ thống.');
 }
});

matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>setTheme());
if(standalone)window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
window.addEventListener('pageshow',event=>{
 if(event.persisted){stopStudyView();configurePreview();setTheme();render();}
});
window.addEventListener('popstate',()=>{stopStudyView();render();});
window.addEventListener('focus',()=>{if(viewOwner&&viewOwner!==viewIdentity())render();});
window.addEventListener('storage',event=>{
 if(event.key==='vs-theme')setTheme();
 if(previewRole===null&&(event.key==='vs-auth-session'||event.key==='vs-users'||event.key==='vs-permissions'))render();
});

VSStore.ensureInitialized();
configurePreview();
setTheme();
render();
if (window.AZLoader) {
 AZLoader.bindPageTransitions();
 AZLoader.dismissBoot();
}
