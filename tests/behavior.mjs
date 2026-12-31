import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Executes the real quiz code with isolated DOM and storage doubles.
function fixture(device = { userAgent: 'Desktop' }) {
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
  const stores = ['ios', 'android'].map(store => {
    const states = new Set();
    return {
      store,
      href: `https://store.example/${store}`,
      states,
      classList: { add: name => states.add(name) },
      querySelector: part => node(`${store}:${part}`)
    };
  });
  const storeGroup = {
    classList: { add: name => { storeGroup.layout = name; } },
    querySelector: selector => stores.find(({ store }) => selector.startsWith(':not') || selector.includes(':not')
      ? !selector.includes(`"${store}"`)
      : selector.includes(`"${store}"`)),
    prepend: link => { storeGroup.primary = link.store; }
  };
  const sakhiLink = { href: '#download', dataset: {} };
  const context = {
    document: {
      querySelector: selector => selector.startsWith('#download ') ? stores.find(({ store }) => selector.includes(`"${store}"`)) : node(selector),
      querySelectorAll: selector => {
        if (selector === '.store-actions') return [storeGroup];
        if (selector === '[data-preferred-store-link]') return [sakhiLink];
        return [];
      },
      addEventListener() {},
      documentElement: new Element()
    },
    window: { SIKHI_KHOJ_ANALYTICS: { event: (...args) => events.push(args) } },
    navigator: device,
    localStorage: { getItem: () => 'en', setItem() {} }
  };
  const source = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  runInNewContext(source, context);
  return { node, options, events, stores, storeGroup, sakhiLink, run: code => runInNewContext(code, context) };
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

assert.equal(f.run("preferredStore({userAgent: 'Mozilla/5.0 (iPhone)'})"), 'ios');
assert.equal(f.run("preferredStore({userAgent: 'Mozilla/5.0 (Linux; Android 16)'})"), 'android');
assert.equal(f.run("preferredStore({userAgent: 'Mozilla/5.0', userAgentData: {platform: 'Android'}})"), 'android');
assert.equal(f.run("preferredStore({userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 5})"), 'ios');
assert.equal(f.run("preferredStore({userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 0})"), null);
assert.equal(f.storeGroup.primary, undefined, 'desktop retains both original store links');
assert.equal(f.sakhiLink.href, '#download');
for (const [userAgent, store] of [['iPhone', 'ios'], ['Android 16', 'android']]) {
  const phone = fixture({ userAgent });
  assert.equal(phone.storeGroup.primary, store);
  assert.equal(phone.sakhiLink.href, `https://store.example/${store}`);
  assert.equal(phone.sakhiLink.dataset.store, store);
  assert.equal(phone.storeGroup.layout, 'has-preferred-store');
  assert.equal(phone.node(`${store}:small`).textContent, 'Get it on');
  assert.ok(phone.stores.find(link => link.store !== store).states.has('store-alternate'));
}
console.log('Device store selection checks passed.');
