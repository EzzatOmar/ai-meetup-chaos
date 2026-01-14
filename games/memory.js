const MemoryGame = (function() {
  const COLORS = ['red', 'blue', 'green', 'yellow'];
  const FLASH_DURATION = 400;
  const PAUSE_BETWEEN = 200;

  let sequence = [];
  let playerIndex = 0;
  let level = 1;
  let isShowingPattern = false;
  let isGameActive = false;

  let panels = {};
  let levelDisplay, messageDisplay, startBtn;

  function generateStep() {
    const randomIndex = Math.floor(Math.random() * 4);
    sequence.push(COLORS[randomIndex]);
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function flashPanel(color) {
    return new Promise(resolve => {
      const panel = panels[color];
      panel.classList.add('active');
      setTimeout(() => {
        panel.classList.remove('active');
        resolve();
      }, FLASH_DURATION);
    });
  }

  async function playSequence() {
    isShowingPattern = true;
    messageDisplay.textContent = 'Watch the pattern...';

    await delay(500);

    for (let i = 0; i < sequence.length; i++) {
      await flashPanel(sequence[i]);
      await delay(PAUSE_BETWEEN);
    }

    isShowingPattern = false;
    messageDisplay.textContent = 'Your turn!';
  }

  function handlePanelClick(color) {
    if (isShowingPattern || !isGameActive) return;

    flashPanel(color);

    if (color === sequence[playerIndex]) {
      playerIndex++;

      if (playerIndex === sequence.length) {
        level++;
        playerIndex = 0;
        levelDisplay.textContent = level;
        messageDisplay.textContent = 'Correct! Next level...';
        generateStep();
        setTimeout(playSequence, 1000);
      }
    } else {
      gameOver();
    }
  }

  function gameOver() {
    isGameActive = false;
    messageDisplay.textContent = `Game Over! You reached level ${level}`;
    startBtn.textContent = 'Play Again';
    startBtn.disabled = false;
  }

  return {
    init: function() {
      panels = {
        red: document.getElementById('panel-red'),
        blue: document.getElementById('panel-blue'),
        green: document.getElementById('panel-green'),
        yellow: document.getElementById('panel-yellow')
      };
      levelDisplay = document.getElementById('memory-level');
      messageDisplay = document.getElementById('memory-message');
      startBtn = document.getElementById('memory-start');

      Object.entries(panels).forEach(([color, panel]) => {
        panel.onclick = () => handlePanelClick(color);
      });

      startBtn.onclick = this.start.bind(this);
    },

    start: function() {
      sequence = [];
      playerIndex = 0;
      level = 1;
      isGameActive = true;
      levelDisplay.textContent = '1';
      startBtn.disabled = true;
      startBtn.textContent = 'Playing...';
      messageDisplay.textContent = '';

      generateStep();
      playSequence();
    },

    reset: function() {
      isGameActive = false;
      isShowingPattern = false;
      sequence = [];
      if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = 'Start Game';
      }
      if (messageDisplay) {
        messageDisplay.textContent = 'Press Start to begin';
      }
      if (levelDisplay) {
        levelDisplay.textContent = '1';
      }
    }
  };
})();
