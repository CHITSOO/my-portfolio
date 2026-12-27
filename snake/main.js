// ===== 설정 =====
const CANVAS_SIZE = 400;
const GRID = 20;                       // 20x20 격자
const CELL = CANVAS_SIZE / GRID;       // 칸 하나 = 20px
const POINTS = 10;
const POINTS_PER_LEVEL = 50;           // 50점마다 레벨업
const SPEEDUP_PER_LEVEL = 10;          // 레벨업마다 10ms 빨라짐
const MIN_TICK_MS = 20;                // 아무리 빨라져도 이 이하로는 내려가지 않음
const HIGH_SCORE_KEY = "snakeHighScore";

// ===== DOM =====
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("high-score");
const levelEl = document.getElementById("level");
const finalScoreEl = document.getElementById("final-score");
const newRecordEl = document.getElementById("new-record");
const startOverlay = document.getElementById("start-overlay");
const pauseOverlay = document.getElementById("pause-overlay");
const gameOverOverlay = document.getElementById("gameover-overlay");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const pauseBtn = document.getElementById("pause-btn");
const difficultySelect = document.getElementById("difficulty");

// ===== 상태 =====
let snake = [];
let direction = { x: 1, y: 0 };
let directionQueue = [];   // 한 틱 안의 빠른 연속 입력을 순서대로 처리
let food = null;
let score = 0;
let level = 1;
let baseTickMs = 150;      // 선택한 난이도의 기본 속도
let highScore = loadHighScore();
let timer = null;
let playing = false;       // 게임이 진행 중인지 (일시정지 포함)
let paused = false;

highScoreEl.textContent = highScore;

// ===== 최고 점수 (localStorage) =====
function loadHighScore() {
  try {
    return parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10) || 0;
  } catch {
    return 0;
  }
}

function saveHighScore(value) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(value));
  } catch {
    // 저장소를 쓸 수 없는 환경이면 무시
  }
}

// ===== 속도 / 타이머 =====
function currentTickMs() {
  return Math.max(MIN_TICK_MS, baseTickMs - (level - 1) * SPEEDUP_PER_LEVEL);
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(tick, currentTickMs());
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

// ===== 게임 흐름 =====
function startGame() {
  const mid = Math.floor(GRID / 2);
  snake = [
    { x: mid, y: mid },
    { x: mid - 1, y: mid },
    { x: mid - 2, y: mid },
  ];
  direction = { x: 1, y: 0 };
  directionQueue = [];
  score = 0;
  level = 1;
  baseTickMs = parseInt(difficultySelect.value, 10);
  scoreEl.textContent = score;
  levelEl.textContent = level;
  placeFood();

  playing = true;
  paused = false;
  startOverlay.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  difficultySelect.disabled = true;   // 게임 중에는 난이도 변경 불가
  pauseBtn.disabled = false;
  pauseBtn.textContent = "일시정지";

  startTimer();
  draw();
}

function togglePause() {
  if (!playing) return;
  paused = !paused;

  if (paused) {
    stopTimer();
    pauseBtn.textContent = "재개";
    pauseOverlay.classList.remove("hidden");
  } else {
    startTimer();
    pauseBtn.textContent = "일시정지";
    pauseOverlay.classList.add("hidden");
  }
  pauseBtn.blur(); // 스페이스 키가 버튼을 다시 누르지 않도록 포커스 해제
}

function gameOver() {
  stopTimer();
  playing = false;
  paused = false;
  difficultySelect.disabled = false;
  pauseBtn.disabled = true;
  pauseBtn.textContent = "일시정지";

  const isNewRecord = score > highScore;
  if (isNewRecord) {
    highScore = score;
    saveHighScore(highScore);
    highScoreEl.textContent = highScore;
  }

  finalScoreEl.textContent = score;
  newRecordEl.classList.toggle("hidden", !isNewRecord);
  gameOverOverlay.classList.remove("hidden");
}

function tick() {
  if (directionQueue.length) {
    direction = directionQueue.shift();
  }

  const head = snake[0];
  const next = { x: head.x + direction.x, y: head.y + direction.y };

  // 벽 충돌
  if (next.x < 0 || next.x >= GRID || next.y < 0 || next.y >= GRID) {
    return gameOver();
  }

  const willEat = next.x === food.x && next.y === food.y;

  // 몸 충돌 (먹지 않는 경우 꼬리는 이번 틱에 빠지므로 제외)
  const body = willEat ? snake : snake.slice(0, -1);
  if (body.some((s) => s.x === next.x && s.y === next.y)) {
    return gameOver();
  }

  snake.unshift(next);

  if (willEat) {
    score += POINTS;
    scoreEl.textContent = score;

    // 레벨업 확인
    const newLevel = Math.floor(score / POINTS_PER_LEVEL) + 1;
    if (newLevel !== level) {
      level = newLevel;
      levelEl.textContent = level;
      startTimer(); // 빨라진 속도로 타이머 재설정
    }

    if (snake.length === GRID * GRID) {
      draw();
      return gameOver(); // 판을 가득 채움
    }
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function placeFood() {
  const free = [];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
    }
  }
  food = free[Math.floor(Math.random() * free.length)];
}

// ===== 그리기 =====
function draw() {
  ctx.fillStyle = "#0f1115";
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // 격자선
  ctx.strokeStyle = "#1b1f27";
  ctx.lineWidth = 1;
  for (let i = 1; i < GRID; i++) {
    ctx.beginPath();
    ctx.moveTo(i * CELL + 0.5, 0);
    ctx.lineTo(i * CELL + 0.5, CANVAS_SIZE);
    ctx.moveTo(0, i * CELL + 0.5);
    ctx.lineTo(CANVAS_SIZE, i * CELL + 0.5);
    ctx.stroke();
  }

  // 먹이
  if (food) {
    ctx.fillStyle = "#ff6b6b";
    ctx.beginPath();
    ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL / 2 - 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // 뱀
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? "#a8f0b6" : "#7bd88f";
    ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
  });
}

// ===== 입력 =====
const KEY_DIRS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

document.addEventListener("keydown", (e) => {
  // 스페이스: 일시정지/재개
  if (e.code === "Space" && playing) {
    e.preventDefault();
    togglePause();
    return;
  }

  const dir = KEY_DIRS[e.key];
  if (!dir) return;
  e.preventDefault(); // 방향키로 페이지가 스크롤되지 않게

  if (!playing || paused) return;

  // 마지막으로 예약된 방향 기준으로 역방향/같은 방향 입력 무시
  const last = directionQueue.length ? directionQueue[directionQueue.length - 1] : direction;
  if (dir.x === -last.x && dir.y === -last.y) return;
  if (dir.x === last.x && dir.y === last.y) return;
  if (directionQueue.length < 3) directionQueue.push(dir);
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", togglePause);

draw();
