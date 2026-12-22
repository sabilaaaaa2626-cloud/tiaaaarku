const $ = (selector) => document.querySelector(selector);
const steps = ['mission', 'quickHandsStep', 'quizStep', 'reasonsStep', 'finalStep'];
let activeStep = -1;

$('#year').textContent = new Date().getFullYear();

function showStep(id) {
  document.querySelectorAll('.mission-step').forEach((section) => {
    section.hidden = section.id !== id;
    section.classList.remove('step-enter');
  });
  const target = document.getElementById(id);
  if (!target) return;
  activeStep = steps.indexOf(id);
  target.hidden = false;
  void target.offsetWidth;
  target.classList.add('step-enter');
  setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
}

$('#beginMission').addEventListener('click', () => showStep('mission'));
$('#toQuickHands').addEventListener('click', () => showStep('quickHandsStep'));
$('#toQuiz').addEventListener('click', () => { if (gameComplete) showStep('quizStep'); });
$('#toReasons').addEventListener('click', () => { if (quizComplete) showStep('reasonsStep'); });
$('#toFinal').addEventListener('click', () => showStep('finalStep'));

// QUICK HANDS: catch as many hearts as possible in 15 seconds.
let score = 0;
let timeLeft = 15;
let gameInterval = null;
let gameComplete = false;
let gameRunning = false;
const arena = $('#gameArena');
const scoreEl = $('#score');
const timerEl = $('#timer');
const feedback = $('#gameFeedback');
const startCopy = $('#gameStartCopy');

function spawnHeart() {
  if (!gameRunning) return;
  const heart = document.createElement('button');
  heart.className = 'heart-target';
  heart.type = 'button';
  heart.textContent = '♥';
  heart.setAttribute('aria-label', 'Tangkap hati');
  const maxX = Math.max(0, arena.clientWidth - 58);
  const maxY = Math.max(0, arena.clientHeight - 58);
  heart.style.left = `${Math.random() * maxX}px`;
  heart.style.top = `${Math.random() * maxY}px`;
  heart.addEventListener('click', () => {
    if (!gameRunning) return;
    score++;
    scoreEl.textContent = String(score).padStart(2, '0');
    heart.remove();
    spawnHeart();
  });
  arena.querySelectorAll('.heart-target').forEach((oldHeart) => oldHeart.remove());
  arena.appendChild(heart);
}

function finishGame() {
  gameRunning = false;
  clearInterval(gameInterval);
  arena.querySelectorAll('.heart-target').forEach((heart) => heart.remove());
  gameComplete = true;
  $('#toQuiz').disabled = false;
  $('#gameHint').textContent = 'OBJECTIVE COMPLETE — QUIZ UNLOCKED';
  feedback.textContent = `Misi selesai! Kamu berhasil menangkap ${score} hati. Lumayan juga refleksnya, Tiarku!`;
  startCopy.hidden = false;
  startCopy.innerHTML = '<span class="target-heart">♥</span><p>MISSION COMPLETE</p><p class="micro-label">GOOD JOB, PARTNER.</p>';
}

$('#startGame').addEventListener('click', () => {
  if (gameRunning || gameComplete) return;
  score = 0;
  timeLeft = 15;
  gameRunning = true;
  scoreEl.textContent = '00';
  timerEl.textContent = '15';
  feedback.textContent = 'Tangkap hati sebanyak mungkin!';
  startCopy.hidden = true;
  spawnHeart();
  gameInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = String(timeLeft).padStart(2, '0');
    if (timeLeft <= 0) finishGame();
  }, 1000);
});

// RELATIONSHIP QUIZ
const questions = [
  { question: 'Apa status kamu dalam hidup Salsa?', options: ['Teman satu tongkrongan', 'Partner in crime', 'Atasan sekaligus bos', 'Saingan abadi'], answer: 1, correct: 'Betul! Partner in crime sampai seterusnya. 🖤' },
  { question: 'Kalau Salsa sedang bad mood, apa yang paling tepat dilakukan?', options: ['Ikut bad mood', 'Menghilang tanpa kabar', 'Temani, dengarkan, dan beri perhatian', 'Pura-pura tidak tahu'], answer: 2, correct: 'Nah, begitu dong. Peka sedikit sama pasangan.' },
  { question: 'Apa hadiah terbaik untuk hubungan kita?', options: ['Waktu, perhatian, dan usaha yang tulus', 'Barang paling mahal', 'Menang debat setiap hari', 'Tidak pernah chat'], answer: 0, correct: 'Setuju! Yang penting usaha dan saling hadir.' },
  { question: 'Apa misi kita selanjutnya?', options: ['Terus tumbuh dan saling memilih', 'Berhenti di sini', 'Lomba siapa paling cuek', 'Saling menghilang'], answer: 0, correct: 'Aamiin! Semoga kita terus sama-sama.' }
];
let questionIndex = 0;
let selectedAnswer = null;
let quizComplete = false;
const questionText = $('#questionText');
const optionsBox = $('#quizOptions');
const quizFeedback = $('#quizFeedback');
const nextButton = $('#nextQuestion');

function renderQuestion() {
  const q = questions[questionIndex];
  selectedAnswer = null;
  questionText.textContent = q.question;
  $('#questionCount').textContent = `QUESTION ${String(questionIndex + 1).padStart(2, '0')} / 04`;
  $('#quizProgressText').textContent = `${Math.round((questionIndex / questions.length) * 100)}% COMPLETE`;
  $('#quizProgressBar').style.width = `${(questionIndex / questions.length) * 100}%`;
  optionsBox.innerHTML = '';
  quizFeedback.textContent = 'Pilih jawaban yang paling tepat.';
  nextButton.disabled = true;
  nextButton.innerHTML = 'JAWAB DULU YA <span>→</span>';
  q.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener('click', () => chooseAnswer(index));
    optionsBox.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (selectedAnswer !== null) return;
  selectedAnswer = index;
  const q = questions[questionIndex];
  const choices = [...optionsBox.querySelectorAll('.quiz-option')];
  choices.forEach((button, i) => {
    button.disabled = true;
    if (i === q.answer) button.classList.add('correct');
    else if (i === index) button.classList.add('wrong');
  });
  if (index === q.answer) {
    quizFeedback.textContent = q.correct;
  } else {
    quizFeedback.textContent = `Belum tepat! Jawaban yang benar: ${q.options[q.answer]}. Coba lebih kenali Salsa, ya. 😜`;
  }
  nextButton.disabled = false;
  nextButton.innerHTML = questionIndex === questions.length - 1 ? 'SELESAIKAN QUIZ <span>→</span>' : 'PERTANYAAN BERIKUTNYA <span>→</span>';
}

nextButton.addEventListener('click', () => {
  if (selectedAnswer === null) return;
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    quizComplete = true;
    $('#quizProgressBar').style.width = '100%';
    $('#quizProgressText').textContent = '100% COMPLETE';
    $('#questionCount').textContent = 'MISSION COMPLETE';
    questionText.textContent = 'You know us pretty well!';
    optionsBox.innerHTML = '<p class="quiz-feedback">Terima kasih sudah ikut menjawab. Sertifikat pasangan teladan sedang diproses. (Bercanda, hehe.)</p>';
    quizFeedback.textContent = 'Semua pertanyaan sudah dijawab. Tahap berikutnya terbuka!';
    nextButton.disabled = true;
    nextButton.textContent = 'QUIZ SELESAI ✓';
    $('#toReasons').disabled = false;
    $('#quizHint').textContent = 'OBJECTIVE COMPLETE — REASONS UNLOCKED';
  }
});
renderQuestion();

$('#surpriseBtn').addEventListener('click', () => {
  $('#surpriseMessage').textContent = 'CLAIM APPROVED. Peluknya berlaku sekarang. Jangan banyak alasan! ♥';
  $('#surpriseBtn').textContent = 'HUG CLAIMED ✓';
  $('#surpriseBtn').disabled = true;
});
