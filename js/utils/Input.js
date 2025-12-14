/**
 * Input Manager - Handles keyboard and mouse input
 */
export class Input {
    constructor() {
        this.keys = {};
        this.keysJustPressed = {};
        this.keysJustReleased = {};
        this.mouse = {
            x: 0,
            y: 0,
            isDown: false,
            justPressed: false,
            justReleased: false
        };
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', (e) => this.onKeyDown(e));
        window.addEventListener('keyup', (e) => this.onKeyUp(e));
        
        // Mouse events
        window.addEventListener('mousedown', (e) => this.onMouseDown(e));
        window.addEventListener('mouseup', (e) => this.onMouseUp(e));
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        
        // Prevent context menu on right click
        window.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    
    onKeyDown(e) {
        // Prevent default for game keys
        const gameKeys = ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyS', 'KeyA', 'KeyD', 'Escape', 'Enter'];
        if (gameKeys.includes(e.code)) {
            e.preventDefault();
        }
        
        if (!this.keys[e.code]) {
            this.keysJustPressed[e.code] = true;
        }
        this.keys[e.code] = true;
    }
    
    onKeyUp(e) {
        this.keys[e.code] = false;
        this.keysJustReleased[e.code] = true;
    }
    
    onMouseDown(e) {
        if (e.button === 0) { // Left click
            if (!this.mouse.isDown) {
                this.mouse.justPressed = true;
            }
            this.mouse.isDown = true;
        }
    }
    
    onMouseUp(e) {
        if (e.button === 0) {
            this.mouse.isDown = false;
            this.mouse.justReleased = true;
        }
    }
    
    onMouseMove(e) {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
    }
    
    /**
     * Update mouse position relative to canvas
     */
    updateMousePosition(canvas) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        return {
            x: (this.mouse.x - rect.left) * scaleX,
            y: (this.mouse.y - rect.top) * scaleY
        };
    }
    
    /**
     * Check if a key is currently held down
     */
    isKeyDown(code) {
        return this.keys[code] === true;
    }
    
    /**
     * Check if a key was just pressed this frame
     */
    isKeyJustPressed(code) {
        return this.keysJustPressed[code] === true;
    }
    
    /**
     * Check if a key was just released this frame
     */
    isKeyJustReleased(code) {
        return this.keysJustReleased[code] === true;
    }
    
    /**
     * Check if jump/action key is pressed
     */
    isActionPressed() {
        return this.isKeyDown('Space') || 
               this.isKeyDown('ArrowUp') || 
               this.isKeyDown('KeyW') ||
               this.mouse.isDown;
    }
    
    /**
     * Check if jump/action was just triggered
     */
    isActionJustPressed() {
        return this.isKeyJustPressed('Space') || 
               this.isKeyJustPressed('ArrowUp') || 
               this.isKeyJustPressed('KeyW') ||
               this.mouse.justPressed;
    }
    
    /**
     * Clear just pressed/released states (call at end of frame)
     */
    update() {
        this.keysJustPressed = {};
        this.keysJustReleased = {};
        this.mouse.justPressed = false;
        this.mouse.justReleased = false;
    }
}
