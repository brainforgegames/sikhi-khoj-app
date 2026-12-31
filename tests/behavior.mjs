import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Executes the real quiz code with isolated DOM and storage doubles.
function fixture() {
  const nodes = new Map();
  const events = [];
  class Element {
    constructor() { this.dataset = {}; this.style = {}; this.listeners = {}; this.attributes = {}; this.classList = { add() {}, remove() {} }; this.value = ''; }
    addEventListener(type, callback) { this.listeners[type] = callback; }
    setAttribute(key, value) { this.attributes[key] = value; }
    removeAttribute(key) { delete this.attributes[key]; }
    focus() { this.focused = true; }
    scrollIntoView() {}
    closest() { return this; }
    querySelector(selector) { return selector === '.option' ? options[0] : node(selector); }
    querySelectorAll(selector) { return selector === '.option' ? options : []; }
  }
  function node(selector) { if (!nodes.has(selector)) nodes.set(selector, new Element()); return nodes.get(selector); }
  const options = Array.from({ length: 3 }, (_, i) => { const e = new Element(); e.dataset.option = String(i); return e; });
  const context = {
    document: { querySelector: node, querySelectorAll: () => [], addEventListener() {}, documentElement: new Element() },
    window: { SIKHI_KHOJ_ANALYTICS: { event: (...args) => events.push(args) } },
    localStorage: { getItem: () => 'en', setItem() {} }
  };
  const source = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  runInNewContext(source, context);
  return { node, options, events, run: code => runInNewContext(code, context) };
}
const f = fixture();
const answer = index => f.run(`chooseAnswer({currentTarget: {dataset: {option: '${index}'}}})`);
f.run('nextQuestion()');
assert.equal(f.run('current'), 0);
f.run("applyLanguage('pa'); applyLanguage('en')");
answer(2);
f.run("applyLanguage('pa'); applyLanguage('en')");
answer(0);
assert.equal(f.run('score'), 0, 'wrong answer remains locked across translations');
assert.ok(f.options.every(option => option.disabled));
for (const index of [0, 0, 1, 1]) { f.run('nextQuestion()'); answer(index); answer(index); f.run("applyLanguage('en')"); }
f.run('nextQuestion()');
assert.equal(f.run('score'), 4);
f.run("applyLanguage('pa'); applyLanguage('en'); nextQuestion()");
assert.match(f.node('#quiz-card').innerHTML, /4\/5/);
assert.equal(f.node('#quiz-reset').hidden, false);
assert.equal(f.events.filter(([name]) => name === 'web_quiz_completed').length, 1);
f.run('resetQuiz()');
assert.equal(f.run('score'), 0);
assert.equal(f.run('answered'), false);
assert.equal(f.run('quizComplete'), false);
for (const index of [0, 0, 0, 1, 1]) { answer(index); f.run('nextQuestion()'); }
assert.match(f.node('#quiz-card').innerHTML, /5\/5/);
assert.equal(f.events.filter(([name]) => name === 'web_quiz_completed').length, 2);

console.log('Quiz state and bilingual regression checks passed.');
