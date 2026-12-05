const studyLevels = [
  {label:'Mức 1 · 3 câu cơ bản', first:0, limit:3},
  {label:'Mức 2 · 3 câu tăng dần độ khó', first:3, limit:6},
  {label:'Mức 3 · 2 câu khó / dễ nhầm lẫn', first:6, limit:8},
  {label:'Mức 4 · 2 câu ứng dụng thực tế', first:8, limit:10}
];

const studyMinSeconds = typeof VSStore !== 'undefined' ? VSStore.MIN_ACTIVE_SECONDS : 1200; // 20 minutes = 1200s
const studyReadingTarget = studyMinSeconds * 1000;
const studyRequiredPercent = typeof VSStore !== 'undefined' ? VSStore.REQUIRED_LECTURE_PERCENT : 100;
const studyIdleTimeoutMs = 3 * 60 * 1000; // Pause timer after 3 min of inactivity
const emptyStudyQuiz = {best:0, choices:null, submittedAt:null};
const studyEscape = (t) => String(t??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function studyLearner() {
  const account=currentAccount();
  return account?'account:'+encodeURIComponent(account.id):'guest';
}

function studyUserId() {
  return currentAccount()?.id || null;
}

function studyKey(type, chapter, learner) {
  return 'study-'+type+':'+learner+':'+chapter.id;
}

function studyProgress(chapter, learner) {
  const uid = studyUserId();
  const reading = (uid && typeof VSStore !== 'undefined')
    ? VSStore.getStudentReading(uid, chapter.id)
    : { milliseconds: 0, activeSeconds: 0, percent: 0, visitedSections: [], totalSections: 0, metTime: false, metLecture: false, completed: false, completedAt: null };
  const quiz = saved(studyKey('quiz', chapter, learner), emptyStudyQuiz);
  return { ...reading, best: quiz.best || 0, submitted: quiz.choices !== null };
}

function studyTime(milliseconds) {
  const totalSec = Math.floor((milliseconds || 0) / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

function studyTimeVerbose(milliseconds) {
  const totalSec = Math.floor((milliseconds || 0) / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins} phút ${String(secs).padStart(2, '0')} giây`;
}

function studyRemainingTime(milliseconds) {
  const remSec = Math.max(0, studyMinSeconds - Math.floor((milliseconds || 0) / 1000));
  const mins = Math.floor(remSec / 60);
  const secs = remSec % 60;
  return `${mins} phút ${String(secs).padStart(2, '0')} giây`;
}

function studyScorePercent(correct, chapter) {
  return Math.floor(correct*100/Math.max(1,chapter.questions.length));
}

function isChapterCompletedForCurrent(chapter) {
  const uid = studyUserId();
  if (!uid || typeof VSStore === 'undefined') return false;
  return VSStore.isChapterCompleted(uid, chapter.id);
}

function studyLastAvailable() {
  const role = currentRole();
  if (role === 'teacher' || role === 'admin') return studyChapters.length - 1;
  const uid = studyUserId();
  if (!uid || typeof VSStore === 'undefined') return 0;
  return VSStore.getHighestUnlockedChapterIndex(uid, studyChapters);
}

function getMergedChapterById(rawChapter) {
  if(!rawChapter)return null;
  const merged=typeof VSStore!=='undefined'?VSStore.getMergedChapter(rawChapter):{...rawChapter,published:true,displayMode:'both'};
  const enrich=typeof VSStudyEnrichment!=='undefined'?VSStudyEnrichment[rawChapter.id]:null;
  return {
    ...merged,
    objectives: merged.objectives?.length ? merged.objectives : (enrich?.objectives||[]),
    foundation: merged.foundation || enrich?.foundation || '',
    definitions: merged.definitions?.length ? merged.definitions : (enrich?.definitions||[]),
    formulaExamples: enrich?.formulaExamples || [],
    models2d: merged.customModel2d ? [merged.customModel2d] : (enrich?.models2d || ['vec_add']),
    applications: merged.applications?.length ? merged.applications : (enrich?.applications||[]),
    summary: merged.summary?.length ? merged.summary : (enrich?.summary||[]),
    hints: enrich?.hints || []
  };
}

function getStudyChapter() {
  const id=params().get('bai')||params().get('chuong');
  if(!id && currentRole()==='student'){
    const avail=studyLastAvailable();
    return getMergedChapterById(studyChapters[avail]||studyChapters[0]);
  }
  const raw=studyChapters.find(chapter=>chapter.id===id||chapter.aliases.includes(id))||studyChapters[0];
  return getMergedChapterById(raw);
}

function studyChapterNav(chapter, route, available) {
  const current=studyChapters.findIndex(c=>c.id===chapter.id);
  const field=route==='lesson-view'?'bai':'chuong';
  const uid=studyUserId();
  const isStudent=currentRole()==='student';
  return '<nav class="card study-nav" aria-label="Danh sách bài giảng">'+
    '<h2>'+(route==='lesson-view'?'13 bài giảng':'Trắc nghiệm 13 chương')+'</h2><ol>'+
    studyChapters.map((raw,i)=>{
      const entry=getMergedChapterById(raw);
      const locked=isStudent && i>available;
      const done=isStudent && uid && VSStore.isChapterCompleted(uid, raw.id);
      return `<li class="${locked?'is-locked':''}"><a href="${href(route,field+'='+raw.id)}"${current===i?' aria-current="page"':''}${locked?' data-locked-chapter="'+i+'"':''}>
        <span>${String(i+1).padStart(2,'0')}</span>
        <span>${studyEscape(entry.title)}
          <small data-study-lock="${i}"${locked?'':' hidden'}>🔒 Chưa mở</small>
        </span>
        <small data-study-done="${i}" aria-label="Đã hoàn thành"${done?'':' hidden'}>✓</small>
      </a></li>`;
    }).join('')+
    '</ol></nav>';
}

function studyReadingMeter(progress) {
  const activeSec = Math.floor((progress.milliseconds || 0) / 1000);
  const pct = Math.min(100, Math.max(0, progress.percent || 0));
  return `<div class="study-reading-meter" data-study-reading>
    <div>
      <span>Bài giảng <strong data-study-depth>${pct}%</strong></span>
      <span aria-label="Thời gian học thực tế"><strong data-study-time>${studyTime(progress.milliseconds)}</strong> / 20:00</span>
    </div>
    <progress aria-label="Tiến trình bài giảng" max="100" value="${pct}"></progress>
  </div>`;
}

function studyProgressPanel(chapter, progress, isLast) {
  const activeSec = Math.floor((progress.milliseconds || 0) / 1000);
  const timePct = Math.min(100, Math.floor((activeSec * 100) / studyMinSeconds));
  const metTime = activeSec >= studyMinSeconds;
  const lecPct = Math.min(100, Math.max(0, progress.percent || 0));
  const remPct = Math.max(0, 100 - lecPct);
  const metLecture = lecPct >= studyRequiredPercent;
  const completed = metTime && metLecture;
  const visitedCount = progress.visitedSections?.length || 0;
  const totalSec = progress.totalSections || 0;

  let verdictHtml;
  if (completed) {
    const doneAt = progress.completedAt ? ' · Hoàn thành lúc ' + new Date(progress.completedAt).toLocaleString('vi-VN') : '';
    verdictHtml = isLast
      ? `<div class="progress-verdict is-done" data-progress-verdict><strong>Chúc mừng! Bạn đã đáp ứng đầy đủ điều kiện hoàn thành chương cuối cùng và hoàn tất khóa học Đại số tuyến tính.</strong><small>${studyEscape(doneAt.replace(/^ · /,''))}</small></div>`
      : `<div class="progress-verdict is-done" data-progress-verdict><strong>Bạn đã đáp ứng đầy đủ điều kiện hoàn thành chương.</strong><small>Chương tiếp theo đã được mở khóa${studyEscape(doneAt)}.</small></div>`;
  } else {
    const missing = [];
    if (!metTime) missing.push('thời gian học tối thiểu (còn ' + studyRemainingTime(progress.milliseconds) + ')');
    if (!metLecture) missing.push('nội dung bài giảng (còn thiếu ' + remPct + '%)');
    verdictHtml = `<div class="progress-verdict is-pending" data-progress-verdict><strong>Chưa đủ điều kiện mở khóa chương tiếp theo.</strong><small>Còn thiếu: ${studyEscape(missing.join(' và '))}.</small></div>`;
  }

  return `<section class="card study-progress-board" data-progress-board aria-label="Theo dõi tiến trình học tập">
    <div class="progress-board-head">
      <div>
        <p class="eyebrow">TIẾN TRÌNH HỌC TẬP BẮT BUỘC</p>
        <h2>Điều kiện hoàn thành chương (Thời gian 20 phút &amp; 100% bài giảng)</h2>
      </div>
      <span class="badge ${completed?'green':'orange'}" data-timer-live-badge>${completed?'✓ Đã hoàn thành chương':'● Đang theo dõi'}</span>
    </div>

    <div class="progress-dual-grid">
      <div class="progress-box ${metTime?'is-met':''}" data-time-box>
        <div class="progress-box-top">
          <strong>A. Thời gian học tối thiểu</strong>
          <span class="badge ${metTime?'green':'neutral'}" data-time-status-badge>${metTime?'Đạt':'Chưa đạt'}</span>
        </div>
        <p class="progress-metric-line">Thời gian học: <strong data-time-verbose>${studyTimeVerbose(progress.milliseconds)}</strong> / 20 phút</p>
        <progress max="${studyMinSeconds}" value="${Math.min(studyMinSeconds, activeSec)}" data-time-bar></progress>
        <p class="progress-sub-status" data-time-sub>${metTime ? 'Đã hoàn thành thời gian học tối thiểu.' : 'Còn thiếu ' + studyRemainingTime(progress.milliseconds) + ' (chỉ tính khi tab đang mở và hoạt động).'}</p>
      </div>

      <div class="progress-box ${metLecture?'is-met':''}" data-lecture-box>
        <div class="progress-box-top">
          <strong>B. Tiến trình bài giảng</strong>
          <span class="badge ${metLecture?'green':'neutral'}" data-lecture-status-badge>${metLecture?'Đạt':'Chưa đạt'}</span>
        </div>
        <p class="progress-metric-line">Tiến trình bài giảng: <strong data-lecture-pct>${lecPct}%</strong> / 100%</p>
        <progress max="100" value="${lecPct}" data-lecture-bar></progress>
        <p class="progress-sub-status" data-lecture-sub>${metLecture ? 'Đã hoàn thành toàn bộ bài giảng.' : 'Còn thiếu ' + remPct + '%' + (totalSec ? ` (đã đọc ${visitedCount}/${totalSec} phần nội dung).` : '. Hãy đọc hết toàn bộ các phần của bài giảng.')}</p>
      </div>
    </div>

    <div class="progress-checklist">
      <span><strong>C. Trạng thái hai điều kiện bắt buộc (AND):</strong></span>
      <ul>
        <li data-cond-time data-met="${metTime}">Thời gian học tối thiểu (20 phút): <strong>${metTime?'Đạt':'Chưa đạt'}</strong></li>
        <li data-cond-lecture data-met="${metLecture}">Nội dung bài giảng (100%): <strong>${metLecture?'Đạt':'Chưa đạt'}</strong></li>
      </ul>
    </div>
    ${verdictHtml}
  </section>`;
}

function studyNextLink(index, available, text='Bài tiếp theo →') {
  const next=studyChapters[index+1];
  if(!next)return '';
  const locked=index>=available;
  const labelText=text==='Bài tiếp theo →'?('Bài tiếp theo: '+studyEscape(getMergedChapterById(next).title)+' →'):text;
  return `<span data-study-next-link${locked?' hidden':''}>${link('lesson-view',labelText,'btn btn-primary','','bai='+next.id)}</span>
    <span data-study-next-locked${locked?'':' hidden'}>${button('🔒 Chương '+(index+2)+' đang khóa (Cần 20 phút & 100% bài giảng)','type="button" disabled','btn btn-secondary','lock')}</span>`;
}

function studyLocked(chapter, route, available, learner) {
  const current=getMergedChapterById(studyChapters[available]);
  const prog=studyProgress(studyChapters[available],learner);
  return workspace(`<div class="study-area">
    ${studyChapterNav(chapter,route,available)}
    <article class="study-content">
      ${heading(
        'CHƯƠNG ĐANG KHÓA',
        studyEscape(chapter.title),
        'Bạn chưa thể truy cập chương này (kể cả bằng đường dẫn trực tiếp). Hãy hoàn thành đồng thời 20 phút học và 100% nội dung bài giảng của Chương '+(available+1)+' trước.'
      )}
      ${studyProgressPanel(current, prog, false)}
      <div class="study-links">
        ${link('lesson-view','← Quay lại học Chương '+(available+1)+': '+studyEscape(current.title),'btn btn-primary','courses','bai='+current.id)}
      </div>
    </article>
  </div>`);
}

function studyInlineModel(model, initialDimension=3, showToggle=true) {
  return `<section class="study-inline-model" id="study-lab" data-initial-dimension="${initialDimension}" aria-labelledby="study-model-title">
        <div class="v2d-head">
          <div>
            <span class="badge">${initialDimension===2?'Mô hình tương tác 2D':'Mô hình tương tác 3D'}</span>
            <h3 id="study-model-title">${studyEscape(model.title)}</h3>
          </div>
          <div class="v2d-tools">
            ${showToggle?`<div class="view-toggle" role="group" aria-label="Chế độ hiển thị mô hình">
              <button type="button" class="tab${initialDimension===2?' active':''}" data-study-dimension="2" aria-pressed="${initialDimension===2}">2D</button>
              <button type="button" class="tab${initialDimension===3?' active':''}" data-study-dimension="3" aria-pressed="${initialDimension===3}">3D</button>
            </div>`:''}
            <button type="button" class="btn btn-secondary compact" data-study-zoom="1.2" title="Phóng to">+</button>
            <button type="button" class="btn btn-secondary compact" data-study-zoom="0.82" title="Thu nhỏ">−</button>
            <label class="v2d-toggle"><input type="checkbox" data-study-grid checked> Lưới</label>
            <label class="v2d-toggle"><input type="checkbox" data-study-labels checked> Tọa độ & đường chiếu</label>
            <button type="button" class="btn btn-secondary compact" data-study-reset>Đặt lại</button>
          </div>
        </div>
        <canvas width="720" height="440" tabindex="0" aria-label="${studyEscape(model.title)}. Kéo để xoay 3D hoặc di chuyển 2D." aria-describedby="study-model-result"></canvas>
        <p class="study-help">Kéo mô hình để xoay (3D) hoặc di chuyển vùng nhìn (2D), cuộn chuột để phóng to/thu nhỏ. ${studyEscape(model.help)}</p>
        <div class="study-parameters">${model.controls.map(([id,title,min,max,step,val])=>
          `<label for="study-range-${id}"><span>${studyEscape(title)}</span><output for="study-range-${id}"></output><input id="study-range-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`).join('')}</div>
        <p class="study-result" id="study-model-result" data-study-result aria-live="polite"></p>
      </section>`;
}

function findFormulaExample(formulaText, formulaExamples, usedSet) {
  for (let i = 0; i < formulaExamples.length; i++) {
    if (usedSet.has(i)) continue;
    const rule = formulaExamples[i];
    if (formulaText.includes(rule.match)) {
      usedSet.add(i);
      return rule;
    }
  }
  return null;
}

function studyLessonContent(chapter, items = chapter.content, sectionCounter = { count: 0 }) {
  const idx = studyChapters.findIndex(c => c.id === chapter.id);
  const model = studyModels[idx] || studyModels[0];
  const displayMode = chapter.displayMode || 'both';
  const usedExamples = new Set();
  const elements = {
    section: ['h2', 'study-topic'],
    subsection: ['h3', 'study-subtopic'],
    paragraph: ['p', 'study-paragraph'],
    formula: ['p', 'study-formula'],
    example: ['div', 'study-example-box']
  };

  // Group items into trackable logical sections at each section/subsection/model boundary
  const chunks = [];
  let currentChunk = [];
  items.forEach((item) => {
    if ((item.type === 'section' || item.type === 'subsection' || item.type === 'model') && currentChunk.length) {
      chunks.push(currentChunk);
      currentChunk = [];
    }
    currentChunk.push(item);
  });
  if (currentChunk.length) chunks.push(currentChunk);

  let html = chunks.map((chunk) => {
    const secIdx = sectionCounter.count++;
    const inner = chunk.map((item) => {
      if (item.type === 'model') {
        if (displayMode === '2d') return '';
        return studyInlineModel(model, 3, displayMode === 'both');
      }
      if (item.type === 'example') {
        return `<div class="study-example-box">
          <strong>Ví dụ minh họa</strong>
          <p>${studyEscape(item.text)}</p>
          ${item.geometry ? `<p class="study-geometry-note"><b>Ý nghĩa hình học:</b> ${studyEscape(item.geometry)}</p>` : ''}
        </div>`;
      }
      const [tag, className] = elements[item.type] || ['p', 'study-paragraph'];
      let block = `<${tag} class="${className}">${studyEscape(item.text)}</${tag}>`;
      if (item.type === 'formula') {
        const ex = findFormulaExample(item.text, chapter.formulaExamples || [], usedExamples);
        if (ex) {
          block += `<div class="study-example-box">
            <strong>Ví dụ minh họa ngay sau công thức</strong>
            <p>${studyEscape(ex.example)}</p>
            <p class="study-geometry-note"><b>Ý nghĩa hình học:</b> ${studyEscape(ex.geometry)}</p>
          </div>`;
        }
      }
      return block;
    }).join('');
    return `<div class="lecture-track-chunk" data-lecture-section="${secIdx}">${inner}</div>`;
  }).join('');

  const remaining = (chapter.formulaExamples || []).filter((_, i) => !usedExamples.has(i));
  if (remaining.length) {
    const secIdx = sectionCounter.count++;
    html += `<div class="study-extra-examples lecture-track-chunk" data-lecture-section="${secIdx}">
      <h3 class="study-subtopic">Ví dụ minh họa & Giải thích hình học bổ sung</h3>
      ${remaining.map(ex => `<div class="study-example-box">
        <strong>Ví dụ cụ thể</strong>
        <p>${studyEscape(ex.example)}</p>
        <p class="study-geometry-note"><b>Ý nghĩa hình học:</b> ${studyEscape(ex.geometry)}</p>
      </div>`).join('')}
    </div>`;
  }
  return html;
}

function sampleLesson(chapter) {
  const modelIndex=chapter.content.findIndex(item=>item.type==='model');
  const content=studyLessonContent(chapter,chapter.content.slice(0,Math.max(modelIndex+1,8)));
  const signIn=link('login','Đăng nhập để học toàn bộ','btn btn-primary','courses',
    nextQuery('lesson-view',new URLSearchParams('bai='+chapter.id)));
  const first2d=(typeof VSViz2D!=='undefined'&&chapter.models2d?.[0])?VSViz2D.markup(chapter.models2d[0]):'';
  return workspace(`<article class="study-content sample-study">
    ${heading('BÀI GIẢNG MẪU',studyEscape(chapter.title),'Đọc một phần bài giảng, ví dụ minh họa và thử mô hình trực quan 2D/3D.',signIn)}
    <div class="card study-lesson-text">${content}${first2d}</div>
    <div class="study-links">${link('courses','← Về danh sách bài giảng')}${signIn}</div>
  </article>`);
}

function renderTeacherMaterialVisuals(lesson) {
  const mode = lesson.displayMode || (Number(lesson.dimension) === 2 ? '2d' : '3d');
  const demo = Object.hasOwn(demoNames, lesson.demo) ? lesson.demo : 'matrix';
  const m2d = lesson.model2d || 'vec_add';
  let out = '';
  if (mode === '2d' || mode === 'both') {
    out += typeof VSViz2D !== 'undefined' ? VSViz2D.markup(m2d) : plot(demo, 'mini', { controls: false, dimension: 2 });
  }
  if (mode === '3d' || mode === 'both') {
    out += plot(demo, 'mini', { controls: true, dimension: 3 });
  }
  return out;
}

function relatedStudyMaterials(chapter) {
  const materials=saved('editor-lessons',[]).filter(lesson=>lesson.status==='Đã xuất bản'&&(lesson.chapter===chapter.title||lesson.chapterId===chapter.id));
  if(!materials.length)return '';
  return '<section class="card panel study-materials"><h2>Học liệu bổ sung từ Giảng viên</h2>'+materials.map(lesson=>{
    const modeLabel = lesson.displayMode === 'both' ? '2D & 3D' : lesson.displayMode === '2d' ? '2D' : '3D';
    return '<details class="solution" open><summary>'+studyEscape(lesson.title)+' '+label(modeLabel,'blue')+'</summary>'+
      (lesson.objectives?'<p class="small"><b>Mục tiêu:</b> '+studyEscape(lesson.objectives)+'</p>':'')+
      '<p class="submitted-response">'+studyEscape(lesson.body)+'</p>'+
      (lesson.formula?'<p class="study-formula">'+studyEscape(lesson.formula)+'</p>':'')+
      (lesson.example?'<div class="study-example-box"><strong>Ví dụ minh họa</strong><p>'+studyEscape(lesson.example)+'</p></div>':'')+
      renderTeacherMaterialVisuals(lesson)+'</details>';
  }).join('')+'</section>';
}

function studyLesson() {
  const chapter=getStudyChapter();
  const role=currentRole();
  if(role==='guest')return sampleLesson(chapter);
  if(role==='student'&&chapter.published===false){
    return workspace(`<article class="study-content">
      ${heading('BÀI GIẢNG TẠM ẨN',studyEscape(chapter.title),'Giảng viên đang cập nhật nội dung bài giảng này.')}
      <div class="study-links">${link('courses','Về lộ trình bài giảng','btn btn-primary')}</div>
    </article>`);
  }

  const learning=role==='student';
  const index=studyChapters.findIndex(c=>c.id===chapter.id);
  const learner=studyLearner();
  const available=learning?studyLastAvailable():studyChapters.length-1;
  // STRICT LOCK: Prevent direct URL / reload / back-forward bypass for students
  if(learning && index>available) return studyLocked(chapter, 'lesson-view', available, learner);

  const progress=learning?studyProgress(chapter,learner):null;
  const previous=studyChapters[index-1];
  const isLast=index===studyChapters.length-1;
  const displayMode=chapter.displayMode||'both';
  const secCounter={count:0};

  // Section 2, 3, 4: Objectives, Foundation, Definitions (tracked section 0)
  const introSecIdx = secCounter.count++;
  const introBlocks = `
    <div class="lecture-track-chunk" data-lecture-section="${introSecIdx}">
      <div class="study-structured-grid">
        ${chapter.objectives?.length ? `<section class="study-info-card">
          <h3>Mục tiêu bài học</h3>
          <ul>${chapter.objectives.map(o => `<li>${studyEscape(o)}</li>`).join('')}</ul>
        </section>` : ''}
        ${chapter.foundation ? `<section class="study-info-card">
          <h3>Kiến thức nền tảng</h3>
          <p>${studyEscape(chapter.foundation)}</p>
        </section>` : ''}
      </div>
      ${chapter.definitions?.length ? `<section class="study-definition-box">
        <h3>Định nghĩa trọng tâm</h3>
        <ul>${chapter.definitions.map(d => `<li>${studyEscape(d)}</li>`).join('')}</ul>
      </section>` : ''}
    </div>`;

  const mainLessonHtml = studyLessonContent(chapter, chapter.content, secCounter);

  // Section 7: Rich 2D Visual Models with dashed projection lines (tracked section)
  const models2dHtml = (displayMode === '2d' || displayMode === 'both') && typeof VSViz2D !== 'undefined'
    ? `<section class="study-section-block lecture-track-chunk" data-lecture-section="${secCounter.count++}">
        <div class="section-head">
          <div><p class="eyebrow">TRỰC QUAN HÓA 2D</p><h2>Mô hình hình học 2D có đường chiếu tọa độ</h2></div>
        </div>
        ${(chapter.models2d || ['vec_add']).map((key) => VSViz2D.markup(key)).join('')}
      </section>`
    : '';

  // Section 8: Link to full 3D lab
  const lab3dCallout = (displayMode === '3d' || displayMode === 'both')
    ? `<div class="study-3d-callout card panel">
        <div>
          <p class="eyebrow">KHÔNG GIAN 3D TƯƠNG TÁC</p>
          <h3>Mở rộng thực hành trong phòng lab 3D Oxyz</h3>
          <p>Khám phá 24 mô hình không gian 3D tương tác (vectơ, mặt phẳng, giao tuyến, biến đổi ma trận và các trường hợp đặc biệt).</p>
        </div>
        ${link('vector-visual','Mở khu vực Thực hành 3D →','btn btn-secondary','cube')}
      </div>`
    : '';

  // Section 9 & 10: Real-world Applications & Summary (final tracked lecture section)
  const closingSecIdx = secCounter.count++;
  const closingBlocks = `
    <div class="study-structured-grid lecture-track-chunk" data-lecture-section="${closingSecIdx}" id="lecture-content-end">
      ${chapter.applications?.length ? `<section class="study-info-card accent-mint">
        <h3>Ứng dụng thực tế trong CNTT & AI</h3>
        <ul>${chapter.applications.map(a => `<li>${studyEscape(a)}</li>`).join('')}</ul>
      </section>` : ''}
      ${chapter.summary?.length ? `<section class="study-info-card accent-blue">
        <h3>Tổng kết kiến thức</h3>
        <ul>${chapter.summary.map(s => `<li>${studyEscape(s)}</li>`).join('')}</ul>
      </section>` : ''}
    </div>`;

  // Section 11: Exercises AT THE VERY BOTTOM of the lesson page!
  const bottomExercises = `
    <section class="card panel study-bottom-exercises" id="bai-tap-van-dung">
      <div class="section-head">
        <div>
          <p class="eyebrow">BÀI TẬP VẬN DỤNG CUỐI BÀI</p>
          <h2>${chapter.questions.length} câu hỏi trắc nghiệm chương ${index+1}</h2>
          <p>3 câu cơ bản · 3 câu tăng dần độ khó · 2 câu khó / dễ nhầm · 2 câu ứng dụng thực tế. Hệ thống chấm điểm tự động và giải thích đáp án ngay sau khi nộp.</p>
        </div>
        ${learning ? `<span class="badge ${progress.completed?'green':'orange'}" data-bottom-status-badge>${progress.completed ? '✓ Đã hoàn thành chương' : 'Đang học ('+progress.percent+'%)'}</span>` : ''}
      </div>
      ${learning ? `<div class="study-quiz-mini-stat">
        <span>Kết quả trắc nghiệm cao nhất: <strong>${progress.best} / ${chapter.questions.length} câu (${studyScorePercent(progress.best,chapter)}%)</strong></span>
      </div>` : ''}
      <div class="toolbar">
        ${learning ? link('matrix-practice','Làm '+chapter.questions.length+' bài tập vận dụng','btn btn-primary','matrix','chuong='+chapter.id) : ''}
        ${role==='teacher'||role==='admin' ? link('lesson-editor','Chỉnh sửa bài học này','btn btn-primary','edit','sua='+chapter.id) : ''}
      </div>
    </section>`;

  return workspace(`<div class="study-area">
    ${studyChapterNav(chapter,'lesson-view',available)}
    <article class="study-content" data-total-lecture-sections="${secCounter.count}">
      ${heading(
        (learning?'BÀI GIẢNG':'XEM BÀI GIẢNG')+' · CHƯƠNG '+String(index+1).padStart(2,'0')+' / '+studyChapters.length,
        studyEscape(chapter.title),
        studyEscape(chapter.description),
        (role==='teacher'||role==='admin')?link('lesson-editor','Chỉnh sửa bài học','btn btn-primary','edit','sua='+chapter.id):''
      )}
      ${learning?studyProgressPanel(chapter,progress,isLast):''}
      ${introBlocks}
      <div class="card study-lesson-text">${mainLessonHtml}</div>
      ${models2dHtml}
      ${lab3dCallout}
      ${closingBlocks}
      ${relatedStudyMaterials(chapter)}
      ${bottomExercises}
      <div class="study-links study-bottom">
        ${previous?link('lesson-view','← Bài trước: '+studyEscape(getMergedChapterById(previous).title),'btn btn-secondary','','bai='+previous.id):'<span></span>'}
        ${studyNextLink(index,available)}
      </div>
    </article>
  </div>`,learning?studyReadingMeter(progress):'');
}

function isChoiceCorrect(choice, answer) {
  if (Array.isArray(answer)) {
    const arr = Array.isArray(choice) ? [...choice].sort() : [];
    const exp = [...answer].sort();
    return arr.length === exp.length && arr.every((v, i) => v === exp[i]);
  }
  return choice === answer;
}

function studyCorrectCount(chapter, choices) {
  if (!Array.isArray(choices)) return 0;
  return chapter.questions.filter((question, index) => isChoiceCorrect(choices[index], question[3].answer)).length;
}

function studyQuizFeedback(chapter, choices) {
  if (!choices) return 'Chọn phương án trả lời cho 10 câu hỏi trắc nghiệm rồi bấm "Nộp bài & Chấm điểm".';
  const correct = studyCorrectCount(chapter, choices);
  const pct = studyScorePercent(correct, chapter);
  const score10 = ((correct / chapter.questions.length) * 10).toFixed(1);
  return `Kết quả: Đúng ${correct} / ${chapter.questions.length} câu (${pct}% · Điểm ${score10} / 10). Xem giải thích chi tiết ở từng câu bên trên.`;
}

function studyChoiceFeedback(choice, answer) {
  if (choice === undefined || choice === null) return '';
  if (Array.isArray(answer)) {
    if (!Array.isArray(choice) || !choice.length) return 'Chưa chọn đáp án';
    return isChoiceCorrect(choice, answer) ? '✓ Chính xác' : '✗ Chưa chính xác';
  }
  if (choice < 0) return 'Chưa chọn đáp án';
  return choice === answer ? '✓ Chính xác' : '✗ Chưa chính xác';
}

function studyPractice() {
  const chapter=getStudyChapter();
  const index=studyChapters.findIndex(c=>c.id===chapter.id);
  const learner=studyLearner();
  const available=studyLastAvailable();
  if(currentRole()==='student' && index>available) return studyLocked(chapter, 'matrix-practice', available, learner);

  const quiz=saved(studyKey('quiz',chapter,learner),emptyStudyQuiz);
  const hasSubmitted=Array.isArray(quiz.choices);

  return workspace(`<div class="study-area">
    ${studyChapterNav(chapter,'matrix-practice',available)}
    <article class="study-content">
      ${heading(
        'BÀI TẬP TRẮC NGHIỆM CUỐI CHƯƠNG · CHƯƠNG '+String(index+1).padStart(2,'0'),
        studyEscape(chapter.title),
        'Hệ thống tự luyện trắc nghiệm 10 câu (chấm điểm tự động và giải thích đáp án ngay sau khi nộp bài).',
        link('lesson-view','← Quay lại bài giảng','btn btn-secondary','courses','bai='+chapter.id)
      )}
      <div class="study-links">
        ${link('matrix-practice','Máy tính khử Gauss','btn btn-secondary','matrix','che-do=gauss')}
        ${link('matrix-practice','Luyện nhân ma trận 2×2','btn btn-secondary','matrix','che-do=nhan')}
        ${hasSubmitted ? label('Điểm cao nhất: '+quiz.best+'/'+chapter.questions.length+' ('+((quiz.best/chapter.questions.length)*10).toFixed(1)+'/10)','green') : label('Chưa nộp bài','neutral')}
      </div>
      <form id="study-quiz-form" data-chapter="${chapter.id}">
      ${studyLevels.map(({label:lvlLabel,first,limit})=>`<section class="study-question-group">
        <h2>${studyEscape(lvlLabel)}</h2>
        ${chapter.questions.slice(first,limit).map(([title,prompt,solution,check],offset)=>{
          const i=first+offset;
          const choice=quiz.choices?.[i];
          const multi=Array.isArray(check.answer);
          const feedback=hasSubmitted?studyChoiceFeedback(choice,check.answer):'';
          const correctNow=hasSubmitted&&isChoiceCorrect(choice,check.answer);
          const answerText=multi
            ? check.answer.map(idx=>check.choices[idx]).join(' ; ')
            : check.choices[check.answer];
          const hintText = chapter.hints?.[i] || ('Xem lại định nghĩa và công thức trọng tâm về "' + title + '" trong bài giảng trước khi tính.');
          return `<article class="card study-question${hasSubmitted?(correctNow?' is-correct':' is-wrong'):''}">
            <h3><span>Câu ${String(i+1).padStart(2,'0')}</span> ${studyEscape(title)}${multi?' <small class="badge neutral">Nhiều đáp án</small>':''}</h3>
            <p>${studyEscape(prompt)}</p>
            <details class="study-hint"><summary>Gợi ý cách làm</summary><p>${studyEscape(hintText)}</p></details>
            <fieldset class="study-choice-set">
              <legend>${studyEscape(check.prompt)}</legend>
              ${check.choices.map((option,optionIndex)=>{
                const checked=multi?(Array.isArray(choice)&&choice.includes(optionIndex)):(choice===optionIndex);
                const isRightOption=multi?check.answer.includes(optionIndex):(check.answer===optionIndex);
                return `<label class="option-row study-choice${hasSubmitted&&isRightOption?' right-option':''}">
                  <input type="${multi?'checkbox':'radio'}" name="study-choice-${i}" value="${optionIndex}" data-study-choice${checked?' checked':''}>
                  <span class="choice-letter">${String.fromCharCode(65+optionIndex)}</span>
                  <span>${studyEscape(option)}</span>
                </label>`;
              }).join('')}
              <p class="study-choice-feedback" data-study-choice-feedback="${i}" data-correct="${correctNow}"${feedback?'':' hidden'}>${feedback}</p>
            </fieldset>
            ${hasSubmitted?`<div class="study-explanation">
              <strong>Đáp án đúng: ${studyEscape(answerText)}</strong>
              <p>${studyEscape(solution)}</p>
            </div>`:''}
          </article>`;
        }).join('')}
      </section>`).join('')}
      <div class="card study-quiz-result">
        <h2>Kết quả bài tập trắc nghiệm</h2>
        <p data-study-quiz-feedback role="status">${studyQuizFeedback(chapter,quiz.choices)}</p>
        <div class="toolbar">
          ${button(hasSubmitted?'Cập nhật & Chấm điểm':'Nộp bài & Chấm điểm','type="submit"','btn btn-primary','check')}
          ${studyNextLink(index,available,'Bài tiếp theo →')}
        </div>
      </div>
      </form>
    </article>
  </div>`);
}

function updateStudyStatus(chapter, progress, timerStateText = '● Đang tính giờ') {
  const activeSec = Math.floor((progress.milliseconds || 0) / 1000);
  const lecPct = Math.min(100, Math.max(0, progress.percent || 0));
  const remPct = Math.max(0, 100 - lecPct);
  const metTime = activeSec >= studyMinSeconds;
  const metLecture = lecPct >= studyRequiredPercent;
  const completed = metTime && metLecture;
  const visitedCount = progress.visitedSections?.length || 0;
  const totalSec = progress.totalSections || 0;

  // Update sticky header meter
  const meter = app.querySelector('[data-study-reading]');
  if (meter) {
    meter.querySelector('[data-study-depth]').textContent = lecPct + '%';
    meter.querySelector('[data-study-time]').textContent = studyTime(progress.milliseconds);
    meter.querySelector('progress').value = lecPct;
  }

  // Update dedicated progress board
  const board = app.querySelector('[data-progress-board]');
  if (board) {
    const liveBadge = board.querySelector('[data-timer-live-badge]');
    if (liveBadge) {
      liveBadge.textContent = completed ? '✓ Đã hoàn thành chương' : timerStateText;
      liveBadge.className = 'badge ' + (completed ? 'green' : timerStateText.includes('Đang tính giờ') ? 'blue' : 'orange');
    }
    const timeBox = board.querySelector('[data-time-box]');
    if (timeBox) timeBox.classList.toggle('is-met', metTime);
    const timeStatus = board.querySelector('[data-time-status-badge]');
    if (timeStatus) { timeStatus.textContent = metTime ? 'Đạt' : 'Chưa đạt'; timeStatus.className = 'badge ' + (metTime ? 'green' : 'neutral'); }
    const timeVerbose = board.querySelector('[data-time-verbose]');
    if (timeVerbose) timeVerbose.textContent = studyTimeVerbose(progress.milliseconds);
    const timeBar = board.querySelector('[data-time-bar]');
    if (timeBar) timeBar.value = Math.min(studyMinSeconds, activeSec);
    const timeSub = board.querySelector('[data-time-sub]');
    if (timeSub) timeSub.textContent = metTime ? 'Đã hoàn thành thời gian học tối thiểu.' : ('Còn thiếu ' + studyRemainingTime(progress.milliseconds) + ' (chỉ tính khi tab đang mở và hoạt động).');

    const lecBox = board.querySelector('[data-lecture-box]');
    if (lecBox) lecBox.classList.toggle('is-met', metLecture);
    const lecStatus = board.querySelector('[data-lecture-status-badge]');
    if (lecStatus) { lecStatus.textContent = metLecture ? 'Đạt' : 'Chưa đạt'; lecStatus.className = 'badge ' + (metLecture ? 'green' : 'neutral'); }
    const lecPctEl = board.querySelector('[data-lecture-pct]');
    if (lecPctEl) lecPctEl.textContent = lecPct + '%';
    const lecBar = board.querySelector('[data-lecture-bar]');
    if (lecBar) lecBar.value = lecPct;
    const lecSub = board.querySelector('[data-lecture-sub]');
    if (lecSub) lecSub.textContent = metLecture ? 'Đã hoàn thành toàn bộ bài giảng.' : ('Còn thiếu ' + remPct + '%' + (totalSec ? ` (đã đọc ${visitedCount}/${totalSec} phần nội dung).` : '.'));

    const condT = board.querySelector('[data-cond-time]');
    if (condT) { condT.dataset.met = String(metTime); condT.querySelector('strong').textContent = metTime ? 'Đạt' : 'Chưa đạt'; }
    const condL = board.querySelector('[data-cond-lecture]');
    if (condL) { condL.dataset.met = String(metLecture); condL.querySelector('strong').textContent = metLecture ? 'Đạt' : 'Chưa đạt'; }

    const verdict = board.querySelector('[data-progress-verdict]');
    if (verdict) {
      const idx = studyChapters.findIndex(c => c.id === chapter.id);
      const isLast = idx === studyChapters.length - 1;
      verdict.className = 'progress-verdict ' + (completed ? 'is-done' : 'is-pending');
      if (completed) {
        verdict.innerHTML = isLast
          ? '<strong>Chúc mừng! Bạn đã đáp ứng đầy đủ điều kiện hoàn thành chương cuối cùng và hoàn tất khóa học Đại số tuyến tính.</strong>'
          : '<strong>Bạn đã đáp ứng đầy đủ điều kiện hoàn thành chương.</strong><small>Chương tiếp theo đã được mở khóa.</small>';
      } else {
        const missing = [];
        if (!metTime) missing.push('thời gian học tối thiểu (còn ' + studyRemainingTime(progress.milliseconds) + ')');
        if (!metLecture) missing.push('nội dung bài giảng (còn thiếu ' + remPct + '%)');
        verdict.innerHTML = '<strong>Chưa đủ điều kiện mở khóa chương tiếp theo.</strong><small>Còn thiếu: ' + studyEscape(missing.join(' và ')) + '.</small>';
      }
    }
  }

  const bottomBadge = app.querySelector('[data-bottom-status-badge]');
  if (bottomBadge) {
    bottomBadge.textContent = completed ? '✓ Đã hoàn thành chương' : ('Đang học (' + lecPct + '%)');
    bottomBadge.className = 'badge ' + (completed ? 'green' : 'orange');
  }

  // Dynamically unlock next chapter button & sidebar lock when BOTH conditions are met!
  const available = studyLastAvailable();
  const idx = studyChapters.findIndex(c => c.id === chapter.id);
  const nextLink = app.querySelector('[data-study-next-link]');
  const nextLocked = app.querySelector('[data-study-next-locked]');
  if (nextLink && nextLocked) {
    const unlocked = idx < available;
    nextLink.hidden = !unlocked;
    nextLocked.hidden = unlocked;
  }
  app.querySelectorAll('[data-study-lock]').forEach(el => {
    const i = Number(el.dataset.studyLock);
    const locked = i > available;
    el.hidden = !locked;
    el.closest('li')?.classList.toggle('is-locked', locked);
  });
  const uid = studyUserId();
  app.querySelectorAll('[data-study-done]').forEach(el => {
    const i = Number(el.dataset.studyDone);
    const ch = studyChapters[i];
    el.hidden = !(uid && ch && VSStore.isChapterCompleted(uid, ch.id));
  });
}

function gradeStudyQuiz(form) {
  if((currentRole()!=='student'&&currentRole()!=='admin')||active[0]!=='matrix-practice')return;
  const chapter=getStudyChapter();
  const index=studyChapters.findIndex(c=>c.id===chapter.id);
  if(currentRole()==='student' && index>studyLastAvailable())return;
  const learner=studyLearner();
  if(form.dataset.chapter!==chapter.id)return;

  const key=studyKey('quiz',chapter,learner);
  const fd=new FormData(form);
  const choices=chapter.questions.map((question,idx)=>{
    const multi=Array.isArray(question[3].answer);
    if(multi){
      return fd.getAll('study-choice-'+idx).map(Number).filter(Number.isFinite);
    }
    const raw=fd.get('study-choice-'+idx);
    return raw===null?-1:Number(raw);
  });
  const correct=studyCorrectCount(chapter,choices);
  const prev=saved(key,emptyStudyQuiz);
  const best=Math.max(correct,prev.best||0);
  store(key,{best, choices, submittedAt:new Date().toISOString()});
  activity('Nộp bài trắc nghiệm '+chapter.title+' ('+correct+'/'+chapter.questions.length+')');
  afterRender('Đã chấm xong bài trắc nghiệm: Đúng '+correct+' / '+chapter.questions.length+' câu.');
}

let disposeStudyView=null;

function trackStudyReading(chapter, learner) {
  const uid = studyUserId();
  if (!uid || typeof VSStore === 'undefined') return () => {};

  const lockKey = 'vs-timer-lock:' + encodeURIComponent(uid) + ':' + chapter.id;
  const tabId = 'tab-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  const controller = new AbortController();
  const opts = { signal: controller.signal };

  const sectionEls = Array.from(app.querySelectorAll('[data-lecture-section]'));
  const totalSections = sectionEls.length;
  let record = VSStore.getStudentReading(uid, chapter.id);
  const visitedSet = new Set(record.visitedSections || []);
  let wasCompleted = record.completed;

  let lastActivityAt = Date.now();
  let lastTickAt = Date.now();
  let pendingMs = 0;
  let lastSaveAt = Date.now();

  function markActivity() {
    lastActivityAt = Date.now();
  }

  function hasTimerLease() {
    if (previewRole !== null) return true;
    try {
      const now = Date.now();
      const raw = JSON.parse(localStorage.getItem(lockKey) || 'null');
      if (raw && raw.tabId !== tabId && (now - raw.ts) < 2500) {
        return false; // Another open tab is actively counting time for this exact student+chapter
      }
      localStorage.setItem(lockKey, JSON.stringify({ tabId, ts: now }));
      return true;
    } catch {
      return true;
    }
  }

  function releaseTimerLease() {
    try {
      const raw = JSON.parse(localStorage.getItem(lockKey) || 'null');
      if (raw && raw.tabId === tabId) localStorage.removeItem(lockKey);
    } catch {}
  }

  function computeLecturePercent() {
    if (!totalSections) return record.percent || 0;
    const count = visitedSet.size;
    const pct = count >= totalSections ? 100 : Math.min(99, Math.floor((count * 100) / totalSections));
    return Math.max(record.percent || 0, pct);
  }

  function persist(force = false) {
    const now = Date.now();
    if (!force && pendingMs < 1500 && (now - lastSaveAt) < 2500) return;
    const stored = VSStore.getStudentReading(uid, chapter.id);
    const totalMs = Math.max(stored.milliseconds, record.milliseconds) + pendingMs;
    pendingMs = 0;
    lastSaveAt = now;
    record = VSStore.saveStudentReading(uid, chapter.id, {
      milliseconds: totalMs,
      visitedSections: Array.from(visitedSet),
      totalSections,
      percent: computeLecturePercent()
    });
    if (!wasCompleted && record.completed) {
      wasCompleted = true;
      activity('Hoàn thành chương học: ' + chapter.title + ' (đủ 20 phút & 100% bài giảng)');
      toast('Chúc mừng! Bạn đã hoàn thành chương "' + chapter.title + '" và mở khóa chương tiếp theo!');
    }
  }

  function scanVisibleSections() {
    if (document.visibilityState !== 'visible' || !document.hasFocus()) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    let changed = false;
    sectionEls.forEach((el) => {
      const idx = Number(el.dataset.lectureSection);
      if (visitedSet.has(idx)) return;
      const rect = el.getBoundingClientRect();
      // Section counts as viewed only when a meaningful portion enters viewport (never auto-complete offscreen sections)
      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(vh, rect.bottom);
      const overlap = visibleBottom - visibleTop;
      if (overlap >= Math.min(80, rect.height * 0.35)) {
        visitedSet.add(idx);
        changed = true;
      }
    });
    if (changed) {
      persist(true);
      updateStudyStatus(chapter, { ...record, milliseconds: record.milliseconds + pendingMs, percent: computeLecturePercent(), visitedSections: Array.from(visitedSet), totalSections });
    }
  }

  // IntersectionObserver for smooth real-time section reading coverage
  let observer = null;
  if (typeof IntersectionObserver === 'function' && sectionEls.length) {
    observer = new IntersectionObserver((entries) => {
      if (document.visibilityState !== 'visible' || !document.hasFocus()) return;
      let changed = false;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.lectureSection);
          if (!visitedSet.has(idx)) {
            visitedSet.add(idx);
            changed = true;
          }
        }
      }
      if (changed) {
        persist(true);
        updateStudyStatus(chapter, { ...record, milliseconds: record.milliseconds + pendingMs, percent: computeLecturePercent(), visitedSections: Array.from(visitedSet), totalSections });
      }
    }, { threshold: 0.25 });
    sectionEls.forEach((el) => observer.observe(el));
  }

  function tick() {
    const now = Date.now();
    const rawDelta = Math.max(0, now - lastTickAt);
    lastTickAt = now;
    // Cap delta to 2000ms so closed browser / OS sleep NEVER adds phantom time!
    const safeDelta = Math.min(rawDelta, 2000);

    const visible = document.visibilityState === 'visible';
    const focused = document.hasFocus();
    const idle = (now - lastActivityAt) >= studyIdleTimeoutMs;

    let statusText = '● Đang tính giờ';
    if (!visible || !focused) {
      statusText = '⏸ Tạm dừng (tab không hoạt động)';
      releaseTimerLease();
    } else if (idle) {
      statusText = '⏸ Tạm dừng (không có tương tác)';
      releaseTimerLease();
    } else if (!hasTimerLease()) {
      statusText = '⏸ Đang tính giờ ở tab khác';
    } else {
      pendingMs += safeDelta;
    }

    const effectiveMs = record.milliseconds + pendingMs;
    const reachedTargetNow = record.milliseconds < studyReadingTarget && effectiveMs >= studyReadingTarget;
    persist(reachedTargetNow);
    updateStudyStatus(chapter, {
      ...record,
      milliseconds: record.milliseconds + pendingMs,
      percent: computeLecturePercent(),
      visitedSections: Array.from(visitedSet),
      totalSections
    }, statusText);
  }

  ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart', 'click'].forEach((ev) => {
    window.addEventListener(ev, markActivity, { ...opts, passive: true });
  });
  window.addEventListener('scroll', scanVisibleSections, { ...opts, passive: true });
  window.addEventListener('focus', () => { markActivity(); lastTickAt = Date.now(); scanVisibleSections(); tick(); }, opts);
  window.addEventListener('blur', () => { persist(true); releaseTimerLease(); tick(); }, opts);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { markActivity(); lastTickAt = Date.now(); scanVisibleSections(); }
    else { persist(true); releaseTimerLease(); }
    tick();
  }, opts);
  window.addEventListener('pagehide', () => { persist(true); releaseTimerLease(); }, opts);
  window.addEventListener('beforeunload', () => { persist(true); releaseTimerLease(); }, opts);

  const timer = setInterval(tick, 1000);
  scanVisibleSections();
  tick();

  return () => {
    persist(true);
    releaseTimerLease();
    clearInterval(timer);
    observer?.disconnect();
    controller.abort();
  };
}

function bindStudentStudy() {
  if(typeof VSViz2D!=='undefined')VSViz2D.mountAll(app);
  const modelRoot=app.querySelector('#study-lab');
  if(!modelRoot&&!app.querySelector('.study-area'))return;
  const chapter=getStudyChapter();
  const idx=studyChapters.findIndex(c=>c.id===chapter.id);
  if(modelRoot)mountStudyModel(modelRoot,studyModels[idx]||studyModels[0]);
  if(currentRole()!=='student')return;
  if(app.querySelector('[data-study-reading]'))disposeStudyView=trackStudyReading(chapter,studyLearner());
  const quiz=app.querySelector('#study-quiz-form');
  if(quiz){
    quiz.addEventListener('change',event=>{
      if(event.target.hasAttribute('data-study-choice')){
        const fb=event.target.closest('fieldset')?.querySelector('[data-study-choice-feedback]');
        if(fb)fb.hidden=true;
      }
    });
  }
}
