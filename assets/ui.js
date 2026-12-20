/* Question cards, shared by the practice page and the exam. */

function el(tag, attrs, children) {
  var e = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) {
    if (k === 'html') e.innerHTML = attrs[k];
    else if (k === 'text') e.textContent = attrs[k];
    else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  });
  (children || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return e;
}

// mode 'practice': check right away and save progress. mode 'exam': collect only, reveal() later.
function questionCard(q, number, mode) {
  var card = el('article', { class: 'q', id: q.id, 'data-type': q.type });
  var head = el('header', { class: 'q-head' }, [
    el('span', { class: 'q-num', text: String(number) }),
    el('span', { class: 'q-kind', text: TAG_LABEL[q.tag] && q.tag !== 'concept' ? TAG_LABEL[q.tag] : TYPE_LABEL[q.type] })
  ]);
  card.appendChild(head);
  card.appendChild(el('p', { class: 'q-text', html: inline(q.q) }));

  Object.keys(q.files || {}).forEach(function (name) {
    card.appendChild(el('div', { class: 'file' }, [
      el('span', { class: 'file-name', text: name }),
      el('pre', { text: q.files[name] })
    ]));
  });

  if (q.stdin) {
    card.appendChild(el('div', { class: 'file' }, [
      el('span', { class: 'file-name', text: 'keyboard input' }),
      el('pre', { text: q.stdin })
    ]));
  }

  var blankInput = null;
  if (q.code) {
    var html = highlightC(q.code);
    if (q.type === 'blank') html = html.replace('____', '<input class="blank" spellcheck="false" autocomplete="off" aria-label="The missing code">');
    var pre = el('pre', { class: 'code', html: '<code>' + html + '</code>' });
    card.appendChild(pre);
    blankInput = pre.querySelector('input.blank');
    if (blankInput) blankInput.size = Math.max(4, normBlank(q.answer[0]).length + 2);
  }

  var getAnswer, lock, answerBox = el('div', { class: 'answer' });
  if (q.type === 'mcq') {
    var name = 'c-' + q.id + '-' + mode;
    var list = el('div', { class: 'choices', role: 'radiogroup', 'aria-label': 'Answers' });
    // Shown in a fresh random order each time; the value stays the choice's index in the data.
    shuffledIndexes(q.choices.length).forEach(function (i, pos) {
      var c = q.choices[i];
      var input = el('input', { type: 'radio', name: name, value: String(i) });
      var looksLikeCode = /[;(){}=*&\[\]"%#]/.test(c) || /^-?\d/.test(c);
      list.appendChild(el('label', { class: 'choice', 'data-i': String(i) }, [
        input, el('span', { class: 'choice-letter', text: 'ABCDEFG'[pos] }),
        el('span', { class: looksLikeCode ? 'choice-text mono' : 'choice-text', text: c })
      ]));
    });
    answerBox.appendChild(list);
    getAnswer = function () {
      var c = list.querySelector('input:checked');
      return c ? c.value : '';
    };
    lock = function (on) { list.querySelectorAll('input').forEach(function (i) { i.disabled = on; }); };
  } else if (q.type === 'output') {
    var ta = el('textarea', { class: 'stdout', rows: String(Math.max(2, q.answer.split('\n').length + 1)),
      spellcheck: 'false', autocomplete: 'off', 'aria-label': 'What the program prints' });
    answerBox.appendChild(el('div', { class: 'terminal' }, [
      el('span', { class: 'prompt', text: (q.args ? '$ ./prog ' + q.args.join(' ') : '$ ./prog') + '    type what it prints' }), ta
    ]));
    if (q.exact) answerBox.appendChild(el('p', { class: 'hint', text: 'Spaces count in this one.' }));
    getAnswer = function () { return ta.value; };
    lock = function (on) { ta.readOnly = on; };
  } else {
    getAnswer = function () { return blankInput.value; };
    lock = function (on) { blankInput.readOnly = on; };
  }
  card.appendChild(answerBox);

  var feedback = el('div', { class: 'feedback', 'aria-live': 'polite' });
  card.appendChild(feedback);

  function reveal(given) {
    var ok = isCorrect(q, given);
    card.classList.remove('is-right', 'is-wrong');
    card.classList.add(ok ? 'is-right' : 'is-wrong');
    lock(true);
    if (q.type === 'mcq') {
      card.querySelectorAll('.choice').forEach(function (lab) {
        var i = Number(lab.dataset.i);
        lab.classList.toggle('choice-correct', i === q.answer);
        lab.classList.toggle('choice-picked', String(i) === String(given) && i !== q.answer);
      });
    }
    feedback.innerHTML = '';
    var verdict = ok ? 'Correct.' : (given === '' ? 'Not answered.' : 'Not quite.');
    feedback.appendChild(el('p', { class: 'verdict', text: verdict }));
    if (!ok && q.type !== 'mcq') {
      feedback.appendChild(el('p', { class: 'label', text: q.type === 'output' ? 'It prints:' : 'The answer:' }));
      feedback.appendChild(el('pre', { class: 'expected', text: correctText(q) }));
    }
    feedback.appendChild(el('p', { class: 'explain', html: inline(q.explain) }));
    if (q.trace) feedback.appendChild(traceView(q.trace));
    return ok;
  }

  function reset() {
    card.classList.remove('is-right', 'is-wrong');
    feedback.innerHTML = '';
    lock(false);
    card.querySelectorAll('.choice').forEach(function (l) { l.classList.remove('choice-correct', 'choice-picked'); });
  }

  if (mode === 'practice') {
    var check = el('button', { class: 'btn', type: 'button', text: 'Check' });
    var again = el('button', { class: 'btn btn-quiet', type: 'button', text: 'Try again', hidden: '' });
    check.addEventListener('click', function () {
      var given = getAnswer();
      if (given === '') { feedback.innerHTML = '<p class="verdict">Answer first, then check.</p>'; return; }
      var ok = reveal(given);
      Progress.set(q.id, ok);
      check.hidden = true; again.hidden = false;
      card.dispatchEvent(new CustomEvent('answered', { bubbles: true }));
    });
    again.addEventListener('click', function () {
      reset();
      check.hidden = false; again.hidden = true;
      var first = card.querySelector('input:not([type=radio]), textarea, input[type=radio]');
      if (first) first.focus();
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || e.target.classList.contains('blank')) && !check.hidden) {
        e.preventDefault(); check.click();
      }
    });
    card.appendChild(el('div', { class: 'q-actions' }, [check, again]));
  }

  return { node: card, q: q, getAnswer: getAnswer, reveal: reveal };
}

/* Step-through table: one row per step, revealed one at a time. */
function traceView(trace) {
  var wrap = el('div', { class: 'trace' });
  var table = el('table', {}, [
    el('thead', {}, [el('tr', {}, trace.cols.map(function (c) { return el('th', { text: c }); }))]),
    el('tbody', {}, trace.rows.map(function (r) {
      return el('tr', { hidden: '' }, r.map(function (v, i) { return el('td', { class: i === 0 ? 'mono' : 'val', text: v }); }));
    }))
  ]);
  var shown = 0, rows = table.querySelectorAll('tbody tr');
  var next = el('button', { class: 'btn btn-quiet', type: 'button', text: 'Step through it' });
  var all = el('button', { class: 'btn btn-link', type: 'button', text: 'Show every step', hidden: '' });
  function show(n) {
    rows.forEach(function (r, i) { r.hidden = i >= n; r.classList.toggle('now', i === n - 1); });
    shown = n;
    var done = n >= rows.length;
    next.textContent = done ? 'Start over' : 'Next step (' + n + ' of ' + rows.length + ')';
    all.hidden = done;
    wrap.classList.add('open');
  }
  next.addEventListener('click', function () { show(shown >= rows.length ? 1 : shown + 1); });
  all.addEventListener('click', function () { show(rows.length); });
  wrap.appendChild(el('div', { class: 'trace-bar' }, [next, all]));
  wrap.appendChild(table);
  return wrap;
}

/* The row of small squares, one per question: right, wrong or not done yet. */
function bitStrip(week) {
  var p = Progress.all();
  var strip = el('div', { class: 'bits', role: 'img' });
  var s = Progress.summary(week);
  strip.setAttribute('aria-label', s.done + ' of ' + s.total + ' answered, ' + s.right + ' right');
  week.questions.forEach(function (q) {
    strip.appendChild(el('i', { class: q.id in p ? (p[q.id] ? 'b1' : 'b0') : '' }));
  });
  return strip;
}

function shuffledIndexes(n) {
  var a = [];
  for (var i = 0; i < n; i++) a.push(i);
  for (i = n - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function hex(n) { return '0x' + n.toString(16).toUpperCase().padStart(2, '0'); }
