/**
 * Geometry Dash - Browser Game
 * Main entry point
 */

import { Game } from './game/Game.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Get canvas element
    const canvas = document.getElementById('game-canvas');
    
    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }
    
    // Create and start the game
    const game = new Game(canvas);
    game.start();
});
