// Brain Gym - Main Application

const views = {
  landing: document.getElementById('landing-view'),
  memory: document.getElementById('memory-view'),
  reaction: document.getElementById('reaction-view')
};

let currentGame = null;

function showView(viewName) {
  // Reset current game when leaving
  if (currentGame) {
    currentGame.reset();
    currentGame = null;
  }

  // Hide all views
  Object.values(views).forEach(v => v.classList.add('hidden'));

  // Show requested view
  views[viewName].classList.remove('hidden');

  // Initialize game if navigating to one
  if (viewName === 'memory') {
    MemoryGame.init();
    currentGame = MemoryGame;
  } else if (viewName === 'reaction') {
    ReactionGame.init();
    currentGame = ReactionGame;
  }
}

// Event listeners for game cards
document.querySelectorAll('[data-game]').forEach(card => {
  card.addEventListener('click', (e) => {
    const game = e.currentTarget.dataset.game;
    showView(game);
  });
});

// Event listeners for back buttons
document.querySelectorAll('[data-back]').forEach(btn => {
  btn.addEventListener('click', () => {
    showView('landing');
  });
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  showView('landing');
});
