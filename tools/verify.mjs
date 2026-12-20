// Checks every question bank: structure, and every runnable answer against real gcc output.
// Usage: node tools/verify.mjs [w03 ...]      (no args = all weeks)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync(path.join(root, 'assets/core.js'), 'utf8'), ctx);
const { WEEK_SLUGS, normOutput, isCorrect } = ctx;
const only = process.argv.slice(2);
const slugs = WEEK_SLUGS.filter(s => !only.length || only.includes(s));
for (const s of slugs) {
  const f = path.join(root, 'content', s + '.js');
  if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}

const PRELUDE = ['stdio.h', 'stdlib.h', 'string.h', 'ctype.h', 'math.h', 'stdarg.h', 'time.h']
  .map(h => `#include <${h}>`).join('\n') + '\n';

function source(q, code) {
  const body = code ?? q.program ?? q.code;
  return PRELUDE + (/\bmain\s*\(/.test(body) ? body : `int main(void)\n{\n${body}\nreturn 0;\n}\n`);
}

function build(src, extra = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cs1101-'));
  fs.writeFileSync(path.join(dir, 'p.c'), src);
  const r = spawnSync('gcc', ['-std=c11', ...(extra.length ? extra : ['-w']), 'p.c', '-o', 'p', '-lm'], { cwd: dir, encoding: 'utf8' });
  return { dir, ok: r.status === 0, err: r.stderr };
}

function run(q, src) {
  const b = build(src);
  if (!b.ok) return { error: 'compile failed:\n' + b.err };
  for (const [name, text] of Object.entries(q.files || {})) fs.writeFileSync(path.join(b.dir, name), text);
  const r = spawnSync('./p', q.args || [], { cwd: b.dir, input: q.stdin || '', encoding: 'utf8', timeout: 5000 });
  if (r.error) return { error: String(r.error) };
  return { out: r.stdout };
}

let fails = 0, checked = 0, count = 0;
const fail = (q, msg) => { fails++; console.log(`\n✗ ${q.id}: ${msg}`); };

for (const w of ctx.COURSE.weeks) {
  for (const q of w.questions) {
    count++;
    if (!q.q || !q.explain) fail(q, 'missing q or explain');
    if (!['mcq', 'output', 'blank'].includes(q.type)) fail(q, 'bad type ' + q.type);
    if (q.type === 'mcq') {
      if (!(q.answer >= 0 && q.answer < q.choices.length)) fail(q, 'answer index out of range');
      if (new Set(q.choices).size !== q.choices.length) fail(q, 'duplicate choices');
    }
    if (q.type === 'blank' && !/____/.test(q.code)) fail(q, 'blank without ____');
    if (q.trace && !(q.trace.cols && q.trace.rows.every(r => r.length === q.trace.cols.length))) fail(q, 'bad trace shape');

    // Runnable checks
    if (q.compileError) {
      checked++;
      // gcc 14+ makes implicit declarations an error; ask for that on older gcc too
      const b = build(source(q), ['-Werror=implicit-function-declaration', '-Werror=int-conversion', '-Werror=incompatible-pointer-types']);
      if (b.ok) fail(q, 'expected a compile/link error, but it built');
      continue;
    }
    let expected = null, srcs = [];
    if (q.type === 'output') { expected = q.answer; srcs = [source(q)]; }
    else if (q.type === 'mcq' && q.run) { expected = q.choices[q.answer]; srcs = [source(q)]; }
    else if (q.type === 'blank' && q.expect !== undefined) {
      expected = q.expect;
      srcs = q.answer.map(a => source(q, (q.program || q.code).replace('____', a)));
    }
    if (expected === null) continue;
    checked++;
    for (const src of srcs) {
      const r = run(q, src);
      if (r.error) { fail(q, r.error); break; }
      if (normOutput(r.out, q.exact) !== normOutput(expected, q.exact)) {
        fail(q, `stored answer differs from gcc\n  stored: ${JSON.stringify(expected)}\n  real:   ${JSON.stringify(r.out)}`);
        break;
      }
    }
    if (q.type === 'output' && !isCorrect(q, q.answer)) fail(q, 'answer does not match itself');
  }
}

console.log(`\n${count} questions, ${checked} run through gcc, ${fails} failures.`);
process.exit(fails ? 1 : 0);
