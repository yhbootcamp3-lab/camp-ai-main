// Interactions for light/AImain. Behaviours not defined in Figma are listed in VERIFICATION.md (assumptions).
(function () {
  'use strict';

  var MAX_LENGTH = 1000;
  var ICONS = ['card-activity', 'card-file', 'card-trend', 'card-shield'];

  // First set is the Figma copy; the rest are placeholder questions for refresh (assumption).
  var QUESTION_SETS = [
    [
      ['설비 이상 징후 원인과', '조치 이력 찾아줘'],
      ['이번 주 현장 작업일지', '요약해줘'],
      ['자재 입출고 데이터에서', '이상 패턴 분석해줘'],
      ['안전 점검 체크리스트', '초안 작성해줘']
    ],
    [
      ['최근 고장 빈도가 높은', '설비 순위 알려줘'],
      ['지난달 작업일지에서', '반복 이슈 정리해줘'],
      ['재고 부족이 예상되는', '자재 목록 뽑아줘'],
      ['이번 달 안전 사고', '보고서 초안 써줘']
    ]
  ];

  var SCOPES = ['전체 도메인', '설비', '작업일지', '자재', '안전'];

  var cardsEl = document.getElementById('prompt-cards');
  var refreshBtn = document.getElementById('refresh-btn');
  var form = document.getElementById('composer');
  var field = document.getElementById('question');
  var counter = document.getElementById('counter');
  var scopeBtn = document.getElementById('scope-btn');
  var scopeLabel = document.getElementById('scope-label');
  var scopeMenu = document.getElementById('scope-menu');
  var attachmentsEl = document.getElementById('attachments');
  var announcer = document.getElementById('announcer');
  var setIndex = 0;
  var files = [];

  function announce(text) {
    announcer.textContent = '';
    window.setTimeout(function () { announcer.textContent = text; }, 30);
  }

  // ---------- Prompt cards ----------
  function renderCards() {
    cardsEl.innerHTML = '';
    QUESTION_SETS[setIndex].forEach(function (lines, i) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card';
      btn.dataset.question = lines.join(' ');

      var label = document.createElement('span');
      label.className = 'card__label';
      label.appendChild(document.createTextNode(lines[0]));
      label.appendChild(document.createElement('br'));
      label.appendChild(document.createTextNode(lines[1]));

      var icon = document.createElement('img');
      icon.src = 'assets/icons/' + ICONS[i] + '.svg';
      icon.width = 14; icon.height = 14; icon.alt = '';

      btn.appendChild(label);
      btn.appendChild(icon);
      li.appendChild(btn);
      cardsEl.appendChild(li);
    });
  }

  cardsEl.addEventListener('click', function (e) {
    var card = e.target.closest('.card');
    if (!card) return;
    field.value = card.dataset.question;
    update();
    field.focus();
    field.setSelectionRange(field.value.length, field.value.length);
  });

  refreshBtn.addEventListener('click', function () {
    setIndex = (setIndex + 1) % QUESTION_SETS.length;
    renderCards();
    refreshBtn.classList.remove('is-spinning');
    void refreshBtn.offsetWidth;
    refreshBtn.classList.add('is-spinning');
    announce('추천 질문을 새로 불러왔습니다.');
  });

  // ---------- Text input ----------
  function autosize() {
    field.style.height = 'auto';
    field.style.height = field.scrollHeight + 'px';
  }

  function update() {
    if (field.value.length > MAX_LENGTH) field.value = field.value.slice(0, MAX_LENGTH);
    var n = field.value.length;
    counter.textContent = n + '/' + MAX_LENGTH;
    counter.classList.toggle('is-limit', n >= MAX_LENGTH);
    autosize();
  }

  field.addEventListener('input', update);
  field.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = field.value.trim();
    if (!text) {
      field.focus();
      announce('질문을 입력해 주세요.');
      return;
    }
    // No chat screen or API is designed yet; clear the composer and announce.
    field.value = '';
    files = [];
    renderAttachments();
    update();
    announce('질문을 보냈습니다.');
  });

  // ---------- Scope dropdown ----------
  function renderScopes() {
    scopeMenu.innerHTML = '';
    SCOPES.forEach(function (name) {
      var li = document.createElement('li');
      li.className = 'scope__option';
      li.setAttribute('role', 'option');
      li.tabIndex = -1;
      li.textContent = name;
      li.setAttribute('aria-selected', String(name === scopeLabel.textContent));
      scopeMenu.appendChild(li);
    });
  }

  function openMenu() {
    renderScopes();
    scopeMenu.hidden = false;
    scopeBtn.setAttribute('aria-expanded', 'true');
    var selected = scopeMenu.querySelector('[aria-selected="true"]');
    (selected || scopeMenu.firstElementChild).focus();
  }

  function closeMenu(focusButton) {
    scopeMenu.hidden = true;
    scopeBtn.setAttribute('aria-expanded', 'false');
    if (focusButton) scopeBtn.focus();
  }

  function choose(option) {
    scopeLabel.textContent = option.textContent;
    closeMenu(true);
    announce('검색 범위: ' + option.textContent);
  }

  scopeBtn.addEventListener('click', function () {
    if (scopeMenu.hidden) openMenu(); else closeMenu(false);
  });

  scopeMenu.addEventListener('click', function (e) {
    var option = e.target.closest('.scope__option');
    if (option) choose(option);
  });

  scopeMenu.addEventListener('keydown', function (e) {
    var current = document.activeElement;
    if (e.key === 'ArrowDown') { e.preventDefault(); (current.nextElementSibling || scopeMenu.firstElementChild).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (current.previousElementSibling || scopeMenu.lastElementChild).focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(current); }
    else if (e.key === 'Escape' || e.key === 'Tab') { closeMenu(e.key === 'Escape'); }
  });

  document.addEventListener('click', function (e) {
    if (!scopeMenu.hidden && !e.target.closest('.scope')) closeMenu(false);
  });

  // ---------- Attachments ----------
  function renderAttachments() {
    attachmentsEl.innerHTML = '';
    attachmentsEl.hidden = files.length === 0;
    files.forEach(function (file, i) {
      var li = document.createElement('li');
      li.className = 'attachment';
      var name = document.createElement('span');
      name.className = 'attachment__name';
      name.textContent = file.name;
      name.title = file.name;
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'attachment__remove';
      remove.setAttribute('aria-label', file.name + ' 삭제');
      remove.textContent = '×';
      remove.addEventListener('click', function () {
        files.splice(i, 1);
        renderAttachments();
      });
      li.appendChild(name);
      li.appendChild(remove);
      attachmentsEl.appendChild(li);
    });
  }

  ['file-input', 'image-input'].forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('change', function () {
      Array.prototype.push.apply(files, Array.prototype.slice.call(input.files));
      input.value = '';
      renderAttachments();
      announce('파일 ' + files.length + '개 첨부됨');
    });
  });

  // ---------- Theme toggle (dark design not provided) ----------
  document.querySelector('.theme-toggle').addEventListener('click', function () {
    announce('다크 모드 디자인이 아직 없습니다.');
  });

  renderCards();
  update();
})();
