/* 7. sınıf matematik alanı — ders kitabının bölüm akışını izleyen çalışma alanı.
   Her hafta kitaptaki sırayla ilerler:
   NELER BİLİYORUZ? → BAŞLAYALIM → ÖĞRENELİM (BİLGİ KUTUSU) → DÜŞÜN-TARTIŞ-AÇIKLA →
   KATIL-UYGULA-KEŞFET → PROBLEM → PERFORMANS GÖREVİ → NELER ÖĞRENDİK? → TEMA ÖLÇME.
   Etkinlik = soru: her soruda yazılı açıklama zorunludur, değerlendirme yapay zekâ ile yapılır.
   Sahne ve şekiller yerel SVG motorlarıyla çizilir; sürgüler çizimin altındadır. */
(() => {
  'use strict';

  const CONTENT = window.MATEMATIK_CONTENT;
  const KITAP = window.MATEMATIK_KITAP;
  if (!CONTENT || !KITAP) return;

  const STORAGE_KEY = 'emr7lect.matematik.v1';
  const EXAM_BY_WEEK = Object.freeze({ 8: '5 Kasım 2026' });
  const THEME_BY_ID = new Map(CONTENT.themes.map((theme) => [theme.id, theme]));

  const STAGE = Object.freeze({
    warmup: 'NELER BİLİYORUZ?',
    start: 'BAŞLAYALIM',
    learn: 'ÖĞRENELİM',
    discuss: 'DÜŞÜN-TARTIŞ-AÇIKLA',
    explore: 'KATIL-UYGULA-KEŞFET',
    practice: 'UYGULAYALIM',
    problem: 'PROBLEM',
  });

  const STAGE_NOTE = Object.freeze({
    warmup: 'Önceki bilgilerini yokla; cevabı yazmadan geçme.',
    start: 'Kitabın açılış etkinliği. Soruyu kendi cümlelerinle yeniden kur.',
    learn: 'Konu anlatımı ve bilgi kutuları; her kutu bir kuralı tek başına anlatır.',
    discuss: 'Tartışma sorusu: düşünceni gerekçesiyle açıkla.',
    explore: 'Katıl, uygula, keşfet: ölç, çiz, kaydet.',
    practice: 'Uygulayalım: öğrendiğin kuralı alıştırmalarla pekiştir.',
    problem: 'Problem çözme basamakları: anla → planla → çöz → kontrol et.',
  });

  let state = loadState();
  let currentWeek = null;

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        return {
          done: Array.isArray(parsed.done) ? parsed.done.filter(Number.isFinite) : [],
          checks: parsed.checks && typeof parsed.checks === 'object' ? parsed.checks : {},
        };
      }
    } catch (error) { /* bozuk kayıt: sıfırdan başla */ }
    return { done: [], checks: {} };
  }

  function saveState() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) { /* kota dolu olabilir */ }
  }

  const escapeHTML = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const MATH = window.MATEMATIK_MATH || null;
  const typeset = (segment) => {
    if (MATH && typeof MATH.render === 'function') {
      try { return MATH.render(segment); } catch (error) { /* dizgi hatasında düz metne dön */ }
    }
    return escapeHTML(segment);
  };

  function rich(value) {
    const text = value == null ? '' : String(value);
    return text.split(/(\*\*[^*]+\*\*)/g).map((segment) => (
      segment.length > 4 && segment.startsWith('**') && segment.endsWith('**')
        ? `<strong>${typeset(segment.slice(2, -2))}</strong>`
        : typeset(segment)
    )).join('');
  }

  const weekById = (id) => CONTENT.weeks.find((week) => week.id === Number(id)) || null;
  const bookOf = (id) => KITAP.weeks[Number(id)] || null;

  function renderWeekList() {
    const list = document.getElementById('mathWeekList');
    if (!list) return;
    const groups = CONTENT.themes.map((theme) => {
      const weeks = CONTENT.weeks.filter((week) => week.theme === theme.id);
      const buttons = weeks.map((week) => {
        const done = state.done.includes(week.id);
        const exam = EXAM_BY_WEEK[week.id];
        return `<button type="button" class="math-week-btn${done ? ' is-done' : ''}" data-math-week="${week.id}">
          <span class="math-week-no">${week.id}</span>
          <span class="math-week-meta">
            <span class="math-week-topic">${escapeHTML(week.topic)}</span>
            <span class="math-week-date">${escapeHTML(week.date)}</span>
            ${exam ? `<span class="math-week-exam">1. sınav (${exam})</span>` : ''}
          </span>
        </button>`;
      }).join('');
      return `<div class="math-theme">
        <p class="math-theme-title"><span>${theme.no}. Tema</span>${escapeHTML(theme.short)}</p>
        <div class="math-week-list">${buttons}</div>
      </div>`;
    }).join('');
    list.innerHTML = groups;
    list.querySelectorAll('[data-math-week]').forEach((button) => {
      button.addEventListener('click', () => selectWeek(Number(button.dataset.mathWeek)));
    });
  }

  function renderProgress() {
    const bar = document.getElementById('mathProgressBar');
    const text = document.getElementById('mathProgressText');
    if (!bar || !text) return;
    const total = CONTENT.weeks.length;
    const done = state.done.length;
    bar.style.width = `${Math.round((done / total) * 100)}%`;
    text.textContent = `${done} / ${total} hafta tamamlandı`;
    const track = document.getElementById('mathProgressTrack');
    if (track) track.setAttribute('aria-valuenow', String(done));
  }

  /* ---------------- Bölüm parçaları ---------------- */

  function sceneFrame(scene, id) {
    if (!scene || !window.MATEMATIK_SAHNE2) return '';
    /* GeoGebra yalnız üç boyutlu cisimlerde: diğer sahneler yerel çizim. */
    const canGeo = Boolean(window.MATEMATIK_GEOGEBRA && window.MATEMATIK_GEOGEBRA.supports(scene));
    const tip = canGeo
      ? 'Cismi parmağınla döndür; alttaki düğmelerle ön, yan ve üst görünüme geç.'
      : 'Sürgüler çizimin altında; bazı noktaları doğrudan sürükleyebilirsin.';
    return `<div class="math-scene-frame">
      <div class="math-scene-stage" id="${id}-stage"></div>
      <div class="math-scene-controls" id="${id}-controls"></div>
    </div>
    <div class="math-scene-actions">
      <button type="button" id="${id}-reset">Başa al</button>
      <button type="button" id="${id}-engine" hidden>Yerel çizime geç</button>
      <span class="math-scene-tip">${tip}</span>
    </div>
    <p class="math-scene-status" id="${id}-status" role="status" aria-live="polite"></p>
    ${canGeo ? `<p class="math-ggb-credit" id="${id}-credit" hidden>GeoGebra® — geogebra.org · ticari olmayan kullanım, atıf ile.</p>` : ''}`;
  }

  function figureBlock(figure) {
    if (!figure || !window.MATEMATIK_FIGURE) return '';
    const svg = window.MATEMATIK_FIGURE.render(figure.type, figure.options || {});
    return svg ? `<figure class="math-check-figure">${svg}</figure>` : '';
  }

  function boxesMarkup(boxes) {
    if (!Array.isArray(boxes) || !boxes.length) return '';
    return `<div class="math-knowledge">
      <p class="math-knowledge-title">BİLGİ KUTUSU</p>
      <div class="math-knowledge-grid">
        ${boxes.map((box) => `<div class="math-knowledge-box">
          <p class="math-knowledge-head">${rich(box.title)}</p>
          <p>${rich(box.body)}</p>
        </div>`).join('')}
      </div>
    </div>`;
  }

  function blocksMarkup(blocks, scenes) {
    if (!Array.isArray(blocks) || !blocks.length) return '';
    return blocks.map((block, index) => {
      const sceneId = `mathSceneInline-${scenes.week}-${scenes.stage}-${index}`;
      if (block.scene) scenes.list.push({ scene: block.scene, id: sceneId });
      return `<div class="math-block">
        <h4>${rich(block.heading)}</h4>
        ${(block.paragraphs || []).map((paragraph) => `<p>${rich(paragraph)}</p>`).join('')}
        ${block.scene ? sceneFrame(block.scene, sceneId) : ''}
        ${block.figure ? figureBlock(block.figure) : ''}
      </div>`;
    }).join('');
  }

  /* Çözüm aşama aşama açılır: önce yol haritası ve ilk iki basamak (Anla, Planla)
     görünür; hesaplı basamaklar ve sonuç “Cevabı göster” ile açılır. */
  function stepsMarkup(steps, result) {
    /* Yalnız çözüm adımları (başlık + gövde). KATIL-UYGULA adımları soru biçimindedir
       ve etkinlik olarak çizilir; burada tekrar edilirse numaralar boş kalır. */
    const list = (Array.isArray(steps) ? steps : []).filter((step) => step && step.title && step.body);
    if (!list.length) return '';
    steps = list;
    const roadmap = steps.map((step, index) => `<li><span>${index + 1}</span>${rich(step.title)}</li>`).join('');
    const visible = steps.slice(0, 2);
    const hidden = steps.slice(2);
    const openList = visible.length
      ? `<ol class="math-example-steps">${visible.map((step) => `<li><strong>${rich(step.title)}:</strong> ${rich(step.body)}</li>`).join('')}</ol>`
      : '';
    const rest = hidden.length || result
      ? `<details class="math-solution">
      <summary>Cevabı göster</summary>
      ${hidden.length ? `<ol class="math-example-steps">${hidden.map((step) => `<li><strong>${rich(step.title)}:</strong> ${rich(step.body)}</li>`).join('')}</ol>` : ''}
      ${result ? `<p class="math-example-answer"><span>Sonuç</span>${rich(result)}</p>` : ''}
    </details>`
      : '';
    return `<div class="math-solution-flow">
      <ol class="math-solution-map" aria-label="Çözüm basamakları">${roadmap}</ol>
      ${openList}
      ${rest}
    </div>`;
  }

  /* Doğru / yanlış cümleleri: tek görselin altında alt alta cümleler, her
     cümlenin yanında iki kutu. Cevap anahtarı sayfaya hiç yazılmaz; “Kontrol
     et” yalnız hangi cümlelerin yeniden düşünülmesi gerektiğini söyler.
     İşaretlemeler bu tarayıcıda saklanır. */
  const STATEMENT_KEY = 'emr7lect.matematik.dogruyanlis.v1';

  function statementStore() {
    try {
      const raw = window.localStorage.getItem(STATEMENT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (error) { /* depolama kapalı */ }
    return {};
  }

  function saveStatements(data) {
    try { window.localStorage.setItem(STATEMENT_KEY, JSON.stringify(data)); } catch (error) { /* kota */ }
  }

  function statementsMarkup(stage, key) {
    const list = Array.isArray(stage.statements) ? stage.statements : [];
    if (!list.length) return '';
    const saved = statementStore()[key] || {};
    const rows = list.map((item, index) => {
      const pick = saved[index] === undefined ? '' : (saved[index] ? 'dogru' : 'yanlis');
      const radio = (value, label) => `<label class="math-dy-pick">
          <input type="radio" name="dy-${key}-${index}" value="${value}" data-dy-index="${index}" data-dy-value="${value}"${pick === value ? ' checked' : ''}>
          <span>${label}</span>
        </label>`;
      return `<li class="math-dy-row" data-dy-row="${index}">
        <span class="math-dy-text">${rich(item.text)}</span>
        <span class="math-dy-picks">${radio('dogru', 'Doğru')}${radio('yanlis', 'Yanlış')}</span>
        <span class="math-dy-mark" data-dy-mark="${index}" aria-live="polite"></span>
      </li>`;
    }).join('');
    return `<div class="math-dy" data-dy-key="${escapeHTML(key)}">
      <p class="math-knowledge-title">DOĞRU MU, YANLIŞ MI?</p>
      <ol class="math-dy-list">${rows}</ol>
      <div class="math-dy-actions">
        <button type="button" class="math-dy-check">Kontrol et</button>
        <button type="button" class="math-dy-clear">İşaretleri sil</button>
      </div>
      <p class="math-dy-status" role="status" aria-live="polite"></p>
    </div>`;
  }

  function bindStatements(week) {
    const list = Array.isArray(bookOf(week.id) && bookOf(week.id).stages) ? bookOf(week.id).stages : [];
    list.forEach((stage, index) => {
      const items = Array.isArray(stage.statements) ? stage.statements : [];
      if (!items.length) return;
      /* Anahtar, çizimdeki `data-dy-key` ile birebir aynı olmalı. */
      const key = `m${week.id}-${index}`;
      const host = document.querySelector(`[data-dy-key="${key}"]`);
      if (!host || host.dataset.bound === '1') return;
      host.dataset.bound = '1';
      const status = host.querySelector('.math-dy-status');
      host.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.addEventListener('change', () => {
          const data = statementStore();
          data[key] = data[key] || {};
          data[key][Number(input.dataset.dyIndex)] = input.dataset.dyValue === 'dogru';
          saveStatements(data);
          const mark = host.querySelector(`[data-dy-mark="${input.dataset.dyIndex}"]`);
          if (mark) mark.textContent = '';
          if (status) status.textContent = 'İşaretlemen kaydedildi.';
        });
      });
      const check = host.querySelector('.math-dy-check');
      if (check) {
        check.addEventListener('click', () => {
          const data = statementStore();
          const answers = data[key] || {};
          const missing = items.map((item, index2) => (answers[index2] === undefined ? index2 + 1 : 0)).filter(Boolean);
          items.forEach((item, index2) => {
            const mark = host.querySelector(`[data-dy-mark="${index2}"]`);
            if (!mark) return;
            if (answers[index2] === undefined) { mark.textContent = '—'; return; }
            mark.textContent = answers[index2] === Boolean(item.answer) ? '✓' : '✗';
          });
          if (missing.length) {
            if (status) status.textContent = `${missing.join(', ')}. cümleyi işaretlemedin; kutulardan birini seç.`;
            return;
          }
          const wrong = items.map((item, index2) => (answers[index2] === Boolean(item.answer) ? 0 : index2 + 1)).filter(Boolean);
          if (status) {
            status.textContent = wrong.length
              ? `${items.length - wrong.length}/${items.length} doğru. ${wrong.join(', ')}. cümleyi yeniden düşün: katlanınca yüzler nereye geliyor?`
              : `${items.length}/${items.length} doğru. Cümlelerin hepsi yerinde.`;
          }
        });
      }
      const clear = host.querySelector('.math-dy-clear');
      if (clear) {
        clear.addEventListener('click', () => {
          const data = statementStore();
          delete data[key];
          saveStatements(data);
          host.querySelectorAll('input[type="radio"]').forEach((input) => { input.checked = false; });
          host.querySelectorAll('[data-dy-mark]').forEach((mark) => { mark.textContent = ''; });
          if (status) status.textContent = 'İşaretler silindi.';
        });
      }
    });
  }

  function stageCard(week, stage, index, scenes) {
    const label = STAGE[stage.kind] || 'ETKİNLİK';
    const sceneId = `mathScene-${week.id}-${index}`;
    if (stage.scene) scenes.list.push({ scene: stage.scene, id: sceneId });
    const questions = (window.MATEMATIK_ETKINLIKLER
      ? window.MATEMATIK_ETKINLIKLER.forStage(week.id, index) : []);
    const questionHost = questions.length
      ? `<div class="math-etkinlik-list math-activities" id="mathQuestions-${week.id}-${index}"></div>`
      : '';
    return `<section class="math-card math-stage-card" data-kind="${stage.kind}" aria-labelledby="mathStage-${week.id}-${index}">
      <h3 id="mathStage-${week.id}-${index}"><span class="math-step">${index + 1}</span><span class="math-scene-kind">${label}</span><span class="math-scene-name">${rich(stage.title || '')}</span></h3>
      <p class="math-note">${STAGE_NOTE[stage.kind] || ''}</p>
      ${(stage.context || []).map((paragraph) => `<p class="math-stage-context">${rich(paragraph)}</p>`).join('')}
      ${stage.materials ? `<p class="math-materials"><strong>Malzeme:</strong> ${rich(stage.materials)}</p>` : ''}
      ${stage.intro ? stage.intro.map((paragraph) => `<p class="math-stage-context">${rich(paragraph)}</p>`).join('') : ''}
      ${blocksMarkup(stage.blocks, scenes)}
      ${boxesMarkup(stage.boxes)}
      ${stage.scene ? sceneFrame(stage.scene, sceneId) : ''}
      ${stage.figure ? figureBlock(stage.figure) : ''}
      ${statementsMarkup(stage, `m${week.id}-${index}`)}
      ${stepsMarkup(stage.steps, stage.result)}
      ${Array.isArray(stage.atolye) && stage.atolye.length
        ? `<div class="math-atolye" id="mathAtolye-${week.id}-${index}"></div>` : ''}
      ${questionHost}
    </section>`;
  }

  function performanceMarkup(week, performance) {
    if (!performance) return '';
    return `<section class="math-card math-performance">
      <h3><span class="math-step">★</span><span class="math-scene-kind">PERFORMANS GÖREVİ</span><span class="math-scene-name">${rich(performance.title)}</span></h3>
      ${(performance.context || []).map((paragraph) => `<p class="math-stage-context">${rich(paragraph)}</p>`).join('')}
      <p class="math-knowledge-title">YAPILACAKLAR</p>
      <ul class="math-points">${(performance.tasks || []).map((task) => `<li>${rich(task)}</li>`).join('')}</ul>
      <p class="math-knowledge-title">DEĞERLENDİRME ÖLÇÜTLERİ</p>
      <ul class="math-points">${(performance.criteria || []).map((item) => `<li>${rich(item)}</li>`).join('')}</ul>
    </section>`;
  }

  function learnedMarkup(week, book) {
    const titles = (book.stages || []).map((stage, index) => `<li><strong>${index + 1}. ${STAGE[stage.kind] || 'ETKİNLİK'}:</strong> ${rich(stage.title || '')}</li>`).join('');
    const boxes = (book.stages || []).flatMap((stage) => (stage.boxes || []).map((box) => box.title));
    return `<section class="math-card math-learned">
      <h3><span class="math-step">✓</span><span class="math-scene-kind">NELER ÖĞRENDİK?</span><span class="math-scene-name">Bu haftanın kazanımları</span></h3>
      <ol class="math-points math-learned-list">${titles}</ol>
      ${boxes.length ? `<p class="math-note">Bu haftanın bilgi kutuları: ${boxes.map((title) => rich(title)).join(' · ')}</p>` : ''}
      <p class="math-note" data-math-week-score="${week.id}"></p>
    </section>`;
  }

  function examMarkup(week, book) {
    if (!book.exam) return '';
    const hasQuestions = (window.MATEMATIK_ETKINLIKLER
      ? window.MATEMATIK_ETKINLIKLER.examActivities(week.id).length : 0);
    return `<section class="math-card math-exam">
      <h3><span class="math-step">◆</span><span class="math-scene-kind">TEMA ÖLÇME</span><span class="math-scene-name">${rich(book.exam.title)}</span></h3>
      <p class="math-note">${rich(book.exam.note || '')}</p>
      ${hasQuestions ? `<div class="math-etkinlik-list math-activities" id="mathExam-${week.id}"></div>` : ''}
    </section>`;
  }

  function termsMarkup(week) {
    const terms = Array.isArray(week.terms) ? week.terms : [];
    if (!terms.length) return '';
    const cards = terms.map((item) => {
      const figure = item.visual && window.MATEMATIK_FIGURE
        ? `<div class="math-term-figure">${window.MATEMATIK_FIGURE.render(item.visual, item.visualOptions || {})}</div>` : '';
      return `<article class="math-term-card">
        <div class="math-term-head">
          <h4>${rich(item.word)}</h4>
          ${item.where ? `<p class="math-term-where">Nerede karşımıza çıkar: ${rich(item.where)}</p>` : ''}
        </div>
        <p class="math-term-def">${rich(item.definition)}</p>
        ${figure}
      </article>`;
    }).join('');
    return `<section class="math-card" aria-labelledby="mathTermsTitle">
      <h3 id="mathTermsTitle"><span class="math-step">T</span>Terimler, tek tek</h3>
      <p class="math-note">Her terim kendi kartında: adı, tanımı ve nerede karşımıza çıktığı.</p>
      <div class="math-terms">${cards}</div>
    </section>`;
  }

  function weekMarkup(week, book) {
    const theme = THEME_BY_ID.get(week.theme);
    const exam = EXAM_BY_WEEK[week.id];
    const done = state.done.includes(week.id);
    const scenes = { week: week.id, stage: 0, list: [] };
    const stages = (book.stages || []).map((stage, index) => {
      scenes.stage = index;
      return stageCard(week, stage, index, scenes);
    }).join('');
    return {
      html: `
      <article class="math-week-head">
        <div class="tag">${escapeHTML(theme ? `${theme.no}. TEMA · ${theme.short.toUpperCase()}` : 'MATEMATİK')}</div>
        <h2 id="mathWeekTitle" tabindex="-1">${week.id}. hafta · ${escapeHTML(week.topic)}</h2>
        <p class="math-week-sub">${escapeHTML(week.date)} · haftada 5 ders saati</p>
        <p class="math-week-book">Bu haftanın akışı: ${escapeHTML(book.bookTopic || '')}</p>
        ${exam ? `<p class="math-week-exam" style="margin:8px 0 0">1. Sınav: ${escapeHTML(exam)}</p>` : ''}
      </article>

      <section class="math-card math-summary" aria-labelledby="mathSummaryTitle">
        <h3 id="mathSummaryTitle"><span class="math-step">0</span>Konu anlatımı</h3>
        ${(week.summary || []).map((paragraph) => `<p>${rich(paragraph)}</p>`).join('')}
        <p class="math-note">Aşağıda aynı konu, bölüm bölüm ve etkinliklerle işleniyor.</p>
      </section>

      ${stages}
      ${performanceMarkup(week, book.performance)}
      ${learnedMarkup(week, book)}
      ${examMarkup(week, book)}
      ${termsMarkup(week)}
      <section class="math-card">
        <div class="math-done">
          <p>Haftayı bitirdiysen işaretle; ilerleme bu tarayıcıya kaydedilir.</p>
          <button type="button" id="mathDoneBtn" class="${done ? 'is-done' : ''}">${done ? 'Tamamlandı ✓' : 'Bu haftayı tamamladım'}</button>
        </div>
      </section>`,
      scenes: scenes.list,
    };
  }

  /* ---------------- Bağlama ---------------- */

  function mountScene(entry) {
    const stage = document.getElementById(`${entry.id}-stage`);
    const controls = document.getElementById(`${entry.id}-controls`);
    const reset = document.getElementById(`${entry.id}-reset`);
    const engineButton = document.getElementById(`${entry.id}-engine`);
    const statusLine = document.getElementById(`${entry.id}-status`);
    const credit = document.getElementById(`${entry.id}-credit`);
    if (!stage || !window.MATEMATIK_SAHNE2) return;
    const scene = entry.scene;
    const GG = window.MATEMATIK_GEOGEBRA;
    const canGeo = Boolean(GG && GG.supports(scene));
    let instance = null;

    const say = (text) => {
      if (statusLine) statusLine.textContent = text || '';
    };
    const showCredit = (visible) => {
      if (credit) credit.hidden = !visible;
    };

    function mountLocal(note) {
      stage.classList.remove('is-ggb');
      showCredit(false);
      instance = window.MATEMATIK_SAHNE2.mount(stage, controls, scene);
      if (reset) reset.onclick = () => instance && instance.reset();
      if (engineButton && canGeo) {
        engineButton.hidden = false;
        engineButton.textContent = 'GeoGebra ile aç';
      }
      say(note || (canGeo ? 'Yerel çizim açık.' : ''));
    }

    function mountGeo() {
      stage.classList.add('is-ggb');
      const made = GG.mount(stage, controls, scene, {
        fallback: (reason) => mountLocal(reason || 'GeoGebra açılamadı; aynı sahne yerel çizimle sürüyor.'),
        onStatus: say,
      });
      if (!made) {
        mountLocal('GeoGebra bu sahne için kullanılamıyor; yerel çizim açık.');
        if (engineButton) {
          engineButton.hidden = false;
          engineButton.textContent = 'GeoGebra ile dene';
        }
        return;
      }
      instance = made;
      showCredit(true);
      if (reset) reset.onclick = () => instance.reset();
      if (engineButton) {
        engineButton.hidden = false;
        engineButton.textContent = 'Yerel çizime geç';
      }
    }

    /* Hız: sahne önce yerel çizimle anında açılır (~0,4 ms). GeoGebra
       çalışma ortamı ~8 MB olduğu için yalnız cihazda önbellekte hazırsa
       (ikinci ve sonraki açılışlar) kendiliğinden devreye girer; ilk açılışta
       öğrenci “GeoGebra ile aç” düğmesiyle açar. Böylece sayfa, 3B beklerken
       donmaz. */
    mountLocal();
    if (canGeo && GG.prefers()) {
      if (typeof GG.warm === 'function') GG.warm();
      if (typeof GG.cached === 'function') {
        GG.cached().then((hit) => {
          if (hit === true && stage.isConnected && !(instance && instance.engine === 'geogebra')) mountGeo();
        }).catch(() => { /* önbellek sorgulanamıyorsa yerel çizim kalır */ });
      } else {
        mountGeo();
      }
    }

    if (engineButton && canGeo) {
      engineButton.addEventListener('click', () => {
        const usingGeo = Boolean(instance && instance.engine === 'geogebra');
        GG.setPrefers(!usingGeo);
        if (usingGeo) {
          if (instance && instance.destroy) instance.destroy();
          mountLocal('Yerel çizim açık; GeoGebra bir sonraki açılışta kapalı kalacak.');
        } else {
          mountGeo();
        }
      });
    }
  }

  function weekScore(week) {
    const activitySource = window.MATEMATIK_ETKINLIKLER;
    const engine = window.MATEMATIK_ETKINLIK;
    if (!activitySource || !engine) return '';
    const activities = activitySource.forWeek(week.id);
    const answered = engine.answeredCount(activities);
    return `${answered} / ${activities.length} etkinliği açıklamasıyla tamamladın.`;
  }

  function bindQuestions(week) {
    const source = window.MATEMATIK_ETKINLIKLER;
    const engine = window.MATEMATIK_ETKINLIK;
    if (!source || !engine) return;
    (bookOf(week.id).stages || []).forEach((stage, index) => {
      const stageSpec = bookOf(week.id).stages[index];
      const atolyeHost = document.getElementById(`mathAtolye-${week.id}-${index}`);
      if (atolyeHost && stageSpec && Array.isArray(stageSpec.atolye) && window.MATEMATIK_ATOLYE) {
        try { window.MATEMATIK_ATOLYE.mount(atolyeHost, stageSpec.atolye); } catch (error) { atolyeHost.innerHTML = ''; }
      }
      const host = document.getElementById(`mathQuestions-${week.id}-${index}`);
      const items = source.forStage(week.id, index);
      if (!host || !items.length) return;
      engine.mountQuestions(host, items);
    });
    const examHost = document.getElementById(`mathExam-${week.id}`);
    const examItems = source.examActivities(week.id);
    if (examHost && examItems.length) engine.mountQuestions(examHost, examItems);
    const score = document.querySelector(`[data-math-week-score="${week.id}"]`);
    if (score) score.textContent = weekScore(week);
    // Değerlendirmeden sonra ilerleme satırı güncellensin (dinleyici hafta başına bir kez bağlanır).
    const content = document.getElementById('mathWeekContent');
    if (content && content.dataset.scoreBound !== String(week.id)) {
      content.dataset.scoreBound = String(week.id);
      content.addEventListener('click', () => {
        const line = document.querySelector(`[data-math-week-score="${week.id}"]`);
        if (line) window.setTimeout(() => { line.textContent = weekScore(week); }, 400);
      });
    }
  }

  function bindDone(week) {
    const button = document.getElementById('mathDoneBtn');
    if (!button) return;
    button.addEventListener('click', () => {
      const index = state.done.indexOf(week.id);
      if (index >= 0) state.done.splice(index, 1);
      else state.done.push(week.id);
      state.done.sort((a, b) => a - b);
      saveState();
      renderWeekList();
      renderProgress();
      button.classList.toggle('is-done', state.done.includes(week.id));
      button.textContent = state.done.includes(week.id) ? 'Tamamlandı ✓' : 'Bu haftayı tamamladım';
    });
  }

  function selectWeek(id) {
    const week = weekById(id);
    if (!week) return;
    const book = bookOf(week.id);
    if (!book) return;
    currentWeek = week.id;
    try { const hist = window.history; const loc = window.location; if (hist && typeof hist.replaceState === 'function' && loc && loc.href) { const url = new URL(loc.href); url.searchParams.set('week', String(week.id)); if (!url.searchParams.has('subject')) url.searchParams.set('subject', 'matematik'); hist.replaceState(null, '', url); } } catch (error) { /* adres güncellenemedi */ }
    const list = document.getElementById('mathWeekList');
    if (list) {
      list.querySelectorAll('[data-math-week]').forEach((button) => {
        const active = Number(button.dataset.mathWeek) === week.id;
        button.classList.toggle('is-active', active);
        if (active) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
    }
    const prompt = document.getElementById('mathWeekPrompt');
    const content = document.getElementById('mathWeekContent');
    if (!content) return;
    if (prompt) prompt.hidden = true;
    content.hidden = false;
    const markup = weekMarkup(week, book);
    content.innerHTML = markup.html;
    markup.scenes.forEach(mountScene);
    bindQuestions(week);
    bindStatements(week);
    bindDone(week);
    const title = document.getElementById('mathWeekTitle');
    if (title) title.focus({ preventScroll: true });
  }

  function render() {
    renderWeekList();
    renderProgress();
    if (currentWeek) selectWeek(currentWeek);
  }

  window.MATEMATIK = Object.freeze({
    render,
    selectWeek,
    weekById,
    getState: () => JSON.parse(JSON.stringify(state)),
    resetProgress() {
      state = { done: [], checks: {} };
      saveState();
      renderWeekList();
      renderProgress();
    },
  });
})();
