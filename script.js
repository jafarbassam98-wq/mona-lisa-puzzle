const COLS = 2;
const ROWS = 3;
const TOTAL = COLS * ROWS;

const board = document.getElementById('board');
const movesEl = document.getElementById('moves');
const shuffleBtn = document.getElementById('shuffle');
const winOverlay = document.getElementById('win');
const winMovesEl = document.getElementById('win-moves');
const playAgainBtn = document.getElementById('play-again');

let order = [];      // order[slotIndex] = pieceId
let selected = null;  // slotIndex currently selected
let moves = 0;
let solved = false;

function correctPosition(pieceId) {
  const col = pieceId % COLS;
  const row = Math.floor(pieceId / COLS);
  return `${-col * 100}% ${-row * 100}%`;
}

function render() {
  board.innerHTML = '';
  order.forEach((pieceId, slotIndex) => {
    const el = document.createElement('div');
    el.className = 'piece';
    el.style.backgroundPosition = correctPosition(pieceId);
    el.dataset.slot = slotIndex;
    if (slotIndex === selected) el.classList.add('selected');
    el.addEventListener('click', () => handleClick(slotIndex));
    board.appendChild(el);
  });
}

function handleClick(slotIndex) {
  if (solved) return;

  if (selected === null) {
    selected = slotIndex;
    render();
    return;
  }

  if (selected === slotIndex) {
    selected = null;
    render();
    return;
  }

  [order[selected], order[slotIndex]] = [order[slotIndex], order[selected]];
  selected = null;
  moves++;
  movesEl.textContent = moves;
  render();
  checkWin();
}

function checkWin() {
  const isSolved = order.every((pieceId, i) => pieceId === i);
  if (isSolved) {
    solved = true;
    winMovesEl.textContent = `Solved in ${moves} move${moves === 1 ? '' : 's'}.`;
    winOverlay.classList.remove('hidden');
  }
}

function shuffle() {
  do {
    order = [...Array(TOTAL).keys()];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (order.every((pieceId, i) => pieceId === i));

  selected = null;
  moves = 0;
  solved = false;
  movesEl.textContent = moves;
  winOverlay.classList.add('hidden');
  render();
}

shuffleBtn.addEventListener('click', shuffle);
playAgainBtn.addEventListener('click', shuffle);

shuffle();
