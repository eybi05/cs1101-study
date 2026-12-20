var FORMATS = {
  quiz: { name: 'Quiz', part1: 9, part2: 6, minutes: 30 },
  final: { name: 'Final', part1: 20, part2: 10, minutes: 60 }
};

function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// Take n questions, spread as evenly as possible over the chosen weeks.
function pick(pool, n) {
  var byWeek = {};
  shuffle(pool).forEach(function (q) { (byWeek[q.week] = byWeek[q.week] || []).push(q); });
  var queues = shuffle(Object.keys(byWeek)).map(function (k) { return byWeek[k]; }), out = [];
  while (out.length < n && queues.some(function (q) { return q.length; })) {
    queues.forEach(function (q) { if (q.length && out.length < n) out.push(q.shift()); });
  }
  return shuffle(out);
}

loadWeeks().then(function () {
  var picks = document.getElementById('week-picks');
  COURSE.weeks.forEach(function (w) {
    picks.appendChild(el('label', { class: 'opt' }, [
      el('input', { type: 'checkbox', name: 'week', value: String(w.id), checked: '' }),
      el('span', { text: (w.label ? '' : 'Week ' + w.id + ': ') + w.title })
    ]));
  });
  function setAll(on) { picks.querySelectorAll('input').forEach(function (i) { i.checked = on; }); }
  document.getElementById('pick-all').onclick = function () { setAll(true); };
  document.getElementById('pick-none').onclick = function () { setAll(false); };

  document.getElementById('setup-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var fmt = FORMATS[this.len.value];
    var weeks = Array.prototype.map.call(picks.querySelectorAll('input:checked'), function (i) { return Number(i.value); });
    if (!weeks.length) { document.getElementById('setup-error').textContent = 'Pick at least one week.'; return; }
    var pool = [];
    COURSE.weeks.forEach(function (w) { if (weeks.indexOf(w.id) >= 0) pool = pool.concat(w.questions); });
    start(fmt,
      pick(pool.filter(function (q) { return q.type !== 'output'; }), fmt.part1),
      pick(pool.filter(function (q) { return q.type === 'output'; }), fmt.part2));
  });
});

function start(fmt, p1, p2) {
  document.getElementById('setup').hidden = true;
  document.getElementById('paper').hidden = false;
  document.getElementById('exam-name').textContent = fmt.name + ' · ' + (p1.length + p2.length) + ' questions';
  var cards = [], n = 0;
  p1.forEach(function (q) { var c = questionCard(q, ++n, 'exam'); c.points = 1; cards.push(c); document.getElementById('part1').appendChild(c.node); });
  p2.forEach(function (q) { var c = questionCard(q, ++n, 'exam'); c.points = 2; cards.push(c); document.getElementById('part2').appendChild(c.node); });
  window.scrollTo(0, 0);

  var end = Date.now() + fmt.minutes * 60000, timer = document.getElementById('timer'), done = false;
  var tick = setInterval(function () {
    var left = Math.max(0, end - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
    timer.textContent = m + ':' + String(s).padStart(2, '0') + ' left';
    timer.classList.toggle('low', left < 5 * 60000);
    if (left === 0) finish(true);
  }, 250);

  function finish(timeUp) {
    if (done) return;
    done = true;
    clearInterval(tick);
    var used = Math.round((fmt.minutes * 60000 - Math.max(0, end - Date.now())) / 60000);
    var got = 0, max = 0, byWeek = {};
    cards.forEach(function (c) {
      var ok = c.reveal(c.getAnswer());
      Progress.set(c.q.id, ok);
      max += c.points; if (ok) got += c.points;
      var w = byWeek[c.q.week] = byWeek[c.q.week] || { right: 0, asked: 0 };
      w.asked++; if (ok) w.right++;
    });
    document.querySelector('.exam-bar').hidden = true;
    document.getElementById('submit').hidden = true;
    showResults(got, max, byWeek, timeUp, used);
  }
  document.getElementById('submit').onclick = function () { finish(false); };
  document.getElementById('submit-top').onclick = function () { finish(false); };
}

function showResults(got, max, byWeek, timeUp, used) {
  var box = document.getElementById('results');
  var pct = Math.round(100 * got / max);
  var rows = Object.keys(byWeek).map(function (id) {
    var w = COURSE.weeks.find(function (x) { return x.id === Number(id); });
    return { w: w, r: byWeek[id] };
  }).sort(function (a, b) { return a.r.right / a.r.asked - b.r.right / b.r.asked || a.w.id - b.w.id; });

  box.appendChild(el('header', { class: 'week-head' }, [
    el('p', { class: 'addr-big', text: timeUp ? 'Time is up' : 'Handed in after ' + used + ' min' }),
    el('h1', { text: got + ' / ' + max + ' points (' + pct + '%)' }),
    el('p', { class: 'lede', text: 'Weakest weeks first. Every answer is marked below, with the reason.' })
  ]));
  box.appendChild(el('div', { class: 'table-wrap' }, [el('table', { class: 'weak' }, [
    el('thead', {}, [el('tr', {}, [el('th', { text: 'Week' }), el('th', { text: 'Right' }), el('th', { text: '' })])]),
    el('tbody', {}, rows.map(function (x) {
      var share = x.r.right / x.r.asked;
      return el('tr', { class: share < 0.5 ? 'weak-row' : '' }, [
        el('td', { text: x.w.id + '. ' + x.w.title }),
        el('td', { class: 'val', text: x.r.right + ' of ' + x.r.asked }),
        el('td', {}, [el('a', { href: 'week.html?w=' + x.w.slug + '#practice', text: share < 1 ? 'Practise this week' : 'Review notes' })])
      ]);
    }))
  ])]));
  box.appendChild(el('p', {}, [el('a', { class: 'btn', href: 'exam.html', text: 'Take another exam' })]));
  box.hidden = false;
  document.getElementById('paper').parentNode.insertBefore(box, document.getElementById('paper'));
  window.scrollTo(0, 0);
}
