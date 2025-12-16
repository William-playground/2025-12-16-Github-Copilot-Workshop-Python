// タイマー設定
const WORK_MINUTES = 25;
let timeLeft = WORK_MINUTES * 60;
let timerInterval = null;
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const progressBar = document.getElementById('progress-bar');
const timerStatus = document.getElementById('timer-status');

const CIRCLE_LENGTH = 2 * Math.PI * 80; // r=80
progressBar.setAttribute('stroke-dasharray', CIRCLE_LENGTH);
progressBar.setAttribute('stroke-dashoffset', 0);

displayTime(timeLeft);

function displayTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  timerDisplay.textContent = `${m}:${s}`;
  // プログレスバー更新
  const percent = 1 - seconds / (WORK_MINUTES * 60);
  progressBar.setAttribute('stroke-dashoffset', percent * CIRCLE_LENGTH);
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timerStatus.textContent = '作業中';
  startBtn.disabled = true;
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      displayTime(timeLeft);
    } else {
      clearInterval(timerInterval);
      isRunning = false;
      timerStatus.textContent = '終了';
      startBtn.disabled = false;
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  timeLeft = WORK_MINUTES * 60;
  displayTime(timeLeft);
  timerStatus.textContent = '作業中';
  startBtn.disabled = false;
}

startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);
