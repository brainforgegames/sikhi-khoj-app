const QUIZ = Object.freeze([
  {
    topic: ['ਗੁਰਬਾਣੀ ਅਤੇ ਗੁਰਮਤਿ', 'GURBANI & GURMAT'],
    question: ['ਅੰਗ 1 ਉੱਤੇ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦਾ ਆਰੰਭ ਕਿਸ ਪੰਕਤੀ ਨਾਲ ਹੁੰਦਾ ਹੈ?', 'Which line opens Sri Guru Granth Sahib Ji on Ang 1?'],
    options: [
      ['ਮੂਲ ਮੰਤਰ', 'The Mool Mantar'],
      ['ਅਰਦਾਸ', 'The Ardas'],
      ['ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ', 'The Sikh Rehat Maryada']
    ],
    answer: 0,
    explanation: ['ਅੰਗ 1 ਮੂਲ ਮੰਤਰ ਨਾਲ ਆਰੰਭ ਹੁੰਦਾ ਹੈ।', 'Ang 1 opens with the Mool Mantar.']
  },
  {
    topic: ['ਗੁਰੂ ਸਾਹਿਬਾਨ', 'GURU SAHIBAN'],
    question: ['ਗੁਰੂ ਅਮਰਦਾਸ ਜੀ ਦਾ ਜਨਮ ਕਿੱਥੇ ਹੋਇਆ?', 'Where was Guru Amar Das Ji born?'],
    options: [['ਬਾਸਰਕੇ', 'Basarke'], ['ਖਡੂਰ', 'Khadur'], ['ਕਰਤਾਰਪੁਰ', 'Kartarpur']],
    answer: 0,
    explanation: ['ਗੁਰੂ ਅਮਰਦਾਸ ਜੀ ਦਾ ਜਨਮ 1479 ਵਿੱਚ ਅਜੋਕੇ ਅੰਮ੍ਰਿਤਸਰ ਜ਼ਿਲ੍ਹੇ ਦੇ ਪਿੰਡ ਬਾਸਰਕੇ ਵਿੱਚ ਹੋਇਆ।', 'Guru Amar Das Ji was born in 1479 at Basarke, in today’s Amritsar district.']
  },
  {
    topic: ['ਖ਼ਾਲਸਾ ਅਤੇ ਰਹਿਤ', 'KHALSA & REHAT'],
    question: ['ਸਿੱਖ ਰਸਮਾਂ ਦੇ ਦੋ ਜ਼ਰੂਰੀ ਅੰਗ ਕਿਹੜੇ ਹਨ?', 'Which two things are essential in Sikh ceremonies?'],
    options: [
      ['ਗੁਰਬਾਣੀ ਦਾ ਪਾਠ ਅਤੇ ਅਰਦਾਸ', 'Recitation of Gurbani and the Ardas'],
      ['ਦਾਅਵਤ ਅਤੇ ਸੰਗੀਤ', 'A feast and music'],
      ['ਜਨਮ-ਪੱਤਰੀ ਅਤੇ ਪੁਜਾਰੀ', 'Horoscopes and a priest']
    ],
    answer: 0,
    explanation: ['ਸਿੱਖ ਰਸਮਾਂ ਵਿੱਚ ਗੁਰਬਾਣੀ ਦਾ ਪਾਠ ਅਤੇ ਅਰਦਾਸ ਜ਼ਰੂਰੀ ਹਨ।', 'Gurbani and Ardas are essential in Sikh ceremonies.']
  },
  {
    topic: ['ਸਿੱਖ ਵਿਰਸਾ ਅਤੇ ਅਸਥਾਨ', 'SIKH HERITAGE & PLACES'],
    question: ['ਸਿੰਗਾਪੁਰ ਦਾ ਪਹਿਲਾ ਗੁਰਦੁਆਰਾ ਸਾਹਿਬ ਕਿਨ੍ਹਾਂ ਦੀ ਸੇਵਾ ਕਰਦਾ ਸੀ?', 'Who did Singapore’s first Gurudwara Sahib serve?'],
    options: [
      ['ਯੂਨੀਵਰਸਿਟੀ ਦੇ ਸਿੱਖ ਵਿਦਿਆਰਥੀ', 'Sikh university students'],
      ['ਪੁਲਿਸ ਵਿੱਚ ਸੇਵਾ ਕਰਦੇ ਸਿੱਖ', 'Sikhs serving in the police'],
      ['ਰੇਲਵੇ ਬਣਾਉਣ ਵਾਲੇ ਸਿੱਖ', 'Sikh railway builders']
    ],
    answer: 1,
    explanation: ['ਪਹਿਲਾ ਗੁਰਦੁਆਰਾ ਸਾਹਿਬ ਪਰਲਜ਼ ਹਿੱਲ ਦੇ ਪੁਲਿਸ ਅਹਾਤੇ ਵਿੱਚ ਸੀ ਅਤੇ ਸਿੱਖ ਪੁਲਿਸ ਦਸਤੇ ਦੀ ਸੇਵਾ ਕਰਦਾ ਸੀ।', 'The first Gurudwara Sahib stood in the police compound at Pearl’s Hill and served the Sikh police contingent.']
  },
  {
    topic: ['ਸਿੱਖ ਸ਼ਖ਼ਸੀਅਤਾਂ', 'SIKH PERSONALITIES'],
    question: ['ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਦੀਆਂ ਵਾਰਾਂ ਕਿਸ ਬੋਲੀ ਵਿੱਚ ਹਨ?', 'What language are Bhai Gurdas Ji’s Vaaran written in?'],
    options: [['ਫ਼ਾਰਸੀ', 'Persian'], ['ਪੰਜਾਬੀ', 'Punjabi'], ['ਸੰਸਕ੍ਰਿਤ', 'Sanskrit']],
    answer: 1,
    explanation: ['ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਦੀਆਂ ਵਾਰਾਂ ਪੰਜਾਬੀ ਵਿੱਚ ਹਨ। ਉਨ੍ਹਾਂ ਦੇ ਕਬਿੱਤ ਸਵੱਯੇ ਬ੍ਰਜ ਭਾਸ਼ਾ ਵਿੱਚ ਹਨ।', 'His Vaaran are in Punjabi. His Kabitt Savaiye are in Braj.']
  }
]);

function preferredStore(device) {
  if (device.userAgentData?.platform === 'Android' || /Android/i.test(device.userAgent)) return 'android';
  if (/iPhone|iPad|iPod/i.test(device.userAgent) || (device.platform === 'MacIntel' && device.maxTouchPoints > 1)) return 'ios';
  return null;
}

function prioritizeStore(device) {
  const store = preferredStore(device);
  if (!store) return;

  document.querySelectorAll('.store-actions').forEach(group => {
    const primary = group.querySelector(`[data-store="${store}"]`);
    const secondary = group.querySelector(`[data-store]:not([data-store="${store}"])`);
    primary.querySelector('small').textContent = 'Get it on';
    if (store === 'ios') primary.querySelector('strong').textContent = 'the App Store';
    secondary.classList.add('store-alternate');
    group.prepend(primary);
    group.classList.add('has-preferred-store');
  });
  const storeUrl = document.querySelector(`#download [data-store="${store}"]`).href;
  document.querySelectorAll('[data-preferred-store-link]').forEach(link => {
    link.href = storeUrl;
    link.dataset.store = store;
  });
}

const LANGUAGE_KEY = 'sikhi-khoj-language';
const languageChoices = document.querySelectorAll('[data-language-choice]');
const analytics = window.SIKHI_KHOJ_ANALYTICS || { event() {} };
let activeLanguage = 'pa';

function savedLanguage() {
  try {
    const value = localStorage.getItem(LANGUAGE_KEY);
    return value === 'pa' || value === 'en' ? value : null;
  } catch {
    return null;
  }
}

function copy(pair) {
  return pair[activeLanguage === 'pa' ? 0 : 1];
}

function applyLanguage(language, persist = true) {
  activeLanguage = language === 'en' ? 'en' : 'pa';
  document.documentElement.lang = activeLanguage;
  document.querySelectorAll('[data-pa][data-en]').forEach(element => {
    element.textContent = element.dataset[activeLanguage];
  });
  document.querySelectorAll('[data-alt-pa][data-alt-en]').forEach(image => {
    image.alt = image.dataset[activeLanguage === 'pa' ? 'altPa' : 'altEn'];
  });
  document.querySelectorAll('[data-src-pa][data-src-en]').forEach(image => {
    const source = image.dataset[activeLanguage === 'pa' ? 'srcPa' : 'srcEn'];
    if (image.getAttribute('src') !== source) image.setAttribute('src', source);
  });
  languageChoices.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.languageChoice === activeLanguage));
  });
  if (persist) {
    try { localStorage.setItem(LANGUAGE_KEY, activeLanguage); } catch { /* Storage may be unavailable. */ }
  }
  if (quizComplete) renderResult();
  else renderQuestion();
}

languageChoices.forEach(button => button.addEventListener('click', () => {
  if (button.dataset.languageChoice === activeLanguage) return;
  applyLanguage(button.dataset.languageChoice);
  analytics.event('web_language_selected', { language: activeLanguage, selection_context: 'switcher' });
}));

document.addEventListener('click', event => {
  const link = event.target.closest('a[data-store]');
  if (link) analytics.event('web_store_clicked', { language: activeLanguage, store: link.dataset.store, placement: link.dataset.placement });
});

let current = 0;
let score = 0;
let answered = false;
let selectedAnswer = null;
let quizComplete = false;
let quizStarted = false;

const card = document.querySelector('#quiz-card');
const counter = document.querySelector('#quiz-counter');
const bar = document.querySelector('#quiz-progress-bar');
const resetButton = document.querySelector('#quiz-reset');

function renderQuestion() {
  const item = QUIZ[current];
  counter.textContent = activeLanguage === 'pa' ? `ਸਵਾਲ ${current + 1} / ${QUIZ.length}` : `QUESTION ${current + 1} / ${QUIZ.length}`;
  bar.style.width = `${((current + 1) / QUIZ.length) * 100}%`;
  resetButton.hidden = true;
  card.innerHTML = `
    <div class="question-card">
      <span class="question-topic">${copy(item.topic)}</span>
      <h3>${copy(item.question)}</h3>
      <div class="options">
        ${item.options.map((option, index) => `
          <button class="option" type="button" data-option="${index}">
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <strong>${copy(option)}</strong>
            <span class="option-state" aria-hidden="true"></span>
          </button>`).join('')}
      </div>
      <div id="quiz-feedback"></div>
    </div>`;
  card.querySelectorAll('.option').forEach(button => button.addEventListener('click', chooseAnswer));
  if (answered) renderAnswer();
}

function chooseAnswer(event) {
  if (answered) return;
  if (!quizStarted) {
    quizStarted = true;
    analytics.event('web_quiz_started', { language: activeLanguage, question_count: QUIZ.length });
  }
  answered = true;
  const selected = Number(event.currentTarget.dataset.option);
  const item = QUIZ[current];
  if (selected === item.answer) score += 1;
  selectedAnswer = selected;
  renderAnswer();
  document.querySelector('.next-question').focus({ preventScroll: true });
}

function renderAnswer() {
  const selected = selectedAnswer;
  const item = QUIZ[current];
  card.querySelectorAll('.option').forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) {
      button.classList.add('correct');
      button.querySelector('.option-state').textContent = '✓';
    }
    if (index === selected && index !== item.answer) {
      button.classList.add('wrong');
      button.querySelector('.option-state').textContent = '✕';
    }
  });
  const correct = selected === item.answer;
  document.querySelector('#quiz-feedback').innerHTML = `
    <div class="feedback" role="status">
      <b>${correct ? (activeLanguage === 'pa' ? '✓ ਬਿਲਕੁਲ ਠੀਕ!' : '✓ Correct!') : (activeLanguage === 'pa' ? 'ਸਹੀ ਜਵਾਬ ਵੇਖੋ' : 'Learn this one')}</b>
      <p>${copy(item.explanation)}</p>
    </div>
    <button class="button button-primary next-question" type="button">
      <span>${current === QUIZ.length - 1 ? (activeLanguage === 'pa' ? 'ਨਤੀਜਾ ਵੇਖੋ' : 'SEE MY RESULT') : (activeLanguage === 'pa' ? 'ਅਗਲਾ ਸਵਾਲ' : 'NEXT QUESTION')}</span>
    </button>`;
  document.querySelector('.next-question').addEventListener('click', nextQuestion);
}

function nextQuestion() {
  if (!answered || quizComplete) return;
  if (current < QUIZ.length - 1) {
    current += 1;
    answered = false;
    selectedAnswer = null;
    renderQuestion();
    card.querySelector('.option').focus();
    return;
  }
  quizComplete = true;
  analytics.event('web_quiz_completed', { language: activeLanguage, score, question_count: QUIZ.length });
  renderResult();
  resetButton.focus();
}

function renderResult() {
  counter.textContent = activeLanguage === 'pa' ? 'ਕੁਇਜ਼ ਪੂਰਾ' : 'QUIZ COMPLETE';
  bar.style.width = '100%';
  resetButton.hidden = false;
  const message = score === 5
    ? ['ਕਮਾਲ! ਪੂਰੇ ਅੰਕ।', 'Excellent — a perfect score.']
    : score >= 3
      ? ['ਬਹੁਤ ਵਧੀਆ!', 'Well done — keep exploring.']
      : ['ਹਰ ਸਵਾਲ ਇੱਕ ਨਵੀਂ ਖੋਜ ਹੈ।', 'Every question is a new discovery.'];
  card.innerHTML = `
    <div class="result-card">
      <div class="result-ring"><div><strong>${score}/${QUIZ.length}</strong><span>${activeLanguage === 'pa' ? 'ਤੁਹਾਡਾ ਸਕੋਰ' : 'YOUR SCORE'}</span></div></div>
      <h3>${copy(message)}</h3>
      <a class="button" href="#download">${copy(['ਐਪ ਲਵੋ', 'Get the app'])}</a>
    </div>`;
}

function resetQuiz() {
  analytics.event('web_quiz_restarted', { language: activeLanguage, previous_score: score });
  current = 0;
  score = 0;
  answered = false;
  selectedAnswer = null;
  quizComplete = false;
  quizStarted = false;
  renderQuestion();
  card.querySelector('.option').focus();
}

resetButton.addEventListener('click', resetQuiz);
document.querySelector('#year').textContent = new Date().getFullYear();
applyLanguage(savedLanguage() || 'pa', false);
prioritizeStore(navigator);

const previewTrack = document.querySelector('#app-previews');
const previewDots = [...document.querySelectorAll('.preview-dots a')];

previewDots.forEach((dot, index) => {
  dot.addEventListener('click', event => {
    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    previewTrack.scrollTo({ left: index * previewTrack.clientWidth, behavior: reduceMotion ? 'instant' : 'smooth' });
  });
});

previewTrack.addEventListener('scroll', () => {
  const index = Math.round(previewTrack.scrollLeft / previewTrack.clientWidth);
  previewDots.forEach((dot, position) => {
    if (position === index) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}, { passive: true });
