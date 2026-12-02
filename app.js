let questions = [];
let test = [];
let attempt = 0;
let language = 'lt';
let lastResults = null;

const $ = (selector) => document.querySelector(selector);
const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
const escapeHtml = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const display = (question, field) => {
  const key = field.toLowerCase();
  return language === 'en' ? (question[`en${field}`] || question[key]) : question[key];
};

function makeOptions(question) {
  return shuffle([question.a, ...shuffle(questions.filter((item) => item !== question).map((item) => item.a)).slice(0, 3)]);
}

async function startTest() {
  if (!questions.length) questions = await fetch('questions.json').then((response) => response.json());
  attempt += 1;
  lastResults = null;
  language = 'lt';
  $('#language-toggle').textContent = 'English';
  test = shuffle(questions).slice(0, 30).map((question, index) => ({ ...question, id: index, options: question.type === 'choice' ? makeOptions(question) : [] }));
  $('#start-view').classList.add('hidden');
  $('#result-view').classList.add('hidden');
  $('#quiz-view').classList.remove('hidden');
  $('#attempt-label').textContent = `#${attempt}`;
  renderQuiz();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuiz() {
  $('#quiz-form').innerHTML = test.map((question, index) => `<article class="question-card"><div class="question-top"><span class="question-number">${String(index + 1).padStart(2, '0')}</span><h3>${escapeHtml(display(question, 'Q'))}</h3></div><p class="question-type">${question.type === 'choice' ? (language === 'en' ? 'Choose one answer' : 'Pasirink vieną atsakymą') : (language === 'en' ? 'Write your answer' : 'Įrašyk savo atsakymą')}</p>${question.type === 'choice' ? `<div class="options">${question.options.map((option) => `<label class="option"><input type="radio" name="q${index}" value="${escapeHtml(option)}" /><span>${escapeHtml(language === 'en' ? (question.enOptions?.[option] || option) : option)}</span></label>`).join('')}</div>` : `<textarea class="answer-input" name="q${index}" placeholder="${language === 'en' ? 'Your answer...' : 'Tavo atsakymas...'}"></textarea>`}</article>`).join('');
  $('#progress-label').textContent = language === 'en' ? '30 questions' : '30 klausimų';
  $('#progress-bar').style.width = '100%';
}

function isCorrect(question, value) {
  if (!value.trim()) return false;
  if (question.type === 'choice') return normalize(value) === normalize(question.a);
  const answer = normalize(value);
  const keywords = Array.isArray(question.keywords) ? question.keywords.map(normalize).filter(Boolean) : [];
  if (keywords.length === 0) return answer.includes(normalize(question.a));
  return keywords.filter((keyword) => answer.includes(keyword)).length >= Math.min(2, keywords.length);
}

function finish() {
  lastResults = test.map((question, index) => {
    const field = document.querySelector(`[name="q${index}"]`);
    const value = field?.type === 'radio' ? document.querySelector(`[name="q${index}"]:checked`)?.value || '' : field?.value || '';
    return { ...question, value, good: isCorrect(question, value) };
  });
  renderResults();
}

function renderResults() {
  const results = lastResults;
  const score = results.filter((result) => result.good).length;
  $('#quiz-view').classList.add('hidden');
  $('#result-view').classList.remove('hidden');
  $('#score-value').textContent = score;
  $('#result-title').textContent = language === 'en' ? (score >= 24 ? 'Excellent result!' : score >= 18 ? 'Very good!' : 'More practice needed!') : (score >= 24 ? 'Puikus rezultatas!' : score >= 18 ? 'Labai gerai!' : 'Dar šiek tiek praktikos!');
  $('#result-subtitle').textContent = language === 'en' ? `You answered ${score} of ${results.length} questions correctly.` : `Atsakei teisingai į ${score} iš ${results.length} klausimų.`;
  $('#review-count').textContent = language === 'en' ? `${results.filter((result) => !result.good).length} incorrect` : `${results.filter((result) => !result.good).length} klaidinga`;
  $('#review-list').innerHTML = results.map((result, index) => `<article class="review-item ${result.good ? 'correct' : ''}"><span class="review-status">${result.good ? (language === 'en' ? 'CORRECT' : 'TEISINGAI') : (language === 'en' ? 'INCORRECT' : 'NETEISINGAI')}</span><div class="review-question">${index + 1}. ${escapeHtml(display(result, 'Q'))}</div><div class="review-answer">${language === 'en' ? 'Your answer' : 'Tavo atsakymas'}: <b>${escapeHtml(result.value || (language === 'en' ? 'Not answered' : 'Neatsakyta'))}</b><br />${language === 'en' ? 'Correct answer' : 'Teisingas atsakymas'}: <b>${escapeHtml(display(result, 'A'))}</b></div></article>`).join('');
}

async function translateText(text) {
  try {
    const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=lt&tl=en&dt=t&q=${encodeURIComponent(text)}`);
    const data = await response.json();
    const translated = Array.isArray(data?.[0]) ? data[0].map((part) => part?.[0] || '').join('') : '';
    return translated && !/warning|available free translations|mymemory/i.test(translated) ? translated : text;
  } catch {
    return text;
  }
}

async function translateCurrentPage() {
  const texts = [...new Set(test.flatMap((question) => [question.q, question.a, ...question.options]))];
  const translated = await Promise.all(texts.map(async (text) => [text, await translateText(text)]));
  const map = Object.fromEntries(translated);
  test = test.map((question) => ({ ...question, enQ: map[question.q], enA: map[question.a], enOptions: Object.fromEntries(question.options.map((option) => [option, map[option] || option])) }));
  language = 'en';
  $('#language-toggle').textContent = 'Lietuviškai';
  if (lastResults) renderResults(); else renderQuiz();
}

async function toggleLanguage() {
  if (language === 'en') {
    language = 'lt';
    $('#language-toggle').textContent = 'English';
    if (lastResults) renderResults(); else renderQuiz();
    return;
  }
  $('#language-toggle').textContent = 'Translating...';
  await translateCurrentPage();
}

$('#start-btn').addEventListener('click', startTest);
$('#finish-btn').addEventListener('click', finish);
$('#restart-btn').addEventListener('click', startTest);
$('#new-test-btn').addEventListener('click', startTest);
$('#language-toggle').addEventListener('click', toggleLanguage);
