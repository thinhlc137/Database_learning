'use strict';

window.HK261 = {
  create({ data, saved, persist, esc, content }) {
    const lessons = data.lessons;
    const lessonsById = new Map(lessons.map(lesson => [lesson.id, lesson]));
    const bank = [...data.checkpoints, ...data.mock];
    const questionsById = new Map(bank.map(question => [question.id, question]));
    const state = saved.hk261 ??= { answers: {}, wrong: {}, exam: null };
    const mockSize = data.mock.length;
    let timer;
    let currentView = '';
    let practiceIndex = 0;
    let practicePick;
    let reviewQueue = [];

    const lessonRoute = id => 'hk-' + id;
    const letters = 'ABCD';
    const countDone = () => lessons.filter(lesson => saved.done.includes(lessonRoute(lesson.id))).length;
    const isDone = lesson => saved.done.includes(lessonRoute(lesson.id));
    const chapterLessons = number => lessons.filter(lesson => lesson.chapter === number);
    const weight = number => chapterLessons(number).reduce((sum, lesson) => sum + lesson.questions, 0);
    const allWrong = () => bank.filter(question => state.wrong[question.id]);
    const recordAnswer = (question, answer) => {
      state.answers[question.id] = answer;
      if (answer === question.answer) delete state.wrong[question.id];
      else state.wrong[question.id] = true;
    };

    function markReady(html) {
      content.innerHTML = html;
      content.dataset.ready = 'true';
    }

    function home() {
      const next = lessons.find(lesson => !isDone(lesson)) || lessons[0];
      const recent = lessons.find(lesson => lessonRoute(lesson.id) === saved.hkLast);
      const resume = recent && !isDone(recent) ? recent : next;
      const done = countDone();
      const total = lessons.length;
      const modes = [
        ['map', 'map', 'Bản đồ kiến thức', 'Đi theo 7 chương của ma trận, từ DBMS đến bảo mật.'],
        ['practice', 'practice', 'Luyện theo chủ đề', 'Chọn đáp án, kiểm tra và hiểu vì sao ngay sau mỗi câu.'],
        ['mock', 'timer', 'Thi thử HK261', '50 câu trong 90 phút. Xem lời giải sau khi nộp bài.'],
        ['review', 'review', 'Ôn lại câu sai', 'Làm lại câu đã sai từ phần luyện và đề thi thử.'],
      ];
      markReady(`
        <section class="study-hero">
          <div class="hero-copy">
            <span class="study-pill">Ôn thi cuối kỳ · HK261</span>
            <h1>Học lại<br>Hệ Cơ Sở Dữ Liệu.</h1>
            <p>Đi từ khái niệm đầu tiên đến lúc tự đọc sơ đồ, dự đoán kết quả SQL và giải trọn đề.</p>
            <div class="study-actions">
              <a class="button primary" href="#${lessonRoute(resume.id)}">${saved.hkLast || done ? 'Tiếp tục học' : 'Bắt đầu từ Chương 1'} <span aria-hidden="true">→</span></a>
              <a class="button" href="#map">Xem bản đồ <span aria-hidden="true">↘</span></a>
            </div>
          </div>
          <div class="hero-diagram" aria-label="Ví dụ liên kết một đơn vị với nhiều lớp học">
            <div class="diagram-caption"><span></span>Lược đồ quan hệ</div>
            <div class="diagram-tables">
              <div class="diagram-table"><b>DON_VI</b><span><i>PK</i> ma_dv</span><span>ten_don_vi</span></div>
              <div class="diagram-join" aria-hidden="true"><span>1</span><b></b><span>N</span></div>
              <div class="diagram-table"><b>LOP_HOC</b><span><i>PK</i> ma_lop</span><span><i>FK</i> ma_dv</span></div>
            </div>
            <div class="diagram-query"><b>SELECT</b> l.ma_lop<br><b>FROM</b> LOP_HOC l <b>JOIN</b> DON_VI d<br>&nbsp; <b>ON</b> l.ma_dv = d.ma_dv</div>
          </div>
        </section>
        <section class="study-metrics" aria-label="Tiến độ và cấu trúc thi">
          <div><span>Bài đã học</span><strong>${done}/${total}</strong><progress max="${total}" value="${done}" aria-label="Số bài đã học"></progress></div>
          <div><span>Câu trắc nghiệm</span><strong>${mockSize}</strong><small>Mỗi câu chọn một đáp án</small></div>
          <div><span>Thời gian thi</span><strong>${data.durationMinutes}<small> phút</small></strong><small>${data.allowedSheets} tờ A4 tham khảo</small></div>
        </section>
        <div class="study-section-heading"><h2>Cách học</h2><a href="#hk-revision">Bẫy khi thi &amp; 2 tờ A4 →</a></div>
        <section class="study-modes" aria-label="Cách học">
          ${modes.map(([route, symbol, title, description]) => `
            <a href="#${route}" class="study-mode mode-${route}">
              <span class="mode-icon" aria-hidden="true">${icon(symbol)}</span>
              <div><h3>${title}</h3><p>${description}</p></div><span class="mode-arrow" aria-hidden="true">↗</span>
            </a>`).join('')}
        </section>
        <div class="study-section-heading"><h2>Lộ trình 7 chương</h2><a href="#map">Toàn bộ chủ đề →</a></div>
        <section class="roadmap-home" aria-label="Lộ trình 7 chương">
          ${data.chapters.map(chapter => `<a class="chapter-card roadmap-row" href="#chapter-${chapter.number}">
            <span class="chapter-marker" aria-hidden="true">${String(chapter.number).padStart(2, '0')}</span>
            <div><h3>${esc(chapter.title)}</h3><p>${esc(chapter.description)}</p></div>
            <span class="weight-chip">${weight(chapter.number)} câu</span><span class="mode-arrow" aria-hidden="true">→</span>
          </a>`).join('')}
        </section>`);
    }

    function roadmap(selected) {
      const chapters = selected ? data.chapters.filter(chapter => chapter.number === selected) : data.chapters;
      if (!chapters.length) return false;
      const chapter = selected ? chapters[0] : null;
      markReady(`
        <div class="page-header study-page-header">
          <a class="study-back" href="#${chapter ? 'map' : 'home'}">← ${chapter ? 'Bản đồ kiến thức' : 'Tổng quan'}</a>
          <h1>${chapter ? esc(chapter.title) : 'Bản đồ kiến thức HK261'}</h1>
          <p class="page-subtitle">${chapter ? esc(chapter.description) : '14 chủ đề theo đúng thứ tự ma trận. Số câu bên cạnh mỗi bài là trọng số của đề HK261.'}</p>
        </div>
        <section class="roadmap-detailed" aria-label="Nội dung chương">
        ${chapters.map(entry => {
          const items = chapterLessons(entry.number);
          const completed = items.filter(isDone).length;
          return `<section class="panel chapter-panel">
            <div class="chapter-panel-head">
              <div><span class="study-kicker">Chương ${String(entry.number).padStart(2, '0')} · ${completed}/${items.length} bài đã học</span>
              <h2>${esc(entry.title)}</h2></div>
              <span class="weight-chip">${weight(entry.number)}/${mockSize} câu</span>
            </div>
            <div class="chapter-skills">${entry.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}</div>
            ${items.map(lesson => `<a class="lesson-row" href="#${lessonRoute(lesson.id)}">
              <span class="lesson-state" aria-label="${isDone(lesson) ? 'Đã học' : 'Chưa học'}">${isDone(lesson) ? '✓' : '○'}</span>
              <div><h3>${esc(lesson.title)}</h3><p>${esc(lesson.objective)}</p></div>
              <span class="weight-chip">${lesson.questions} câu</span><span aria-hidden="true">→</span>
            </a>`).join('')}
            <div class="chapter-panel-action"><a href="#practice/chapter-${entry.number}">Luyện chương ${entry.number} →</a></div>
          </section>`;
        }).join('')}
        </section>`);
      return true;
    }

    function icon(name) {
      const symbols = {
        map: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',
        practice: '<path d="M4 7h16M4 12h11m-11 5h8m4 0 2 2 4-4"/>',
        timer: '<circle cx="12" cy="13" r="8"/><path d="M10 2h4m-2 15v-4l3-3"/>',
        review: '<path d="M4 5v5h5M5 10a8 8 0 1 1 1 9m4-6 2 2 4-4"/>',
      };
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
    }

    function questionPanel(question, selected, feedback) {
      const result = feedback && (selected === question.answer ? 'Đúng' : selected === undefined ? 'Bỏ trống' : 'Chưa đúng');
      return `<p class="study-kicker">${esc(lessonsById.get(question.topic).title)}</p>
        <h2 id="question-title">${esc(question.prompt)}</h2>
        ${question.context ? `<pre class="question-context">${esc(question.context)}</pre>` : ''}
        <div class="study-options" role="group" aria-labelledby="question-title">
        ${question.choices.map((choice, index) => `
          <button class="study-option ${feedback && index === question.answer ? 'is-correct' : ''}
            ${feedback && selected === index && selected !== question.answer ? 'is-wrong' : ''}"
            data-choice="${index}" aria-pressed="${selected === index}" ${feedback ? 'disabled' : ''}>
            <span class="option-letter">${letters[index]}</span><span>${esc(choice)}</span>
          </button>`).join('')}
        </div>
        ${feedback ? `<div class="study-feedback ${selected === question.answer ? 'good' : 'retry'}" role="status">
          <strong>${result} · Đáp án ${letters[question.answer]}</strong><p>${esc(question.explanation)}</p>
          <a href="#${lessonRoute(question.topic)}">Đọc lại bài này →</a>
        </div>` : ''}`;
    }

    function chapterFilter(value) {
      if (value.startsWith('chapter-')) {
        const chapter = Number(value.slice(8));
        return data.chapters.some(item => item.number === chapter) ? chapter : null;
      }
      return null;
    }

    function practice(filter, review = false) {
      const chapter = chapterFilter(filter);
      const checkpoint = filter.startsWith('checkpoint/') ? filter.slice(11) : '';
      const topic = lessonsById.has(filter) ? filter : checkpoint;
      const pool = review ? reviewQueue.map(id => questionsById.get(id)) :
        bank.filter(q => (chapter ? lessonsById.get(q.topic).chapter === chapter : !topic || q.topic === topic)
          && (!checkpoint || q.id.startsWith('CP')));
      const title = review ? 'Ôn lại câu sai' : 'Luyện theo chủ đề';
      const heading = `<div class="page-header study-page-header"><a class="study-back" href="#home">← Tổng quan</a>
        <h1>${title}</h1><p class="page-subtitle">${review
          ? 'Câu trả lời đúng sẽ được bỏ khỏi danh sách cần ôn.'
          : 'Chọn một đáp án rồi kiểm tra. Xem giải thích trước khi chuyển câu.'}</p></div>`;
      if (!pool.length) {
        markReady(heading + `<section class="panel study-empty"><h2>${review ? 'Chưa có câu sai cần ôn' : 'Chưa có câu hỏi cho bộ lọc này'}</h2>
          <a href="#practice" class="button primary">Mở phòng luyện →</a><a href="#mock" class="button">Thi thử HK261</a></section>`);
        return;
      }
      practiceIndex = Math.min(practiceIndex, pool.length - 1);
      const question = pool[practiceIndex];
      const previous = state.answers[question.id];
      const checked = review ? reviewChecks.has(question.id) : previous !== undefined;
      const selected = checked ? previous : practicePick;
      markReady(heading + `<div class="study-quiz-layout">
        <section class="panel study-question" aria-label="Câu hỏi">
          <div class="quiz-position"><span>Câu ${practiceIndex + 1} / ${pool.length}</span><span>${esc(question.id)}</span></div>
          ${questionPanel(question, selected, checked)}
          <div class="study-quiz-actions">
            <button id="study-prev" ${practiceIndex === 0 ? 'disabled' : ''}>← Trước</button>
            ${checked && !review ? '<button id="study-retry">Làm lại câu này</button>' :
              !checked ? `<button class="primary" id="study-check" ${selected === undefined ? 'disabled' : ''}>Kiểm tra</button>` : ''}
            <button id="study-next" ${practiceIndex === pool.length - 1 ? 'disabled' : ''}>Tiếp →</button>
          </div>
        </section>
        <aside class="panel study-quiz-aside">
          <h2>${review ? 'Tiến độ ôn sai' : 'Chọn nội dung'}</h2>
          ${review ? `<p>${allWrong().length} câu còn trong sổ cần ôn.</p>` :
            `<label class="field study-filter"><span>Chủ đề hoặc chương</span>
              <select id="study-filter"><option value="all">Tất cả · ${bank.length} câu</option>
                ${data.chapters.map(entry => `<option value="chapter-${entry.number}" ${chapter === entry.number ? 'selected' : ''}>Chương ${entry.number} · ${esc(entry.title)}</option>`).join('')}
                ${lessons.map(lesson => `<option value="${lesson.id}" ${topic === lesson.id ? 'selected' : ''}>${esc(lesson.title)}</option>`).join('')}
              </select></label>
              ${checkpoint ? '<p>Đang làm câu kiểm tra cuối bài.</p>' : ''}`}
          ${questionMap(pool, practiceIndex, q => state.answers[q.id] === undefined ? '' : state.wrong[q.id] ? 'missed' : 'answered')}
          <div class="study-aside-links"><a href="#${review ? 'practice' : 'review'}">${review ? 'Luyện theo chủ đề' : 'Mở sổ câu sai'} →</a>
          <a href="#mock">Thi thử theo ma trận →</a></div>
        </aside>
      </div>`);

      const render = () => practice(filter, review);
      const move = index => {
        practiceIndex = index;
        practicePick = undefined;
        render();
        focusQuestion();
      };
      connectChoices(index => {
        practicePick = index;
        render();
        focusChoice(index);
      });
      connect('#study-prev', () => move(practiceIndex - 1));
      connect('#study-next', () => move(practiceIndex + 1));
      connect('#study-check', () => {
        recordAnswer(question, practicePick);
        if (review) reviewChecks.add(question.id);
        persist();
        render();
        focusFeedback();
      });
      connect('#study-retry', () => {
        delete state.answers[question.id];
        practicePick = undefined;
        persist();
        render();
        focusChoice(0);
      });
      connectMap(move);
      const select = content.querySelector('#study-filter');
      if (select) select.onchange = () => { location.hash = 'practice/' + select.value; };
    }

    const reviewChecks = new Set();

    function questionMap(pool, selected, status, flags = {}) {
      return `<div class="study-question-map" aria-label="Danh sách câu hỏi">
        ${pool.map((question, index) => `<button data-jump="${index}" class="${status(question)} ${flags[question.id] ? 'flagged' : ''}"
          ${selected === index ? 'aria-current="step"' : ''} aria-label="Câu ${index + 1}${flags[question.id] ? ', đánh dấu' : ''}">${index + 1}</button>`).join('')}
      </div>`;
    }

    function shuffled(ids) {
      const shuffledIds = [...ids];
      for (let index = shuffledIds.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [shuffledIds[index], shuffledIds[other]] = [shuffledIds[other], shuffledIds[index]];
      }
      return shuffledIds;
    }

    function submitExam(timedOut) {
      const exam = state.exam;
      if (!exam || exam.submitted) return;
      exam.submitted = true;
      exam.timedOut = timedOut;
      exam.position = 0;
      for (const id of exam.ids) {
        const answer = exam.answers[id];
        if (answer !== undefined) recordAnswer(questionsById.get(id), answer);
      }
      persist();
    }

    function stopClock() {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    }

    function onRoute() {
      stopClock();
      if (state.exam && !state.exam.submitted && state.exam.deadline <= Date.now()) submitExam(true);
    }

    function mock() {
      const exam = state.exam;
      const intro = `<div class="page-header study-page-header"><a class="study-back" href="#home">← Tổng quan</a>
        <h1>Thi thử HK261</h1><p class="page-subtitle">${mockSize} câu · ${data.durationMinutes} phút · Mỗi câu chọn một đáp án đúng nhất.</p></div>`;
      if (!exam) {
        markReady(intro + `<section class="panel exam-start"><h2>Đề mô phỏng theo ma trận</h2>
          <p>Đồng hồ bắt đầu khi bấm vào thi. Có thể quay lại câu và đánh dấu câu khó. Bài đang làm được lưu trên trình duyệt.</p>
          <div class="exam-weights">${data.chapters.map(chapter => `<div><span>${esc(chapter.title)}</span><strong>${weight(chapter.number)}</strong></div>`).join('')}</div>
          <button class="primary" id="start-exam">Bắt đầu làm bài →</button></section>`);
        connect('#start-exam', () => {
          state.exam = { ids: shuffled(data.mock.map(q => q.id)), answers: {}, flags: {}, position: 0,
            deadline: Date.now() + data.durationMinutes * 60 * 1000, submitted: false };
          persist();
          mock();
        });
        return;
      }
      const pool = exam.ids.map(id => questionsById.get(id));
      const answered = Object.keys(exam.answers).length;
      const question = pool[exam.position];
      const correct = pool.filter(q => exam.answers[q.id] === q.answer).length;
      const selected = exam.answers[question.id];
      const heading = exam.submitted ? `<div class="panel exam-result">
        <div><p class="study-kicker">${exam.timedOut ? 'Đã hết giờ' : 'Đã nộp bài'}</p>
        <h2>${correct}/${mockSize} câu đúng</h2><p>${answered} đã trả lời · ${mockSize - answered} bỏ trống</p></div>
        <div><a class="button" href="#review">Ôn câu sai →</a></div></div>` : '';
      markReady(intro + heading + `
        <div class="study-quiz-layout">
          <section class="panel study-question" aria-label="Câu hỏi">
            <div class="quiz-position"><span>Câu ${exam.position + 1} / ${mockSize}</span>
              ${exam.submitted ? '' : `<button id="flag-question" aria-pressed="${!!exam.flags[question.id]}">${exam.flags[question.id] ? '⚑ Đã đánh dấu' : '⚐ Đánh dấu'}</button>`}
            </div>
            ${questionPanel(question, selected, exam.submitted)}
            <div class="study-quiz-actions">
              <button id="study-prev" ${exam.position === 0 ? 'disabled' : ''}>← Trước</button>
              ${!exam.submitted && selected !== undefined ? '<button id="clear-answer">Bỏ chọn</button>' : ''}
              <button id="study-next" ${exam.position === mockSize - 1 ? 'disabled' : ''}>Tiếp →</button>
            </div>
          </section>
          <aside class="panel study-quiz-aside">
            ${exam.submitted ? '<h2>Kết quả từng câu</h2>' : `<h2>Thời gian còn lại</h2><div class="exam-clock" id="exam-clock" role="timer"></div>`}
            <p>${answered}/${mockSize} đã trả lời${exam.submitted ? '' : ` · ${Object.keys(exam.flags).length} đánh dấu`}</p>
            ${questionMap(pool, exam.position, q => exam.answers[q.id] === undefined ? '' :
              exam.submitted && exam.answers[q.id] !== q.answer ? 'missed' : 'answered', exam.flags)}
            ${exam.submitted ? `<details class="exam-restart"><summary>Làm lại đề</summary>
                <p>Lượt mới sẽ thay bảng kết quả hiện tại. Câu sai vẫn có trong sổ ôn.</p>
                <button id="new-exam">Tạo lượt mới</button></details>`
              : '<button class="primary" id="finish-exam">Nộp bài</button>'}
          </aside>
        </div>
        ${exam.submitted ? examBreakdown(pool, exam.answers) : `
          <dialog class="study-submit-dialog" id="submit-exam">
            <form method="dialog">
              <h2>Nộp bài thi thử?</h2><p>Đã trả lời ${answered}/${mockSize} câu. ${mockSize - answered} câu còn trống.</p>
              <div class="study-quiz-actions"><button value="cancel" autofocus>Tiếp tục làm</button>
              <button class="primary" value="submit">Nộp và xem điểm</button></div>
            </form>
          </dialog>`}`);
      const move = index => {
        exam.position = index;
        persist();
        mock();
        focusQuestion();
      };
      connect('#study-prev', () => move(exam.position - 1));
      connect('#study-next', () => move(exam.position + 1));
      connectMap(move);
      if (exam.submitted) {
        connect('#new-exam', () => {
          state.exam = null;
          persist();
          mock();
        });
        return;
      }
      connectChoices(index => {
        exam.answers[question.id] = index;
        persist();
        mock();
        focusChoice(index);
      });
      connect('#clear-answer', () => {
        delete exam.answers[question.id];
        persist();
        mock();
        focusChoice(0);
      });
      connect('#flag-question', () => {
        if (exam.flags[question.id]) delete exam.flags[question.id];
        else exam.flags[question.id] = true;
        persist();
        mock();
        content.querySelector('#flag-question')?.focus();
      });
      const dialog = content.querySelector('#submit-exam');
      connect('#finish-exam', () => dialog.showModal());
      dialog.querySelector('form').onsubmit = event => {
        event.preventDefault();
        dialog.close();
        if (event.submitter?.value !== 'submit') return;
        submitExam(exam.deadline <= Date.now());
        mock();
      };
      startClock(exam);
    }

    function examBreakdown(pool, answers) {
      return `<section class="panel exam-summary"><h2>Kết quả theo chương</h2>
        <div class="exam-weights">${data.chapters.map(chapter => {
          const questions = pool.filter(q => lessonsById.get(q.topic).chapter === chapter.number);
          const correct = questions.filter(q => answers[q.id] === q.answer).length;
          return `<a href="#chapter-${chapter.number}"><span>${esc(chapter.title)}</span><strong>${correct}/${questions.length}</strong></a>`;
        }).join('')}</div></section>`;
    }

    function startClock(exam) {
      stopClock();
      const clock = content.querySelector('#exam-clock');
      const tick = () => {
        const seconds = Math.max(0, Math.ceil((exam.deadline - Date.now()) / 1000));
        const minutes = Math.floor(seconds / 60);
        clock.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
        clock.classList.toggle('low-time', minutes < 5);
        if (seconds === 0) {
          stopClock();
          submitExam(true);
          mock();
        }
      };
      timer = window.setInterval(tick, 250);
      tick();
    }

    function connect(selector, callback) {
      const button = content.querySelector(selector);
      if (button) button.onclick = callback;
    }

    function connectChoices(callback) {
      content.querySelectorAll('[data-choice]:not(:disabled)').forEach(button => {
        button.onclick = () => callback(Number(button.dataset.choice));
      });
    }

    function connectMap(callback) {
      content.querySelectorAll('[data-jump]').forEach(button => {
        button.onclick = () => callback(Number(button.dataset.jump));
      });
    }

    function focusQuestion() {
      const title = content.querySelector('#question-title');
      if (title) {
        title.tabIndex = -1;
        title.focus();
      }
    }

    function focusChoice(index) {
      content.querySelector(`[data-choice="${index}"]`)?.focus({ preventScroll: true });
    }

    function focusFeedback() {
      const feedback = content.querySelector('.study-feedback');
      if (feedback) {
        feedback.tabIndex = -1;
        feedback.focus();
      }
    }

    function handle(id) {
      onRoute();
      if (currentView !== id) {
        currentView = id;
        practiceIndex = 0;
        practicePick = undefined;
        if (id === 'review') {
          reviewQueue = allWrong().map(question => question.id);
          reviewChecks.clear();
        }
      }
      if (id === 'home') home();
      else if (id === 'map') roadmap();
      else if (/^chapter-[1-7]$/.test(id)) return roadmap(Number(id.slice(8)));
      else if (id === 'mock') mock();
      else if (id === 'review') practice('all', true);
      else if (id === 'practice' || id.startsWith('practice/')) practice(id.slice(9) || 'all');
      else return false;
      return true;
    }

    return { handle, countDone, lessons, lessonsById, chapterLessons, weight, lessonRoute };
  }
};
