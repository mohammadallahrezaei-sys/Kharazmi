const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { stripTypeScriptTypes } = require('node:module');

const clinic = fs.readFileSync('clinic_app.js', 'utf8');
const compare = clinic.match(/const byDate=\(e,t\)=>[^;]+;/)[0];
const followupLogic = clinic.slice(clinic.indexOf('const isOccFu='), clinic.indexOf('function renderOccFollowups()'));
const exams = [
  { id: 'old-restricted', employee_id: 'one', exam_date: '2024-01-01', fitness: 'fit_restricted' },
  { id: 'new-fit', employee_id: 'one', exam_date: '2025-01-01', fitness: 'fit' },
  { id: 'old-fit', employee_id: 'two', exam_date: '2024-01-01', fitness: 'fit' },
  { id: 'new-restricted', employee_id: 'two', exam_date: '2025-01-01', fitness: 'fit_restricted' },
  { id: 'referred', employee_id: 'three', exam_date: '2025-01-01', recommendations: 'ارجاع به متخصص' }
];
const rows = vm.runInNewContext(compare + followupLogic + '\noccExamFollowupRows()', { exams, followups: [] });
assert.deepEqual(Array.from(rows, row => row.ex.id).sort(), ['new-restricted', 'referred']);

const auth = fs.readFileSync('auth.js', 'utf8');
const filter = auth.slice(auth.indexOf('const k=/^\\s*'), auth.indexOf('const E={}'));
const makeFilter = manager => vm.runInNewContext('const S={canSeeExams:()=>'+manager+'};'+filter+'\nS.visibleFollowups');
const followups = [
  { title: 'پیگیری معاینه طب کار: قدیمی' },
  { title: 'پیگیری یافته‌های معاینه طب کار' },
  { title: 'معاینه طب کار بعدی' },
  { title: 'پیگیری عادی' }
];
assert.deepEqual(Array.from(makeFilter(false)(followups), x => x.title), ['پیگیری عادی']);
assert.equal(makeFilter(true)(followups).length, 4);

let source = fs.readFileSync('supabase/functions/risk-vision/index.ts', 'utf8');
source = source.replace(/^import .*?;\s*/m, '').replace('export default {', 'globalThis.handler = {');
const context = {
  Deno: { env: { get: key => key === 'OPENROUTER_API_KEY' ? 'test-key' : undefined } },
  withSupabase: (_options, handler) => handler,
  fetch: async () => new Response(JSON.stringify({model:'mock-model',choices:[{message:{content:'{"score_review":"بررسی شد"}'}}]}), { status: 200 }),
  Response, Request, AbortSignal, URL, console, setTimeout, clearTimeout
};
vm.runInNewContext(stripTypeScriptTypes(source, { mode: 'strip' }), context);
(async () => {
  const req = new Request('https://local.invalid', { method: 'POST', body: JSON.stringify({ task: 'ergo_review', method: 'rula', assessment: { result: { final: 3 } } }) });
  const response = await context.handler.fetch(req);
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.model, 'mock-model');
  assert.equal(result.score, 3);
  assert.equal(result.score_review, 'بررسی شد');
  console.log('Occupational regression checks passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
