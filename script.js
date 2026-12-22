// ============================================
// PERSONALISASI: ubah teks dan jawaban di sini
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// Relationship duration, starting from your anniversary date.
const anniversary = new Date(2026, 2, 23); // 23 March 2026 (month is zero-based)
function updateRelationshipDuration() {
  const today = new Date();
  let years = today.getFullYear() - anniversary.getFullYear();
  let months = today.getMonth() - anniversary.getMonth();
  let days = today.getDate() - anniversary.getDate();
  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) { years--; months += 12; }
  const parts = [];
  if (years) parts.push(`${years} tahun`);
  if (months) parts.push(`${months} bulan`);
  if (days || parts.length === 0) parts.push(`${days} hari`);
  const el = document.getElementById('relationshipDuration');
  if (el) el.textContent = `Sudah ${parts.join(', ')} jadi satu tim. And still counting. ♥`;
}
updateRelationshipDuration();


// QUICK HANDS GAME
const arena = document.getElementById('arena');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('startGame');
const resultEl = document.getElementById('gameResult');
let score = 0, timeLeft = 15, gameTimer = null, spawnTimer = null, playing = false;

function spawnTarget() {
  if (!playing) return;
  arena.querySelector('.arena-hint')?.remove();
  arena.querySelector('.target')?.remove();
  const target = document.createElement('button');
  target.className = 'target';
  target.type = 'button';
  target.textContent = ['♥','✦','⚡'][Math.floor(Math.random()*3)];
  target.setAttribute('aria-label','Tangkap target');
  target.style.left = `${Math.random()*82+3}%`;
  target.style.top = `${Math.random()*65+8}%`;
  target.addEventListener('click', () => {
    if (!playing) return;
    score++;
    scoreEl.textContent = String(score).padStart(2,'0');
    spawnTarget();
  });
  arena.appendChild(target);
}
function endGame() {
  playing = false;
  clearInterval(gameTimer); clearInterval(spawnTimer);
  arena.querySelector('.target')?.remove();
  startBtn.disabled = false;
  startBtn.textContent = 'PLAY AGAIN ↗';
  resultEl.textContent = score >= 15 ? `GILA, ${score} POIN! REFLEKS LEVEL PRO.` : `GOOD TRY! ${score} POIN. YANG PENTING USAHA, CAPTAIN.`;
}
startBtn.addEventListener('click', () => {
  if (playing) return;
  score = 0; timeLeft = 15; playing = true;
  scoreEl.textContent = '00'; timeEl.textContent = '15';
  resultEl.textContent = ''; startBtn.disabled = true; startBtn.textContent = 'MISSION ON...';
  spawnTarget();
  gameTimer = setInterval(() => {
    timeLeft--; timeEl.textContent = String(timeLeft).padStart(2,'0');
    if (timeLeft <= 0) endGame();
  }, 1000);
});

// QUIZ: edit pertanyaan, pilihan, dan indeks jawaban benar (mulai dari 0)
const questions = [
  { q: 'Apa status kamu di hidup aku?', a: ['Orang lewat', 'Partner in crime', 'Customer service'], correct: 1, win: 'Benar. Partner satu tim sampai seterusnya. 🖤' },
  { q: 'Kalau aku lagi bad mood, kamu harus...', a: ['Ikut bad mood', 'Menghilang dulu', 'Dengerin dan temani aku'], correct: 2, win: 'Nah, ini baru jawaban yang aman. 😌' },
  { q: 'Apa hadiah terbaik buat hubungan kita?', a: ['Saling percaya', 'Menang debat', 'Siapa yang paling benar'], correct: 0, win: 'Good answer. Trust is the real flex.' },
  { q: 'Misi kita selanjutnya?', a: ['Tetap satu tim', 'Saling cuek', 'Lupa tanggal penting'], correct: 0, win: 'MISSION ACCEPTED. Tetap pilih satu sama lain!' }
];
let qIndex = 0, chosen = false;
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const countEl = document.getElementById('quizCount');
const feedbackEl = document.getElementById('quizFeedback');
const nextBtn = document.getElementById('nextQuestion');

function renderQuestion() {
  const item = questions[qIndex];
  countEl.textContent = `QUESTION ${String(qIndex+1).padStart(2,'0')} / ${String(questions.length).padStart(2,'0')}`;
  questionEl.textContent = item.q;
  answersEl.innerHTML = '';
  feedbackEl.textContent = '';
  nextBtn.disabled = true;
  nextBtn.textContent = qIndex === questions.length-1 ? 'FINISH MISSION ✓' : 'NEXT QUESTION →';
  chosen = false;
  item.a.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.className = 'answer'; btn.type = 'button'; btn.textContent = answer;
    btn.addEventListener('click', () => {
      if (chosen) return;
      chosen = true;
      [...answersEl.children].forEach(b => b.disabled = true);
      btn.classList.add('selected');
      feedbackEl.textContent = index === item.correct ? item.win : 'Hmm, coba pikir lagi... tapi jawaban ini tetap dimaafkan. 😎';
      nextBtn.disabled = false;
    });
    answersEl.appendChild(btn);
  });
}
nextBtn.addEventListener('click', () => {
  if (!chosen) return;
  if (qIndex < questions.length-1) { qIndex++; renderQuestion(); }
  else {
    questionEl.textContent = 'MISSION COMPLETED!';
    answersEl.innerHTML = '<p class="muted">Kamu resmi lulus ujian jadi pasangan. Hadiah bisa ditagih langsung ke pengirim website ini. 🏆</p>';
    countEl.textContent = 'FINAL RESULT';
    feedbackEl.textContent = 'GOOD JOB, CAPTAIN!';
    nextBtn.disabled = true; nextBtn.textContent = 'COMPLETED ✓';
  }
});
renderQuestion();

document.getElementById('surpriseBtn').addEventListener('click', () => {
  document.getElementById('surprise').textContent = 'CLAIM APPROVED. Peluknya berlaku sekarang. Jangan banyak alasan! ♥';
});
