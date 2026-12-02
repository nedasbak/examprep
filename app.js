let questions = [];
let test = [];
let attempt = 0;
let language = 'lt';

const $ = (selector) => document.querySelector(selector);
const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
const escapeHtml = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function makeOptions(question) {
  const distractors = shuffle(questions.filter((item) => item !== question).map((item) => item.a)).slice(0, 3);
  return shuffle([question.a, ...distractors]);
}

async function startTest() {
  if (!questions.length) questions = await fetch('questions.json').then((response) => response.json());
  attempt += 1;
  test = shuffle(questions).slice(0, 30).map((question, index) => ({ ...question, id: index, options: question.type === 'choice' ? makeOptions(question) : [] }));
  $('#start-view').classList.add('hidden');
  $('#result-view').classList.add('hidden');
  $('#quiz-view').classList.remove('hidden');
  $('#attempt-label').textContent = `#${attempt}`;
  renderQuiz();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuiz() {
  $('#quiz-form').innerHTML = test.map((question, index) => `<article class="question-card"><div class="question-top"><span class="question-number">${String(index + 1).padStart(2, '0')}</span><h3>${escapeHtml(question.q)}</h3></div><p class="question-type">${question.type === 'choice' ? 'Pasirink vieną atsakymą' : 'Įrašyk savo atsakymą'}</p>${question.type === 'choice' ? `<div class="options">${question.options.map((option) => `<label class="option"><input type="radio" name="q${index}" value="${escapeHtml(option)}" /><span>${escapeHtml(option)}</span></label>`).join('')}</div>` : `<textarea class="answer-input" name="q${index}" placeholder="Tavo atsakymas..."></textarea>`}</article>`).join('');
  $('#progress-label').textContent = `30 klausimų`;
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
  const results = test.map((question, index) => {
    const field = document.querySelector(`[name="q${index}"]`);
    const value = field?.type === 'radio' ? document.querySelector(`[name="q${index}"]:checked`)?.value || '' : field?.value || '';
    return { ...question, value, good: isCorrect(question, value) };
  });
  renderResults(results);
}

function renderResults(results) {
  const score = results.filter((result) => result.good).length;
  $('#quiz-view').classList.add('hidden');
  $('#result-view').classList.remove('hidden');
  $('#score-value').textContent = score;
  $('#result-title').textContent = score >= 24 ? 'Puikus rezultatas!' : score >= 18 ? 'Labai gerai!' : 'Dar šiek tiek praktikos!';
  $('#result-subtitle').textContent = `Atsakei teisingai į ${score} iš ${results.length} klausimų.`;
  $('#review-count').textContent = `${results.filter((result) => !result.good).length} klaidinga`;
  $('#review-list').innerHTML = results.map((result, index) => `<article class="review-item ${result.good ? 'correct' : ''}"><span class="review-status">${result.good ? 'TEISINGAI' : 'NETEISINGAI'}</span><div class="review-question">${index + 1}. ${escapeHtml(result.q)}</div><div class="review-answer">Tavo atsakymas: <b>${escapeHtml(result.value || 'Neatsakyta')}</b><br />Teisingas atsakymas: <b>${escapeHtml(result.a)}</b></div></article>`).join('');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleLanguage() {
  const combo = document.querySelector('.goog-te-combo');
  if (!combo) return;
  language = language === 'lt' ? 'en' : 'lt';
  combo.value = language;
  combo.dispatchEvent(new Event('change'));
  $('#language-toggle').textContent = language === 'lt' ? 'English' : 'Lietuviškai';
}

window.googleTranslateElementInit = () => new google.translate.TranslateElement({ pageLanguage: 'lt', includedLanguages: 'en,lt', autoDisplay: false }, 'google_translate_element');
$('#start-btn').addEventListener('click', startTest);
$('#finish-btn').addEventListener('click', finish);
$('#restart-btn').addEventListener('click', startTest);
$('#new-test-btn').addEventListener('click', startTest);
$('#language-toggle').addEventListener('click', toggleLanguage);
