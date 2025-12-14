/**
 * Screen Manager - Handles screen transitions and management
 */
import { MainMenu } from './MainMenu.js';
import { LevelSelect } from './LevelSelect.js';
import { GameScreen } from './GameScreen.js';
import { PauseScreen } from './PauseScreen.js';
import { ResultScreen } from './ResultScreen.js';
import { EditorScreen } from './EditorScreen.js';
import { CustomizeScreen } from './CustomizeScreen.js';
import { SettingsScreen } from './SettingsScreen.js';

export class ScreenManager {
    constructor(game) {
        this.game = game;
        this.screens = {};
        this.currentScreen = null;
        this.overlayScreen = null; // For pause/result overlays
        
        this.transition = {
            active: false,
            alpha: 0,
            targetScreen: null,
            targetData: null,
            direction: 'out' // 'out' or 'in'
        };
        
        // Register all screens
        this.registerScreens();
        
        // Start with main menu
        this.switchTo('mainMenu');
    }
    
    /**
     * Register all game screens
     */
    registerScreens() {
        this.screens = {
            mainMenu: new MainMenu(this.game, this),
            levelSelect: new LevelSelect(this.game, this),
            game: new GameScreen(this.game, this),
            pause: new PauseScreen(this.game, this),
            result: new ResultScreen(this.game, this),
            editor: new EditorScreen(this.game, this),
            customize: new CustomizeScreen(this.game, this),
            settings: new SettingsScreen(this.game, this)
        };
    }
    
    /**
     * Switch to a screen
     */
    switchTo(screenName, data = {}) {
        if (!this.screens[screenName]) {
            console.error(`Screen not found: ${screenName}`);
            return;
        }
        
        // Start transition
        this.transition.active = true;
        this.transition.targetScreen = screenName;
        this.transition.targetData = data;
        this.transition.direction = 'out';
        this.transition.alpha = 0;
    }
    
    /**
     * Show overlay screen (pause, result)
     */
    showOverlay(screenName, data = {}) {
        if (!this.screens[screenName]) {
            console.error(`Overlay screen not found: ${screenName}`);
            return;
        }
        
        this.overlayScreen = this.screens[screenName];
        this.overlayScreen.enter(data);
    }
    
    /**
     * Hide overlay screen
     */
    hideOverlay() {
        if (this.overlayScreen) {
            this.overlayScreen.exit();
            this.overlayScreen = null;
        }
    }
    
    /**
     * Update current screen
     */
    update(deltaTime) {
        // Handle transition
        if (this.transition.active) {
            this.updateTransition(deltaTime);
            return;
        }
        
        // Update overlay if present
        if (this.overlayScreen) {
            this.overlayScreen.update(deltaTime);
            return;
        }
        
        // Update current screen
        if (this.currentScreen) {
            this.currentScreen.update(deltaTime);
        }
    }
    
    /**
     * Update screen transition
     */
    updateTransition(deltaTime) {
        const speed = 4; // Transition speed
        
        if (this.transition.direction === 'out') {
            this.transition.alpha += deltaTime * speed;
            if (this.transition.alpha >= 1) {
                this.transition.alpha = 1;
                
                // Exit current screen
                if (this.currentScreen) {
                    this.currentScreen.exit();
                }
                
                // Switch to new screen
                this.currentScreen = this.screens[this.transition.targetScreen];
                this.currentScreen.enter(this.transition.targetData);
                
                // Start fade in
                this.transition.direction = 'in';
            }
        } else {
            this.transition.alpha -= deltaTime * speed;
            if (this.transition.alpha <= 0) {
                this.transition.alpha = 0;
                this.transition.active = false;
            }
        }
    }
    
    /**
     * Render current screen
     */
    render(renderer) {
        // Render current screen
        if (this.currentScreen) {
            this.currentScreen.render(renderer);
        }
        
        // Render overlay if present
        if (this.overlayScreen) {
            this.overlayScreen.render(renderer);
        }
        
        // Render transition
        if (this.transition.active && this.transition.alpha > 0) {
            renderer.setAlpha(this.transition.alpha);
            renderer.drawRect(0, 0, renderer.width, renderer.height, '#000000');
            renderer.resetAlpha();
        }
    }
    
    /**
     * Get current screen name
     */
    getCurrentScreenName() {
        for (const [name, screen] of Object.entries(this.screens)) {
            if (screen === this.currentScreen) {
                return name;
            }
        }
        return null;
    }
    
    /**
     * Check if overlay is active
     */
    hasOverlay() {
        return this.overlayScreen !== null;
    }
}
