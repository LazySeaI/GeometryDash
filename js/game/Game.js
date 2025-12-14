/**
 * Main Game class - handles game loop and core systems
 */
import { Renderer } from '../utils/Renderer.js';
import { Input } from '../utils/Input.js';
import { Storage } from '../utils/Storage.js';
import { AudioManager } from '../audio/AudioManager.js';
import { ScreenManager } from '../screens/ScreenManager.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.renderer = new Renderer(canvas);
        this.input = new Input();
        this.storage = new Storage();
        this.audio = new AudioManager();
        
        this.screenManager = null;
        
        this.lastTime = 0;
        this.deltaTime = 0;
        this.fps = 0;
        this.fpsCounter = 0;
        this.fpsTime = 0;
        
        this.running = false;
        
        // Apply settings
        this.applySettings();
    }
    
    /**
     * Apply saved settings
     */
    applySettings() {
        const settings = this.storage.getSettings();
        this.audio.setMusicVolume(settings.musicVolume / 100);
        this.audio.setSfxVolume(settings.sfxVolume / 100);
    }
    
    /**
     * Start the game
     */
    start() {
        // Initialize screen manager
        this.screenManager = new ScreenManager(this);
        
        // Start game loop
        this.running = true;
        this.lastTime = performance.now();
        this.gameLoop();
        
        console.log('Geometry Dash started!');
    }
    
    /**
     * Main game loop
     */
    gameLoop() {
        if (!this.running) return;
        
        const currentTime = performance.now();
        this.deltaTime = (currentTime - this.lastTime) / 1000; // Convert to seconds
        this.lastTime = currentTime;
        
        // Cap delta time to prevent large jumps
        if (this.deltaTime > 0.1) {
            this.deltaTime = 0.1;
        }
        
        // Update FPS counter
        this.updateFPS(currentTime);
        
        // Update game
        this.update();
        
        // Render game
        this.render();
        
        // Clear input just-pressed states
        this.input.update();
        
        // Request next frame
        requestAnimationFrame(() => this.gameLoop());
    }
    
    /**
     * Update FPS counter
     */
    updateFPS(currentTime) {
        this.fpsCounter++;
        if (currentTime - this.fpsTime >= 1000) {
            this.fps = this.fpsCounter;
            this.fpsCounter = 0;
            this.fpsTime = currentTime;
        }
    }
    
    /**
     * Update game state
     */
    update() {
        if (this.screenManager) {
            this.screenManager.update(this.deltaTime);
        }
    }
    
    /**
     * Render game
     */
    render() {
        // Clear screen
        this.renderer.clear('#0a0a1a');
        
        // Render current screen
        if (this.screenManager) {
            this.screenManager.render(this.renderer);
        }
        
        // Render FPS if enabled
        if (this.storage.getSettings().showFPS) {
            this.renderer.drawText(`FPS: ${this.fps}`, 10, 10, {
                color: '#00ff00',
                font: '14px monospace'
            });
        }
    }
    
    /**
     * Stop the game
     */
    stop() {
        this.running = false;
        this.audio.stopMusic();
    }
    
    /**
     * Get canvas width
     */
    get width() {
        return this.renderer.width;
    }
    
    /**
     * Get canvas height
     */
    get height() {
        return this.renderer.height;
    }
}
