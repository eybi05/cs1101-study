var slug = new URLSearchParams(location.search).get('w') || 'w01';

loadWeeks().then(function () {
  var week = COURSE.week(slug);
  if (!week) { document.getElementById('title').textContent = 'This week does not exist. Pick one from the list.'; return; }
  document.title = week.title + ' · CSCI 1101 study';
  document.getElementById('addr').textContent = hex(week.id) + ' · ' + (week.label || 'Week ' + week.id);
  document.getElementById('title').textContent = week.title;
  document.getElementById('blurb').textContent = week.blurb;

  var i = COURSE.weeks.indexOf(week), pager = document.getElementById('nav-pager');
  if (COURSE.weeks[i - 1]) pager.appendChild(el('a', { href: 'week.html?w=' + COURSE.weeks[i - 1].slug, text: 'Previous week' }));
  if (COURSE.weeks[i + 1]) pager.appendChild(el('a', { href: 'week.html?w=' + COURSE.weeks[i + 1].slug, text: 'Next week' }));

  function drawStrip() {
    var box = document.getElementById('strip');
    box.innerHTML = '';
    var s = Progress.summary(week);
    box.appendChild(bitStrip(week));
    box.appendChild(el('p', { class: 'strip-count', text: s.right + ' right · ' + (s.done - s.right) + ' wrong · ' + (s.total - s.done) + ' to go' }));
  }
  drawStrip();

  // Tabs. #practice in the URL opens the practice tab.
  var tabs = { notes: document.getElementById('tab-notes'), practice: document.getElementById('tab-practice') };
  function show(name) {
    Object.keys(tabs).forEach(function (k) {
      tabs[k].setAttribute('aria-selected', String(k === name));
      document.getElementById(k).hidden = k !== name;
    });
    history.replaceState(null, '', '#' + name);
  }
  tabs.notes.addEventListener('click', function () { show('notes'); });
  tabs.practice.addEventListener('click', function () { show('practice'); });
  tabs.practice.textContent = 'Practice (' + week.questions.length + ')';
  show(location.hash === '#practice' ? 'practice' : 'notes');

  // Notes
  var notes = document.getElementById('notes');
  fetch('content/' + slug + '.md?v=' + VERSION).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }).then(function (md) {
    notes.innerHTML = renderMarkdown(md);
    notes.appendChild(el('p', { class: 'notes-end' }, [
      el('button', { class: 'btn', type: 'button', text: 'Practise this week', onclick: function () { show('practice'); window.scrollTo(0, 0); } })
    ]));
  }).catch(function () {
    notes.innerHTML = '<p class="empty">The notes could not load. Open the site through a web server (GitHub Pages, or <code>python3 -m http.server</code>), not as a file.</p>';
  });

  // Practice
  var box = document.getElementById('questions');
  var cards = week.questions.map(function (q, n) { return questionCard(q, n + 1, 'practice'); });
  cards.forEach(function (c) { box.appendChild(c.node); });
  box.addEventListener('answered', drawStrip);

  var filter = 'all';
  function applyFilter() {
    var p = Progress.all(), visible = 0;
    cards.forEach(function (c) {
      var id = c.q.id;
      var show = filter === 'all' || (filter === 'todo' && !(id in p)) || (filter === 'wrong' && p[id] === 0);
      c.node.hidden = !show;
      if (show) visible++;
    });
    var empty = document.getElementById('empty');
    empty.hidden = visible > 0;
    empty.textContent = filter === 'wrong' ? 'Nothing wrong right now. Try the questions you have not answered yet.' : 'You have answered every question. Clear your answers to go again.';
  }
  document.querySelectorAll('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      filter = b.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      applyFilter();
    });
  });
  document.getElementById('reset').addEventListener('click', function () {
    Progress.clearWeek(week);
    location.reload();
  });
});
