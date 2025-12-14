# Geometry Dash - Browser Game

A browser-based clone of Geometry Dash built with vanilla JavaScript and HTML Canvas.

## Features

- **5 Game Modes**: Cube, Ship, Ball, UFO, Wave
- **Level Editor**: Create and share custom levels
- **Character Customization**: Icons, colors, and trails
- **Progress Saving**: Local storage persistence
- **Multiple Levels**: Various difficulty levels

## Controls

| Key | Action |
|-----|--------|
| `Space` / `↑` / `W` / `Click` | Jump / Action |
| `Esc` | Pause |
| `←` `→` | Menu navigation |
| `Enter` | Confirm selection |

## How to Play

1. Open `index.html` in a modern web browser
2. Click "Play" to select a level
3. Navigate obstacles by jumping at the right time
4. Reach the end of the level to win!

## Project Structure

```
GeometryDash/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles
├── js/
│   ├── main.js         # Entry point
│   ├── game/           # Core game logic
│   ├── objects/        # Game objects
│   ├── screens/        # UI screens
│   ├── editor/         # Level editor
│   ├── audio/          # Audio management
│   ├── utils/          # Utilities
│   └── data/           # Game data
└── assets/
    ├── images/         # Sprites
    └── audio/          # Music & SFX
```

## Development

No build tools required! Just open `index.html` in your browser.

For local development with a server (recommended for ES modules):
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then open `http://localhost:8000` in your browser.

## License

MIT License - Feel free to use and modify!
