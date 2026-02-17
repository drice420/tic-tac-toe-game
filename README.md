# Tic-Tac-Toe Game

An interactive, web-based tic-tac-toe game with intelligent AI opponent built using HTML5, JavaScript, and CSS.

## Features

- **Interactive Gameplay**: Click-based interface for easy player moves
- **Intelligent AI Opponent**: Uses minimax algorithm for optimal gameplay
- **Visual Feedback**: Clear status messages and winning cell highlighting
- **Score Tracking**: Keeps track of wins, losses, and draws across multiple games
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Professional UI**: Modern, gradient-based design with smooth animations

## How to Play

1. Open `index.html` in a modern web browser
2. You play as **X** and go first
3. Click on any empty cell to place your mark
4. The AI will automatically make its move as **O**
5. The game ends when either player gets three in a row (horizontally, vertically, or diagonally) or all cells are filled (draw)
6. Click the "Reset Game" button to start a new game

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling and responsive design
- `game.js` - Game logic and AI implementation

## Technical Details

### AI Implementation
The AI opponent uses the **minimax algorithm**, a game theory decision-making algorithm that:
- Evaluates all possible game states
- Assumes both players play optimally
- Chooses moves that maximize the AI's chances of winning while minimizing the player's chances

### Game State Management
- Tracks the 3x3 board state
- Manages turn switching between player and AI
- Detects win conditions across 8 possible winning combinations
- Maintains persistent score across game resets

## Running the Game

### Option 1: Direct File Access
Simply open `index.html` in your web browser by double-clicking the file.

### Option 2: Local Web Server
For the best experience, serve the files using a local web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (with http-server package)
npx http-server -p 8000
```

Then navigate to `http://localhost:8000` in your browser.

## Browser Compatibility

Works on all modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Screenshots

### Initial Game State
Clean interface with empty board ready for play.

### Gameplay
Player and AI taking turns with clear visual feedback.

### Game End
Winning combinations highlighted with score tracking.

### Mobile Responsive
Optimized layout for mobile devices.