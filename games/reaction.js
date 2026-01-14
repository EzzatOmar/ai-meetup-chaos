const ReactionGame = (function() {
  const MIN_DELAY = 2000;
  const MAX_DELAY = 5000;

  let startTime = null;
  let timeoutId = null;
  let state = 'idle';
  let bestTime = Infinity;
  let lastTime = null;
  let attempts = 0;

  let targetArea, bestDisplay, attemptsDisplay;

  function setState(newState) {
    state = newState;
    updateUI();
  }

  function updateUI() {
    targetArea.className = 'reaction-target ' + state;

    switch (state) {
      case 'idle':
        targetArea.textContent = 'Click to Start';
        break;
      case 'waiting':
        targetArea.textContent = 'Wait for green...';
        break;
      case 'ready':
        targetArea.textContent = 'CLICK NOW!';
        break;
      case 'result':
        targetArea.textContent = lastTime + 'ms';
        break;
      case 'early':
        targetArea.textContent = 'Too early! Click to retry';
        break;
    }
  }

  function startWaiting() {
    setState('waiting');
    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
    timeoutId = setTimeout(() => {
      startTime = Date.now();
      setState('ready');
    }, delay);
  }

  function handleClick() {
    switch (state) {
      case 'idle':
      case 'result':
      case 'early':
        startWaiting();
        break;
      case 'waiting':
        clearTimeout(timeoutId);
        setState('early');
        break;
      case 'ready':
        lastTime = Date.now() - startTime;
        attempts++;
        if (lastTime < bestTime) {
          bestTime = lastTime;
          bestDisplay.textContent = bestTime + 'ms';
        }
        attemptsDisplay.textContent = attempts;
        setState('result');
        break;
    }
  }

  return {
    init: function() {
      targetArea = document.getElementById('reaction-target');
      bestDisplay = document.getElementById('reaction-best');
      attemptsDisplay = document.getElementById('reaction-attempts');

      targetArea.onclick = handleClick;
      setState('idle');
    },

    reset: function() {
      clearTimeout(timeoutId);
      state = 'idle';
      bestTime = Infinity;
      attempts = 0;
      if (bestDisplay) bestDisplay.textContent = '--';
      if (attemptsDisplay) attemptsDisplay.textContent = '0';
      if (targetArea) {
        targetArea.className = 'reaction-target idle';
        targetArea.textContent = 'Click to Start';
      }
    }
  };
})();
