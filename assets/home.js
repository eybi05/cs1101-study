loadWeeks().then(function () {
  var list = document.getElementById('weeks');
  var total = 0, right = 0;
  COURSE.weeks.forEach(function (w) {
    var s = Progress.summary(w);
    total += s.total; right += s.right;
    list.appendChild(el('li', { class: 'cell' }, [
      el('a', { href: 'week.html?w=' + w.slug }, [
        el('span', { class: 'addr', text: hex(w.id) }),
        el('span', { class: 'cell-title', text: w.title }),
        el('span', { class: 'cell-blurb', text: w.blurb }),
        bitStrip(w),
        el('span', { class: 'cell-count', text: s.done ? s.right + ' of ' + s.total + ' right' : s.total + ' questions' })
      ])
    ]));
  });
  document.getElementById('overall').textContent = right + ' of ' + total + ' questions right so far';
});
