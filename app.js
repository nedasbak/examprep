const questions = [
  {q:'Kokia kvalifikacija įgyjama baigus šią programą ir kokio LTKS lygio?',a:'Jaunesnysis programuotojas, IV LTKS lygis.',type:'choice',o:['Jaunesnysis programuotojas, IV LTKS lygis.','Programinės įrangos architektas, VI LTKS lygis.','Tinklo administratorius, V LTKS lygis.','Duomenų analitikas, III LTKS lygis.']},
  {q:'Kokia programos apimtis pirminiame ir tęstiniame mokyme?',a:'Pirminis – 60 kreditų; tęstinis – 50 kreditų.',type:'text',k:['60','50']},
  {q:'Kokie trys privalomieji kvalifikaciją sudarantys moduliai?',a:'Informacinių sistemų projektavimas ir kūrimas; duomenų bazių projektavimas ir kūrimas; programavimo aplinkos ir kūrimo proceso valdymas.',type:'text',k:['informacinių sistemų','duomenų bazių','programavimo aplinkos']},
  {q:'Ką reiškia „front-end“ programinė įranga?',a:'Vartotojo pusės, naršyklėje veikianti programinė įranga – sąsaja, su kuria tiesiogiai sąveikauja vartotojas.',type:'choice',o:['Vartotojo pusės, naršyklėje veikianti programinė įranga.','Tik duomenų bazės serverio programa.','Operacinės sistemos branduolys.','Tik failų atsarginių kopijų sistema.']},
  {q:'Kaip internetinis puslapis patenka į naršyklę?',a:'Naršyklė per DNS suranda serverio IP, siunčia HTTP(S) užklausą, gauna HTML ir parsisiunčia susietus CSS bei JavaScript failus.',type:'text',k:['DNS','HTTP','HTML']},
  {q:'Kas yra HTTP užklausa ir kokie pagrindiniai jos metodai?',a:'Kliento prašymas serveriui gauti ar pakeisti resursą. Pagrindiniai metodai: GET, POST, PUT, PATCH, DELETE.',type:'choice',o:['Kliento prašymas serveriui; GET, POST, PUT, PATCH, DELETE.','Tik naršyklės klaidos pranešimas; HTML, CSS, JS.','Duomenų bazės lentelė; SELECT ir JOIN.','Šifravimo raktas; AES ir RSA.']},
  {q:'Kokie failai dažniausiai sudaro internetinį puslapį?',a:'HTML sudaro struktūrą, CSS – išvaizdą, JavaScript – elgseną.',type:'text',k:['HTML','CSS','JavaScript']},
  {q:'Kokia yra pagrindinė HTML dokumento struktūra?',a:'<!DOCTYPE html>, html, head ir body.',type:'choice',o:['<!DOCTYPE html>, html, head ir body.','Tik body ir script.','json, css ir server.js.','header, footer ir database.']},
  {q:'Kas yra semantinės HTML žymės?',a:'Žymės, nusakančios turinio prasmę, pavyzdžiui header, nav, main, article, section ir footer.',type:'text',k:['header','main','footer']},
  {q:'Kuo skiriasi blokiniai ir eilutiniai (inline) elementai?',a:'Blokiniai užima visą eilutės plotį ir prasideda naujoje eilutėje, o inline užima tik turinio plotį.',type:'choice',o:['Blokiniai užima eilutę, inline tik turinio plotį.','Inline visada užima visą langą.','Jie nesiskiria.','Blokiniai veikia tik JavaScript kode.']},
  {q:'Kas yra CSS ir kokiais būdais jį galima prijungti?',a:'Pakopiniai stilių šablonai. CSS galima prijungti išoriniu failu, style žyme arba style atributu.',type:'text',k:['pakopiniai','išoriniu','style']},
  {q:'Kuo skiriasi Flexbox ir Grid?',a:'Flexbox yra vienmatis, o Grid – dvimatis maketavimo būdas.',type:'choice',o:['Flexbox vienmatis, Grid dvimatis.','Flexbox skirtas tik spalvoms, Grid tik šriftams.','Grid vienmatis, Flexbox dvimatis.','Jie yra skirtingi JavaScript tipai.']},
  {q:'Kas yra responsyvus dizainas?',a:'Puslapis prisitaiko prie ekrano dydžio naudojant media užklausas, lanksčius vienetus ir paveikslėlius.',type:'text',k:['prisitaiko','ekrano','media']},
  {q:'Paversk 13 į dvejetainę sistemą.',a:'1101.',type:'choice',o:['1101','1011','1110','1001']},
  {q:'Paversk dvejetainį 101010 į dešimtainį.',a:'42.',type:'text',k:['42']},
  {q:'Paversk 255 į šešioliktainę sistemą.',a:'FF.',type:'choice',o:['FF','F0','EE','255']},
  {q:'Kas yra bitas ir baitas?',a:'Bitas yra mažiausias informacijos vienetas, o baitas yra 8 bitai.',type:'text',k:['bitas','8 bitai']},
  {q:'Kiek skirtingų reikšmių galima užkoduoti n bitų?',a:'2ⁿ reikšmių. Pavyzdžiui, 8 bitai – 256 reikšmės.',type:'choice',o:['2ⁿ','n²','n + 2','10ⁿ']},
  {q:'Kokios pagrindinės Būlio algebros operacijos?',a:'AND, OR, NOT ir XOR.',type:'text',k:['AND','OR','NOT']},
  {q:'Kas yra algoritmas?',a:'Baigtinė aiškių žingsnių seka uždaviniui spręsti.',type:'choice',o:['Baigtinė aiškių žingsnių seka uždaviniui spręsti.','Atsitiktinių failų rinkinys.','Tik kompiuterio komponentas.','Duomenų bazės slaptažodis.']},
  {q:'Kas būtina kiekvienai rekursinei funkcijai?',a:'Bazinis sustojimo atvejis ir rekursinis žingsnis, artėjantis prie jo.',type:'text',k:['bazinis','rekursinis']},
  {q:'Kuo skiriasi stekas ir eilė?',a:'Stekas veikia LIFO principu, o eilė – FIFO principu.',type:'choice',o:['Stekas – LIFO, eilė – FIFO.','Stekas – FIFO, eilė – LIFO.','Abu veikia tik atsitiktinai.','Stekas skirtas tik CSS.']},
  {q:'Kas yra algoritmo sudėtingumas Big O?',a:'Kaip auga vykdymo laikas arba atminties poreikis didėjant duomenų kiekiui.',type:'text',k:['auga','vykdymo','duomenų']},
  {q:'Kas yra NodeJS?',a:'JavaScript vykdymo aplinka už naršyklės ribų, paremta V8 varikliu.',type:'choice',o:['JavaScript vykdymo aplinka už naršyklės ribų.','CSS komponentų biblioteka.','SQL duomenų bazė.','HTML redaktorius.']},
  {q:'Kas yra NPM?',a:'Node Package Manager – paketų tvarkyklė ir viešas paketų registras.',type:'text',k:['Node Package Manager','paketų']},
  {q:'Kokie JavaScript primityvūs duomenų tipai?',a:'string, number, bigint, boolean, undefined, null ir symbol.',type:'choice',o:['string, number, bigint, boolean, undefined, null, symbol.','array, object, function, class.','HTML, CSS, DOM, URL.','GET, POST, PUT, DELETE.']},
  {q:'Kuo skiriasi var, let ir const?',a:'var turi funkcijos sritį, let ir const – bloko sritį; const kintamojo negalima priskirti iš naujo.',type:'text',k:['var','let','const']},
  {q:'Kuo skiriasi == ir ===?',a:'== lygina po tipų konversijos, o === lygina ir reikšmę, ir tipą.',type:'choice',o:['== konvertuoja tipus, === lygina ir tipą.','=== visada konvertuoja tipus, == niekada.','Jie visiškai vienodi.','Abu skirti tik priskyrimui.']},
  {q:'Kas yra uždarinys (closure)?',a:'Funkcija, kuri prisimena savo išorinės srities kintamuosius net jai pasibaigus.',type:'text',k:['funkcija','išorinės srities','kintamuosius']},
  {q:'Kas yra XSS?',a:'Cross-Site Scripting – kenkėjiškas JavaScript įterpiamas į puslapį ir vykdomas kitų vartotojų naršyklėse.',type:'choice',o:['Kenkėjiškas JavaScript įterpimas į puslapį.','Serverio perkrovimo metodas.','Duomenų kopijavimo formatas.','CSS animacijos tipas.']},
  {q:'Koks Lietuvoje bendrasis pagalbos telefono numeris?',a:'112.',type:'text',k:['112']},
  {q:'Kas yra 3-2-1 atsarginių kopijų taisyklė?',a:'3 kopijos, 2 skirtingose laikmenose, 1 kitoje vietoje.',type:'choice',o:['3 kopijos, 2 laikmenos, 1 kita vieta.','3 serveriai vienoje laikmenoje.','2 kopijos ir 1 slaptažodis.','1 kopija kas 3 dienas.']}
];

let test = [], attempt = 0;
const $ = (s) => document.querySelector(s);
const shuffle = (arr) => [...arr].sort(() => Math.random() - .5);
const translations = {
  'Kokia kvalifikacija įgyjama baigus šią programą ir kokio LTKS lygio?':'What qualification and LTKS level are gained after completing this programme?',
  'Kokia programos apimtis pirminiame ir tęstiniame mokyme?':'What is the programme volume in initial and continuing education?',
  'Kokie trys privalomieji kvalifikaciją sudarantys moduliai?':'What are the three compulsory modules that make up the qualification?',
  'Ką reiškia „front-end“ programinė įranga?':'What does front-end software mean?',
  'Kaip internetinis puslapis patenka į naršyklę?':'How does a web page get into a browser?',
  'Kas yra HTTP užklausa ir kokie pagrindiniai jos metodai?':'What is an HTTP request and what are its main methods?',
  'Kokie failai dažniausiai sudaro internetinį puslapį?':'Which files usually make up a web page?',
  'Kokia yra pagrindinė HTML dokumento struktūra?':'What is the basic structure of an HTML document?',
  'Kas yra semantinės HTML žymės?':'What are semantic HTML elements?',
  'Kuo skiriasi blokiniai ir eilutiniai (inline) elementai?':'What is the difference between block and inline elements?',
  'Kas yra CSS ir kokiais būdais jį galima prijungti?':'What is CSS and how can it be added to a page?',
  'Kuo skiriasi Flexbox ir Grid?':'What is the difference between Flexbox and Grid?',
  'Kas yra responsyvus dizainas?':'What is responsive design?',
  'Paversk 13 į dvejetainę sistemą.':'Convert 13 to binary.',
  'Paversk dvejetainį 101010 į dešimtainį.':'Convert binary 101010 to decimal.',
  'Paversk 255 į šešioliktainę sistemą.':'Convert 255 to hexadecimal.',
  'Kas yra bitas ir baitas?':'What are a bit and a byte?',
  'Kiek skirtingų reikšmių galima užkoduoti n bitų?':'How many different values can be encoded with n bits?',
  'Kokios pagrindinės Būlio algebros operacijos?':'What are the main Boolean algebra operations?',
  'Kas yra algoritmas?':'What is an algorithm?',
  'Kas būtina kiekvienai rekursinei funkcijai?':'What is required for every recursive function?',
  'Kuo skiriasi stekas ir eilė?':'What is the difference between a stack and a queue?',
  'Kas yra algoritmo sudėtingumas Big O?':'What is algorithmic complexity (Big O)?',
  'Kas yra NodeJS?':'What is NodeJS?',
  'Kas yra NPM?':'What is NPM?',
  'Kokie JavaScript primityvūs duomenų tipai?':'What are the primitive JavaScript data types?',
  'Kuo skiriasi var, let ir const?':'What is the difference between var, let and const?',
  'Kuo skiriasi == ir ===?':'What is the difference between == and ===?',
  'Kas yra uždarinys (closure)?':'What is a closure?',
  'Kas yra XSS?':'What is XSS?',
  'Koks Lietuvoje bendrasis pagalbos telefono numeris?':'What is the general emergency number in Lithuania?',
  'Kas yra 3-2-1 atsarginių kopijų taisyklė?':'What is the 3-2-1 backup rule?'
};
function startTest(){ attempt++; test=shuffle(questions).slice(0,30).map((q,i)=>({...q,id:i, o:q.type==='choice'?shuffle(q.o):undefined})); $('#start-view').classList.add('hidden'); $('#result-view').classList.add('hidden'); $('#quiz-view').classList.remove('hidden'); $('#attempt-label').textContent=`#${attempt}`; renderQuiz(); window.scrollTo({top:0,behavior:'smooth'}); }
function renderQuiz(){ $('#quiz-form').innerHTML=test.map((q,i)=>`<article class="question-card"><div class="question-top"><span class="question-number">${String(i+1).padStart(2,'0')}</span><h3>${q.q}<small class="translation">${translations[q.q]||''}</small></h3></div><p class="question-type">${q.type==='choice'?'Pasirink vieną atsakymą (Choose one)':'Įrašyk savo atsakymą (Write your answer)'}</p>${q.type==='choice'?`<div class="options">${q.o.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${escapeHtml(o)}" /><span>${o}</span></label>`).join('')}</div>`:`<textarea class="answer-input" name="q${i}" placeholder="Tavo atsakymas (Your answer)..."></textarea>`}</article>`).join(''); $('#progress-label').textContent=`${test.length} klausimai (questions)`; $('#progress-bar').style.width='100%'; }
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function finish(){ const answers=test.map((q,i)=>{const el=document.querySelector(`[name="q${i}"]`);return el?.type==='radio'?document.querySelector(`[name="q${i}"]:checked`)?.value||'':el?.value||''}); const results=test.map((q,i)=>{const value=answers[i], good=q.type==='choice'?normalize(value)===normalize(q.a):q.k.every(k=>normalize(value).includes(normalize(k)));return {...q,value,good}}); renderResults(results); }
function renderResults(results){ const score=results.filter(x=>x.good).length; $('#quiz-view').classList.add('hidden'); $('#result-view').classList.remove('hidden'); $('#score-value').textContent=score; $('#result-title').textContent=score>=24?'Puikus rezultatas! (Excellent result!)':score>=18?'Labai gerai! (Very good!)':'Dar šiek tiek praktikos! (A little more practice!)'; $('#result-subtitle').textContent=`Atsakei teisingai į ${score} iš ${results.length} klausimų. (You answered ${score} of ${results.length} questions correctly.)`; $('#review-count').textContent=`${results.filter(x=>!x.good).length} klaidinga (incorrect)`; $('#review-list').innerHTML=results.map((r,i)=>`<article class="review-item ${r.good?'correct':''}"><span class="review-status">${r.good?'TEISINGAI (CORRECT)':'NETEISINGAI (INCORRECT)'}</span><div class="review-question">${i+1}. ${r.q}<small class="translation">${translations[r.q]||''}</small></div><div class="review-answer">Tavo atsakymas (Your answer): <b>${r.value||'Neatsakyta (Not answered)'}</b><br />Teisingas atsakymas (Correct answer): <b>${r.a}</b></div></article>`).join(''); window.scrollTo({top:0,behavior:'smooth'}); }
$('#start-btn').addEventListener('click',startTest); $('#finish-btn').addEventListener('click',finish); $('#restart-btn').addEventListener('click',startTest); $('#new-test-btn').addEventListener('click',startTest);
