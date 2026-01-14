# Brain Gym Implementation Plan

Transform the "Hello Friends" page into a cognitive training app with memory games and reaction tests.

## Architecture

**Single-page app with view switching** - All views in `index.html`, JavaScript controls visibility. No page reloads, simple state management.

## File Structure

```
ai-meetup-chaos/
├── index.html          # Main HTML with all view containers
├── styles.css          # External stylesheet (new)
├── app.js              # View management and navigation
└── games/
    ├── memory.js       # Pattern Memory game module (new)
    └── reaction.js     # Reaction Test game module (new)
```

## Views

1. **Landing Page** - Brain Gym branding, tagline, two game cards
2. **Pattern Memory** - 2x2 colored grid, Simon-says style sequence recall
3. **Reaction Test** - Click when color changes to green, measures response time in ms

## Game Specifications

### Pattern Memory
- 4 colored panels (red, blue, green, yellow) in a 2x2 grid
- Computer shows sequence by flashing panels
- Player repeats sequence by clicking
- Each level adds one step
- Game over on first mistake

### Reaction Test
- Gray target area shows "Wait for green..."
- After random 2-5 second delay, turns green
- Player clicks as fast as possible
- Displays reaction time in milliseconds
- Tracks best time and attempt count
- Penalty for clicking too early (false start)

## Implementation Steps

1. **Create `styles.css`** - CSS custom properties, base styles, game-specific styles
2. **Update `index.html`** - New structure with view containers, game UIs, script tags
3. **Create `games/` directory** with `memory.js` and `reaction.js`
4. **Update `app.js`** - View switching logic, navigation handlers
5. **Implement `memory.js`** - Sequence generation, playback, input validation
6. **Implement `reaction.js`** - State machine (idle/waiting/ready/result/early)

## Files to Modify/Create

| File | Action |
|------|--------|
| `index.html` | Rewrite with view structure |
| `styles.css` | Create new |
| `app.js` | Rewrite with view management |
| `games/memory.js` | Create new |
| `games/reaction.js` | Create new |

## Verification

1. Open `index.html` in browser
2. Verify landing page shows Brain Gym branding and two game cards
3. Click Pattern Memory card - verify game loads, sequence plays, input works
4. Click back, then Reaction Test - verify color changes, timing displays correctly
5. Test early click penalty
6. Verify mobile responsiveness (resize browser)
