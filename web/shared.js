const sharedPages=[
 ['login','Đăng nhập'],['register','Đăng ký'],['forgot-password','Quên mật khẩu'],
 ['profile','Hồ sơ'],['settings','Cài đặt'],['notifications','Thông báo'],
 ['403','Không có quyền truy cập'],['404','Không tìm thấy trang']
];

const roleNames={guest:'Khách',student:'Sinh viên',teacher:'Giảng viên',admin:'Quản trị viên'};
const accountRoles=[roleNames.student,roleNames.teacher,roleNames.admin];
const accountStatuses=['Chờ duyệt','Hoạt động','Vô hiệu hóa','Từ chối'];
const demoPassword='VectorSpace123';
const initialUsers=[
 {id:'minhanh@example.com',name:'Nguyễn Minh Anh',email:'minhanh@example.com',role:roleNames.student,status:'Hoạt động',createdAt:'2026-09-02T08:00:00.000Z'},
 {id:'giahuy@example.com',name:'Trần Gia Huy',email:'giahuy@example.com',role:roleNames.student,status:'Chờ duyệt',createdAt:'2026-09-03T09:00:00.000Z'},
 {id:'thaovy@example.com',name:'Lê Thảo Vy',email:'thaovy@example.com',role:roleNames.teacher,status:'Hoạt động',createdAt:'2026-09-01T07:30:00.000Z'},
 {id:'hoangnam@example.com',name:'Phạm Hoàng Nam',email:'hoangnam@example.com',role:roleNames.student,status:'Vô hiệu hóa',createdAt:'2026-09-04T10:00:00.000Z'},
 {id:'baolinh@example.com',name:'Vũ Bảo Linh',email:'baolinh@example.com',role:roleNames.teacher,status:'Chờ duyệt',createdAt:'2026-09-05T14:00:00.000Z'},
 {id:'admin@example.com',name:'Quản trị VectorSpace',email:'admin@example.com',role:roleNames.admin,status:'Hoạt động',createdAt:'2026-09-01T07:00:00.000Z'}
];

const publicPages=new Set(['login','register','forgot-password','403','404']);
const pageRoles={
 'lesson-view':['student','teacher','admin'],
 'matrix-practice':['student'],'exam-taking':['student'],'my-progress':['student'],'flashcards':['student'],
 'lesson-editor':['teacher'],'assignment-manager':['teacher'],
 'grading':['teacher'],'class-stats':['teacher'],
 'admin-users':['admin'],'admin-courses':['admin'],'admin-dashboard':['admin'],
 'profile':['student','teacher','admin'],'settings':['student','teacher','admin'],'notifications':['student','teacher','admin']
};

const developerPreviewEnabled=true;
let previewRole=null;
const personalRecords=new Set(['profile','done','course-exercises','results','known-cards','notifications-read']);
const sessionKey='vs-auth-session';
const previewKey='vs-preview-role';
const sessionDuration=12*60*60*1000;

function readBrowser(temporary,key,fallback){
 try{
  return JSON.parse((temporary?sessionStorage:localStorage).getItem(key))??fallback;
 }catch{return fallback;}
}
function writeBrowser(temporary,key,value){
 try{
  const area=temporary?sessionStorage:localStorage;
  if(value===undefined)area.removeItem(key);
  else area.setItem(key,JSON.stringify(value));
  return true;
 }catch{return false;}
}
function temporaryData(key){return previewRole!==null&&key!=='theme';}
function storageKey(key){
 const owner=personalRecords.has(key)?':'+encodeURIComponent(currentAccount()?.id??'guest'):'';
 return (temporaryData(key)?'vs-preview-':'vs-')+key+owner;
}
function saved(key,fallback){return readBrowser(temporaryData(key),storageKey(key),fallback);}
function store(key,value){return writeBrowser(temporaryData(key),storageKey(key),value);}
const normalizeEmail=email=>String(email??'').trim().toLowerCase();
const newAccountId=()=>globalThis.crypto?.randomUUID?.()??'user-'+Date.now()+'-'+Math.random().toString(36).slice(2);

function accounts(temporary=previewRole!==null){
 const raw=readBrowser(temporary,temporary?'vs-preview-users':'vs-users',initialUsers);
 const ids=new Set();
 const defaultHash=typeof VSStore!=='undefined'?VSStore.DEMO_PASSWORD_HASH:'';
 const users=(Array.isArray(raw)?raw:initialUsers).map((user,index)=>{
  let id=user.id??normalizeEmail(user.email);
  if(ids.has(id))id+='-'+index;
  ids.add(id);
  const sampleMatch=initialUsers.find(s=>s.id===id||s.email===normalizeEmail(user.email));
  return {
   id,
   name:user.name,
   email:normalizeEmail(user.email),
   role:user.role,
   status:user.status,
   passwordHash:user.passwordHash||defaultHash,
   createdAt:user.createdAt||sampleMatch?.createdAt||'2026-09-01T08:00:00.000Z'
  };
 });
 if(!users.some(user=>user.role===roleNames.admin&&user.status==='Hoạt động')){
  const sample=initialUsers.at(-1);
  let email=sample.email;
  for(let suffix=1;users.some(user=>user.email===email||user.id===email);suffix++){
   email='admin-demo-'+suffix+'@example.com';
  }
  users.push({...sample,id:email,email,passwordHash:defaultHash});
 }
 return users;
}
function actualAccount(){
 const session=readBrowser(false,sessionKey,null);
 if(!session||typeof session.id!=='string'||!Number.isFinite(session.expiresAt)||session.expiresAt<=Date.now())return null;
 return accounts(false).find(user=>user.id===session.id&&user.status==='Hoạt động'&&accountRoles.includes(user.role))??null;
}
function currentAccount(){
 if(previewRole===null)return actualAccount();
 return accounts(true).find(user=>user.role===roleNames[previewRole]&&user.status==='Hoạt động')??
  initialUsers.find(user=>user.role===roleNames[previewRole]&&user.status==='Hoạt động')??null;
}
function currentRole(){
 const name=currentAccount()?.role;
 return Object.keys(roleNames).find(role=>roleNames[role]===name)??'guest';
}
function roleHome(role=currentRole()){return role==='admin'?'admin-dashboard':'index';}
function isLessonSample(page,query){
 return page==='lesson-view'&&query.get('mau')==='1'&&query.get('bai')==='course-1';
}

function hasPerm(permKey,role=currentRole()){
 if(typeof VSStore==='undefined')return true;
 return VSStore.hasPermission(role,permKey);
}

function needsStudentProfileCompletion(){
 const account=currentAccount();
 if(!account||currentRole()!=='student')return false;
 if(typeof VSStore==='undefined')return false;
 return !VSStore.isStudentProfileComplete(account.id);
}

function requiredPermissionForPage(page,query){
 if(page==='index')return 'view_home';
 if(page==='courses')return 'view_public_lessons';
 if(page==='lesson-view')return 'view_full_lessons';
 if(page==='vector-visual')return 'use_3d_lab';
 if(['matrix-practice','exam-taking','flashcards','my-progress'].includes(page))return 'do_exercises';
 if(page==='lesson-editor')return 'author_lessons';
 if(page==='assignment-manager')return 'manage_assignments';
 if(page==='grading')return 'grade_submissions';
 if(page==='class-stats')return 'view_class_stats';
 if(page==='admin-users'){
  const muc=query?.get?.('muc');
  if(muc==='phan-quyen')return 'edit_permissions';
  if(muc==='lop-hoc')return 'manage_classes';
  return 'manage_accounts';
 }
 if(page==='admin-courses'||page==='admin-dashboard')return 'manage_system';
 return null;
}

function canVisit(page,role,query){
 if(publicPages.has(page))return true;
 if(['profile','settings','notifications'].includes(page))return role!=='guest';
 if(role==='guest'&&isLessonSample(page,query))return hasPerm('view_public_lessons','guest');
 const perm=requiredPermissionForPage(page,query);
 if(perm){
  return hasPerm(perm,role);
 }
 return Boolean(pageRoles[page]?.includes(role));
}

function nextQuery(page,query){
 const next=page+(query.size?'?'+query.toString():'');
 return 'tiep='+encodeURIComponent(next);
}
function destination(role){
 if(role==='student'&&needsStudentProfileCompletion()){
  return href('profile','buoc=hoan-thien');
 }
 const next=params().get('tiep')??'';
 const separator=next.indexOf('?');
 const page=separator<0?next:next.slice(0,separator);
 const query=new URLSearchParams(separator<0?'':next.slice(separator+1));
 query.delete('preview');
 if(named(page)&&!['login','register','forgot-password','403','404'].includes(page)&&canVisit(page,role,query)){
  return href(page,query.toString());
 }
 return href(roleHome(role));
}

function configurePreview(){
 const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 if(!developerPreviewEnabled||!local)return;
 const savedRole=readBrowser(true,previewKey,null);
 previewRole=Object.hasOwn(roleNames,savedRole)?savedRole:null;
 const query=params();
 if(query.get('preview')!=='1')return;
 previewRole=previewRole??'guest';
 writeBrowser(true,previewKey,previewRole);
 query.delete('preview');
 history.replaceState(null,'',href(route()[0],query.toString()));
}
function switchPreview(role){
 if(previewRole===null||!Object.hasOwn(roleNames,role))return;
 stopStudyView();
 previewRole=role;
 writeBrowser(true,previewKey,role);
 location.replace(href(roleHome(role)));
}
function exitPreview(){
 if(previewRole===null)return;
 stopStudyView();
 previewRole=null;
 writeBrowser(true,previewKey,undefined);
 location.replace(href(roleHome()));
}
function activity(message,actor=currentAccount()?.name??'Khách'){
 const log=saved('activity',[]);
 store('activity',[{message,actor,date:new Date().toISOString()},...log].slice(0,50));
}
function systemSettings(){return {name:'VectorSpace',registration:true,...saved('settings',{})};}

function migratePersonalData(account){
 const previous=readBrowser(false,'vs-profile',{});
 const previousId=normalizeEmail(readBrowser(false,'vs-study-account',previous.email));
 if(previousId!==account.id)return;
 for(const key of personalRecords){
  if(saved(key,null)!==null)continue;
  const value=readBrowser(false,'vs-'+key,null);
  if(value!==null)store(key,value);
 }
}
function startSession(account,overrideDest=null){
 const role=Object.keys(roleNames).find(key=>roleNames[key]===account.role);
 if(previewRole!==null){
  previewRole=role;
  writeBrowser(true,previewKey,role);
 }else{
  if(!writeBrowser(false,sessionKey,{id:account.id,expiresAt:Date.now()+sessionDuration}))return false;
  migratePersonalData(account);
  writeBrowser(false,'vs-session',undefined);
 }
 activity('Đăng nhập',account.name);
 location.replace(overrideDest||destination(role));
 return true;
}
function logout(){
 activity('Đăng xuất');
 if(previewRole!==null){switchPreview('guest');return;}
 stopStudyView();
 writeBrowser(false,sessionKey,undefined);
 location.replace(href('index'));
}

function profileData(){
 const account=currentAccount();
 if(!account)return {};
 const base=saved('profile',{name:account.name,email:account.email});
 const sp=typeof VSStore!=='undefined'?VSStore.getStudentProfile(account.id):null;
 return {
  name:base.name||account.name,
  email:base.email||account.email,
  studentCode:sp?.studentCode||'',
  classId:sp?.classId||''
 };
}

function notificationItems(){
 const role=currentRole();
 const account=currentAccount();
 const dynamic=typeof VSStore!=='undefined'
  ? VSStore.getNotificationsForUser(account,role).map(n=>[n.id,n.title,n.message,n.linkPage||'index',n.linkQuery||'',n.createdAt])
  : [];
 if(role==='admin'){
  const pending=accounts().filter(user=>user.status==='Chờ duyệt').length;
  if(pending>0){
   dynamic.unshift(['requests','Yêu cầu tạo tài khoản',pending+' tài khoản đang chờ quản trị viên duyệt.','admin-users','',new Date().toISOString()]);
  }
 }
 if(role==='teacher'){
  const subs=typeof VSStore!=='undefined'?VSStore.getSubmissions():[];
  const grades=typeof VSStore!=='undefined'?VSStore.getGrades():{};
  const ungraded=subs.filter(s=>!grades[s.id]).length;
  if(ungraded>0){
   dynamic.unshift(['teacher-ungraded','Bài nộp chờ chấm','Hiện có '+ungraded+' bài tự luận sinh viên đã nộp cần chấm điểm.','grading','',new Date().toISOString()]);
  }
 }
 return dynamic;
}
function readNotifications(){return new Set(saved('notifications-read',[]).map(String));}
function markNotification(id){
 if(!notificationItems().some(([key])=>key===id))return;
 const read=readNotifications();
 read.add(id);
 store('notifications-read',Array.from(read));
 afterRender();
 app.querySelector('[data-read-note="'+id+'"]')?.closest('article')?.querySelector('a')?.focus({preventScroll:true});
}

function sharedShell(kicker,title,description,content,auth=false){
 return siteHeader()+'<main class="wrap shared-wrap'+(auth?' auth-wrap':'')+'">'+(auth?'<section class="auth-preview"><div><p class="eyebrow">KHÔNG GIAN HỌC</p><h2>Đại số tuyến tính</h2><p>Khám phá bản chất hình học của vectơ, ma trận và không gian tuyến tính qua mô hình 2D & 3D trực quan.</p></div>'+plot('matrix','mini',{controls:false})+link('vector-visual','Thử Thực hành 3D →','plain-link')+'</section>':'')+'<section class="card panel shared-card">'+heading(kicker,title,description)+content+'</section></main>'+footer();
}

function sharedScreen(){
 const id=active[0];
 const email=(value,caption='Email')=>field(caption,input('email','ban@example.com',value??'','email','required autocomplete="email"'));
 const name=value=>field('Họ và tên',input('name','Nhập họ và tên',value??'','text','required maxlength="70" autocomplete="name"'));
 const passwordField=(nm='password',caption='Mật khẩu',ph='Nhập mật khẩu',ac='current-password')=>field(caption,input(nm,ph,'','password','required minlength="6" autocomplete="'+ac+'"'));
 const form=(fields,cta)=>'<form id="shared-form" data-screen="'+id+'">'+fields+'<p class="feedback" id="shared-feedback" role="status" hidden></p>'+button(cta,'type="submit"','btn btn-primary shared-submit')+'</form>';
 const intent=params().get('tiep');
 const backQuery=intent?'tiep='+encodeURIComponent(intent):'';

 if(id==='login'){
  const samples=accounts().filter(user=>user.status==='Hoạt động'&&(initialUsers.some(sample=>sample.id===user.id)||user.email.startsWith('admin-demo-')));
  return sharedShell('TÀI KHOẢN','Đăng nhập','Đăng nhập để mở không gian học tập, giảng dạy hoặc quản trị.',form(email()+passwordField('password','Mật khẩu','Nhập mật khẩu'),'Đăng nhập')+
   '<div class="shared-links">'+link('forgot-password','Quên mật khẩu?','plain-link')+link('register','Tạo tài khoản sinh viên','plain-link','',backQuery)+'</div>'+
   '<details class="sample-accounts"><summary>Tài khoản mẫu trình diễn</summary><p>Mật khẩu mặc định: <b>'+demoPassword+'</b></p><ul>'+samples.map(user=>'<li><b>'+escapeHtml(user.role)+'</b> · '+escapeHtml(user.email)+'</li>').join('')+'</ul></details>',true);
 }

 if(id==='register'){
  const allowed=systemSettings().registration;
  const content=!allowed
   ? '<p class="feedback">Hệ thống đang tạm dừng nhận đăng ký mới.</p>'+link('login','Về đăng nhập','btn btn-secondary','',backQuery)
   : '<div class="step-pill">Bước 1 / 2 · Tạo tài khoản → Bước 2 / 2 · Hoàn thiện Mã sinh viên & Lớp học</div>'+
     form(
      name()+
      email()+
      passwordField('password','Mật khẩu (tối thiểu 6 ký tự)','Nhập mật khẩu','new-password')+
      passwordField('confirmPassword','Xác nhận mật khẩu','Nhập lại mật khẩu','new-password'),
      'Đăng ký & Tiếp tục hoàn thiện hồ sơ'
     )+'<div class="shared-links">'+link('login','Đã có tài khoản? Đăng nhập','plain-link','',backQuery)+'</div>';
  const description=allowed
   ? 'Tạo tài khoản sinh viên VectorSpace. Sau khi tạo thành công, bạn sẽ hoàn thiện Mã sinh viên và chọn Lớp học trước khi vào học.'
   : 'Hệ thống đang tạm dừng nhận đăng ký mới.';
  return sharedShell('TÀI KHOẢN SINH VIÊN','Đăng ký tài khoản',description,content,true);
 }

 if(id==='forgot-password'){
  return sharedShell('TÀI KHOẢN','Đặt lại mật khẩu','Gửi yêu cầu khôi phục mật khẩu (mô phỏng phía trình duyệt).',form(email(),'Gửi yêu cầu')+'<div class="shared-links">'+link('login','← Quay lại đăng nhập','plain-link')+'</div>',true);
 }

 if(id==='profile'){
  const account=currentAccount();
  const role=currentRole();
  const info=profileData();
  const incomplete=needsStudentProfileCompletion();
  const classes=typeof VSStore!=='undefined'?VSStore.getClasses():[];
  const classOptions=[['','— Chọn lớp học —'],...classes.map(c=>[c.id,c.code+' · '+c.name])];
  const studentFields=role==='student'
   ? field('Mã sinh viên (duy nhất, bắt buộc)',input('studentCode','Ví dụ: SV24105',info.studentCode,'text','required maxlength="20" pattern="[A-Za-z0-9_\\-]{3,20}"'))+
     field('Lớp học (bắt buộc chọn từ danh sách lớp chuẩn)',select('classId',classOptions,info.classId,'required'))
   : '';
  const banner=incomplete
   ? '<div class="alert-banner warning"><strong>Bước 2 / 2: Hoàn thiện hồ sơ sinh viên (Bắt buộc)</strong><p>Bạn cần điền đầy đủ <b>Mã sinh viên</b> (không trùng lặp) và chọn <b>Lớp học</b> hợp lệ trước khi truy cập bài giảng, bài tập, bài kiểm tra và thực hành 3D.</p></div>'
   : (role==='student'?'<div class="alert-banner success"><strong>Hồ sơ sinh viên đã hoàn thiện</strong><p>Mã SV: <b>'+escapeHtml(info.studentCode)+'</b> · Lớp: <b>'+escapeHtml(VSStore.classNameOf(info.classId))+'</b></p></div>':'');
  const footerLinks=incomplete
   ? '<div class="shared-links"><span class="small">Sau khi lưu hồ sơ thành công, bạn sẽ được chuyển đến giao diện học tập sinh viên.</span></div>'
   : '<div class="shared-links">'+link(roleHome(),'← Về trang chính','plain-link')+link('settings','Cài đặt giao diện','plain-link')+'</div>';
  return sharedShell(
   incomplete?'HOÀN THIỆN HỒ SƠ':'TÀI KHOẢN',
   incomplete?'Hoàn thiện hồ sơ sinh viên':'Hồ sơ cá nhân',
   incomplete?'Nhập thông tin định danh sinh viên để kích hoạt toàn bộ chức năng học tập.':'Xem và cập nhật thông tin cá nhân của bạn ('+escapeHtml(account?.role||'')+').',
   banner+form(name(info.name)+email(info.email,'Email liên hệ')+studentFields,incomplete?'Lưu hồ sơ & Vào học ngay':'Lưu thay đổi hồ sơ')+footerLinks
  );
 }

 if(id==='settings'){
  return sharedShell('TÀI KHOẢN','Cài đặt','Chọn chế độ giao diện Sáng / Tối phù hợp với việc đọc công thức toán học.',form(field('Chế độ hiển thị',select('theme',[['system','Theo thiết bị'],['light','Sáng'],['dark','Tối']],saved('theme','system'))),'Lưu cài đặt')+'<div class="shared-links">'+link('profile','← Hồ sơ cá nhân','plain-link')+'</div>');
 }

 if(id==='notifications'){
  const read=readNotifications();
  const items=notificationItems();
  return sharedShell('TÀI KHOẢN','Thông báo','Cập nhật học tập, bài tập mới và phản hồi chấm bài dành cho '+roleNames[currentRole()].toLocaleLowerCase('vi')+'.',
   items.map(([key,title,description,page,query='',createdAt=''])=>
    '<article class="notification-row'+(read.has(key)?' is-read':' is-unread')+'"><div><h2>'+escapeHtml(title)+'</h2><p>'+escapeHtml(description)+'</p>'+
    (createdAt?'<small class="small">'+escapeHtml(new Date(createdAt).toLocaleString('vi-VN'))+'</small><br>':'')+
    link(page,'Mở nội dung →','plain-link','',query)+'</div>'+
    button(read.has(key)?'Đã đọc':'Đánh dấu đã đọc','data-read-note="'+escapeHtml(key)+'" '+(read.has(key)?'disabled':''))+'</article>'
   ).join('')||'<div class="empty"><p>Chưa có thông báo mới.</p></div>');
 }

 const denied=id==='403';
 return sharedShell(id,active[1],denied?'Vai trò hiện tại của bạn chưa được cấp quyền truy cập trang này theo bảng phân quyền hệ thống.':'Đường dẫn không tồn tại hoặc đã thay đổi.',
  '<div class="toolbar">'+link(roleHome(),'Về trang chính','btn btn-primary','grid')+link('courses','Xem bài giảng')+'</div>');
}

function sharedFeedback(message,isGood=false){
 const feedback=document.querySelector('#shared-feedback');
 if(!feedback)return;
 feedback.textContent=message;
 feedback.classList.toggle('good',isGood);
 feedback.hidden=false;
}

function sharedSubmit(form,data){
 const page=form.dataset.screen;
 if(page!==active[0]||!canVisit(page,currentRole(),params()))return;

 if(page==='login'){
  if(currentAccount())return;
  const email=normalizeEmail(data.email);
  const matches=accounts().filter(user=>user.email===email);
  const account=matches.length===1?matches[0]:null;
  const enteredHash=typeof VSStore!=='undefined'?VSStore.hashPassword(data.password):'';
  const validPw=account&&(account.passwordHash===enteredHash||(account.passwordHash===VSStore.DEMO_PASSWORD_HASH&&data.password===demoPassword));
  if(!account||!validPw){sharedFeedback('Email hoặc mật khẩu không đúng.');return;}
  if(account.status!=='Hoạt động'){
   sharedFeedback(account.status==='Chờ duyệt'?'Tài khoản đang chờ quản trị viên duyệt.':account.status==='Vô hiệu hóa'?'Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.':'Tài khoản chưa được phép đăng nhập.');
   return;
  }
  if(!accountRoles.includes(account.role)||!startSession(account)){
   sharedFeedback('Không thể mở phiên đăng nhập. Vui lòng kiểm tra quyền lưu dữ liệu trình duyệt.');
  }
  return;
 }

 if(page==='register'){
  if(currentAccount()||!systemSettings().registration){sharedFeedback('Hệ thống đang tạm dừng nhận đăng ký mới.');return;}
  const email=normalizeEmail(data.email);
  const name=String(data.name||'').trim();
  const pw=String(data.password||'');
  const confirmPw=String(data.confirmPassword||'');
  if(!name||!email){sharedFeedback('Vui lòng nhập đầy đủ họ tên và email.');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){sharedFeedback('Định dạng email chưa hợp lệ.');return;}
  if(pw.length<6){sharedFeedback('Mật khẩu phải có ít nhất 6 ký tự.');return;}
  if(pw!==confirmPw){sharedFeedback('Mật khẩu xác nhận không khớp.');return;}
  const users=accounts();
  if(users.some(user=>user.email===email)){sharedFeedback('Email này đã được đăng ký trong hệ thống.');return;}
  const newUser={
   id:newAccountId(),
   name,
   email,
   role:roleNames.student,
   status:'Hoạt động',
   passwordHash:VSStore.hashPassword(pw),
   createdAt:new Date().toISOString()
  };
  if(!store('users',[...users,newUser])){
   sharedFeedback('Trình duyệt chưa cho phép lưu tài khoản.');return;
  }
  activity('Đăng ký tài khoản sinh viên mới',name);
  // Start session immediately and redirect to mandatory Step 2: Profile Completion
  startSession(newUser,href('profile','buoc=hoan-thien'));
  return;
 }

 if(page==='forgot-password'){
  sharedFeedback('Đã ghi nhận yêu cầu khôi phục mô phỏng. Với các tài khoản mẫu, mật khẩu mặc định là '+demoPassword+'.',true);
  return;
 }

 if(page==='profile'){
  const account=currentAccount();
  if(!account)return;
  const name=String(data.name||'').trim();
  const email=normalizeEmail(data.email);
  if(!name){sharedFeedback('Vui lòng nhập họ và tên.');return;}
  if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){sharedFeedback('Vui lòng nhập email hợp lệ.');return;}

  const wasIncomplete=needsStudentProfileCompletion();
  if(currentRole()==='student'){
   const res=VSStore.saveStudentProfile(account.id,{
    studentCode:data.studentCode,
    classId:data.classId
   });
   if(!res.ok){sharedFeedback(res.error);return;}
  }

  // Sync name & email to users list too so teacher stats and admin table stay consistent
  const users=accounts();
  const idx=users.findIndex(u=>u.id===account.id);
  if(idx>=0){
   if(users.some((u,i)=>i!==idx&&u.email===email)){
    sharedFeedback('Email này đã thuộc về tài khoản khác.');return;
   }
   users[idx]={...users[idx],name,email};
   store('users',users);
  }
  store('profile',{name,email});
  activity(wasIncomplete?'Hoàn thiện hồ sơ sinh viên':'Cập nhật hồ sơ cá nhân',name);
  if(wasIncomplete){
   location.replace(href('index'));
   return;
  }
  afterRender('Đã lưu hồ sơ cá nhân thành công.');
  return;
 }

 if(page==='settings'&&['system','light','dark'].includes(data.theme)){
  store('theme',data.theme);
  setTheme(data.theme);
  afterRender('Đã lưu cài đặt giao diện.');
 }
}
