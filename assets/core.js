/* Shared core: the week registry, answer checking, progress storage and the notes renderer.
   Loaded by every page and by tools/verify.mjs (so keep it free of DOM access at load time). */

// Tag for C code in question files: keeps "\n" inside printf as two characters.
var C = String.raw;

var COURSE = {
  weeks: [],
  add: function (week) {
    week.questions.forEach(function (q, i) { q.id = week.slug + '-' + (i + 1); q.week = week.id; });
    this.weeks.push(week);
    this.weeks.sort(function (a, b) { return a.id - b.id; });
  },
  week: function (slug) {
    return this.weeks.find(function (w) { return w.slug === slug; });
  }
};

// The week files, in course order. Pages load them all with loadWeeks().
// Bump with each content release so browsers fetch fresh files (also bump ?v= in the HTML).
var VERSION = '2';

var WEEK_SLUGS = ['w01', 'w02', 'w03', 'w04', 'w05', 'w06', 'w07', 'w08',
                  'w09', 'w10', 'w11', 'w12', 'w13', 'w14', 'w15'];

var TYPE_LABEL = { mcq: 'Choose one', output: 'What does it print?', blank: 'Fill in the blank' };
var TAG_LABEL = { concept: 'Concept', bug: 'Find the bug', compile: 'Will it compile?', trace: 'Trace' };

/* ---------- answer checking ---------- */

function normOutput(s, exact) {
  var lines = String(s).replace(/\r/g, '').split('\n').map(function (l) {
    l = l.replace(/[ \t]+$/, '');
    return exact ? l : l.replace(/^[ \t]+/, '').replace(/[ \t]+/g, ' ');
  });
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  while (!exact && lines.length && lines[0] === '') lines.shift();
  return lines.join('\n');
}

function normBlank(s) {
  return String(s).replace(/\s+/g, '').replace(/;+$/, '');
}

function isCorrect(q, given) {
  if (given === null || given === undefined || given === '') return false;
  if (q.type === 'mcq') return Number(given) === q.answer;
  if (q.type === 'output') return normOutput(given, q.exact) === normOutput(q.answer, q.exact);
  if (q.type === 'blank') {
    var g = normBlank(given);
    return q.answer.some(function (a) { return normBlank(a) === g; });
  }
  return false;
}

function correctText(q) {
  if (q.type === 'mcq') return q.choices[q.answer];
  if (q.type === 'blank') return q.answer[0];
  return q.answer;
}

/* ---------- progress (localStorage) ---------- */

var Progress = {
  KEY: 'cs1101-progress-v1',
  all: function () {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch (e) { return {}; }
  },
  get: function (id) { return this.all()[id]; },
  set: function (id, ok) {
    var p = this.all();
    p[id] = ok ? 1 : 0;
    try { localStorage.setItem(this.KEY, JSON.stringify(p)); } catch (e) { /* private mode: progress just isn't kept */ }
  },
  clearWeek: function (week) {
    var p = this.all();
    week.questions.forEach(function (q) { delete p[q.id]; });
    localStorage.setItem(this.KEY, JSON.stringify(p));
  },
  summary: function (week) {
    var p = this.all(), done = 0, right = 0;
    week.questions.forEach(function (q) {
      if (q.id in p) { done++; right += p[q.id]; }
    });
    return { total: week.questions.length, done: done, right: right };
  }
};

/* ---------- tiny markdown for the notes ---------- */

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

// Supports: ## and ### headings, ``` fences, - lists, > tips, | tables |, paragraphs.
function renderMarkdown(md) {
  var out = [], lines = md.replace(/\r/g, '').split('\n'), i = 0, para = [];
  function flush() { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
  while (i < lines.length) {
    var l = lines[i];
    if (/^```/.test(l)) {
      flush();
      var code = [];
      for (i++; i < lines.length && !/^```/.test(lines[i]); i++) code.push(lines[i]);
      out.push('<pre class="code"><code>' + highlightC(code.join('\n')) + '</code></pre>');
      i++; continue;
    }
    if (/^### /.test(l)) { flush(); out.push('<h3>' + inline(l.slice(4)) + '</h3>'); i++; continue; }
    if (/^## /.test(l)) {
      flush();
      var title = l.slice(3);
      out.push('<h2 id="' + slugify(title) + '">' + inline(title) + '</h2>');
      i++; continue;
    }
    if (/^- /.test(l)) {
      flush();
      var items = [];
      for (; i < lines.length && /^- /.test(lines[i]); i++) items.push('<li>' + inline(lines[i].slice(2)) + '</li>');
      out.push('<ul>' + items.join('') + '</ul>');
      continue;
    }
    if (/^> /.test(l)) {
      flush();
      var tip = [];
      for (; i < lines.length && /^> /.test(lines[i]); i++) tip.push(lines[i].slice(2));
      out.push('<aside class="tip">' + inline(tip.join(' ')) + '</aside>');
      continue;
    }
    if (/^\|/.test(l)) {
      flush();
      var rows = [];
      for (; i < lines.length && /^\|/.test(lines[i]); i++) {
        if (/^\|[\s:-]+\|/.test(lines[i]) && !/[a-z0-9]/i.test(lines[i])) continue; // separator row
        // "\|" inside a cell is a literal pipe (for || in code)
        rows.push(lines[i].replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); }));
      }
      var html = '<div class="table-wrap"><table><thead><tr>' +
        rows[0].map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.slice(1).map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
      out.push(html);
      continue;
    }
    if (l.trim() === '') { flush(); i++; continue; }
    para.push(l); i++;
  }
  flush();
  return out.join('\n');
}

function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

/* ---------- C syntax colouring (small on purpose) ---------- */

var C_KEYWORDS = 'int|char|double|float|long|short|unsigned|signed|void|const|static|struct|union|enum|typedef|' +
  'if|else|for|while|do|switch|case|default|break|continue|return|sizeof|size_t|FILE|NULL|EOF|va_list';

function highlightC(src) {
  var re = new RegExp(
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)' +          // 1 comment
    '|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')' + // 2 string or char
    '|(^[ \\t]*#[^\\n]*)' +                               // 3 preprocessor line
    '|\\b(' + C_KEYWORDS + ')\\b' +                       // 4 keyword
    '|\\b(\\d+(?:\\.\\d+)?)\\b', 'gm');                   // 5 number
  var out = '', last = 0, m;
  while ((m = re.exec(src)) !== null) {
    out += esc(src.slice(last, m.index));
    var cls = m[1] ? 'c-com' : m[2] ? 'c-str' : m[3] ? 'c-pre' : m[4] ? 'c-kw' : 'c-num';
    out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}

/* ---------- loading (browser only) ---------- */

function loadWeeks() {
  return Promise.all(WEEK_SLUGS.map(function (slug) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = 'content/' + slug + '.js?v=' + VERSION;
      s.onload = resolve;
      s.onerror = resolve; // a missing week just doesn't appear
      document.head.appendChild(s);
    });
  }));
}

if (typeof module !== 'undefined') module.exports = { COURSE: COURSE, C: C, isCorrect: isCorrect, normOutput: normOutput };
