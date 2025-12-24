// Tic Tac Toe Pro Edition — With Python AI Backend, Theme & AI Assist

const boardEl = document.getElementById('board');
const messageEl = document.getElementById('message');
const modeEl = document.getElementById('mode');
const newGameBtn = document.getElementById('newGame');
const restartBtn = document.getElementById('restart');
const chooseX = document.getElementById('chooseX');
const chooseO = document.getElementById('chooseO');
const scoreYou = document.getElementById('scoreYou');
const scoreAI = document.getElementById('scoreAI');
const scoreDraw = document.getElementById('scoreDraw');
const themeBtn = document.getElementById('theme');
const aiAssistBtn = document.getElementById('aiAssist');

let board = Array(9).fill(null);
let human = 'X', ai = 'O';
let humanTurn = true;
let gameOver = false;
let aiAssist = false;
let themes = ['dark', 'light', 'glass', 'neon'];
let themeIndex = 0;

let scores = { you: 0, ai: 0, draw: 0 };

// Audio
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function beep(freq, duration = 120, type = 'sine') {
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type;
  o.frequency.value = freq;
  o.connect(g);
  g.connect(audioCtx.destination);
  g.gain.setValueAtTime(0.001, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.01);
  o.start();
  setTimeout(() => {
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.02);
    o.stop(audioCtx.currentTime + 0.03);
  }, duration);
}

// Create board
function createBoard() {
  boardEl.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const c = document.createElement('div');
    c.className = 'cell';
    c.dataset.index = i;
    c.addEventListener('click', onCellClick);
    boardEl.appendChild(c);
  }
  updateMessage();
}

// Controls
chooseX.onclick = () => { human = 'X'; ai = 'O'; chooseX.classList.add('active'); chooseO.classList.remove('active'); resetBoard(); };
chooseO.onclick = () => { human = 'O'; ai = 'X'; chooseO.classList.add('active'); chooseX.classList.remove('active'); resetBoard(); };
modeEl.onchange = () => { resetBoard(); updateMessage(); };
newGameBtn.onclick = () => { resetScores(); resetBoard(); };
restartBtn.onclick = () => { resetBoard(); };
themeBtn.onclick = () => toggleTheme();
aiAssistBtn.onclick = () => toggleAssist();

function toggleTheme() {
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.className = themes[themeIndex];
}

function toggleAssist() {
  aiAssist = !aiAssist;
  aiAssistBtn.textContent = `AI Assist: ${aiAssist ? 'ON' : 'OFF'}`;
  if (aiAssist && modeEl.value === 'pve' && humanTurn) highlightSuggestion();
}

// Cell click
function onCellClick(e) {
  if (gameOver) return;
  const i = Number(e.currentTarget.dataset.index);
  if (board[i]) return;

  if (modeEl.value === 'pve') {
    if (!humanTurn) return;
    makeMove(i, human);
    beep(700, 80);
    humanTurn = false;
    if (!gameOver) setTimeout(() => aiMove(), 400);
  } else {
    const turn = getTurnSymbol();
    makeMove(i, turn);
    beep(600, 80);
  }
}

function getTurnSymbol() {
  const filled = board.filter(Boolean).length;
  return filled % 2 === 0 ? 'X' : 'O';
}

function makeMove(i, symbol) {
  if (board[i] || gameOver) return;
  board[i] = symbol;
  render();
  const winner = checkWinner(board);
  if (winner) return handleWin(winner);
  if (isBoardFull(board)) return handleDraw();
}

// AI Move — Using Python backend
async function aiMove() {
  try {
    const bestMove = await getBestMoveFromPython(board, ai, human);
    if (bestMove !== null && bestMove >= 0 && bestMove < 9) {
      makeMove(bestMove, ai);
      beep(520, 100);
    } else {
      console.error("Invalid move received from Python:", bestMove);
    }
  } catch (err) {
    console.error("AI move error:", err);
  }

  humanTurn = true;
  if (aiAssist) highlightSuggestion();
}

// 🔗 Connect to Python server
async function getBestMoveFromPython(board, ai, human) {
  const response = await fetch("http://localhost:5000/ai-move", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ board: board.map(c => c || ""), ai, human })
  });
  const data = await response.json();
  return data.best_move;
}

// AI assist suggestion
async function highlightSuggestion() {
  try {
    const best = await getBestMoveFromPython([...board], ai, human);
    const cell = document.querySelector(`.cell[data-index="${best}"]`);
    if (cell) {
      cell.classList.add('ai-suggestion');
      setTimeout(() => cell.classList.remove('ai-suggestion'), 1000);
    }
  } catch (err) {
    console.error("Suggestion fetch failed:", err);
  }
}

// Rendering
function render() {
  const cells = document.querySelectorAll('.cell');
  cells.forEach(cell => {
    const i = Number(cell.dataset.index);
    cell.textContent = board[i] || '';
    cell.classList.toggle('disabled', !!board[i] || gameOver);
  });
  updateMessage();
  highlightWinningLine();
}

// Win logic
function checkWinner(b) {
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (const w of wins) {
    const [a, b1, c] = w;
    if (b[a] && b[a] === b[b1] && b[a] === b[c]) return { winner: b[a], line: w };
  }
  return null;
}

function isBoardFull(b) { return b.every(Boolean); }

function handleWin(res) {
  gameOver = true;
  const who = res.winner;
  messageEl.textContent = (modeEl.value === 'pve') ? (who === human ? 'You win! 🎉' : 'AI wins!') : `${who} wins!`;
  if (modeEl.value === 'pve') (who === human ? scores.you++ : scores.ai++);
  else (who === 'X' ? scores.you++ : scores.ai++);
  updateScores();
  beep(300, 200, 'square');
  render();
}

function handleDraw() {
  gameOver = true;
  messageEl.textContent = 'Draw — Nobody wins';
  scores.draw++;
  updateScores();
  beep(200, 160, 'triangle');
  render();
}

function highlightWinningLine() {
  document.querySelectorAll('.cell').forEach(c => c.classList.remove('winner'));
  const res = checkWinner(board);
  if (res) res.line.forEach(i => {
    document.querySelector(`.cell[data-index="${i}"]`).classList.add('winner');
  });
}

// Helpers
function updateMessage() {
  if (gameOver) return;
  if (modeEl.value === 'pve')
    messageEl.textContent = humanTurn ? 'Your move' : 'AI thinking...';
  else messageEl.textContent = `Turn: ${getTurnSymbol()}`;
}

function resetBoard() {
  board = Array(9).fill(null);
  gameOver = false;
  humanTurn = (human === 'X');
  render();
  if (modeEl.value === 'pve' && human === 'O') {
    humanTurn = false;
    setTimeout(() => aiMove(), 400);
  }
}

function resetScores() { scores = { you: 0, ai: 0, draw: 0 }; updateScores(); resetBoard(); }
function updateScores() {
  scoreYou.textContent = scores.you;
  scoreAI.textContent = scores.ai;
  scoreDraw.textContent = scores.draw;
}

// Init
createBoard(); resetBoard(); updateScores();
