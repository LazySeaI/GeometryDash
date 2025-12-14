/**
 * Pause Screen - Overlay during gameplay
 */
export class PauseScreen {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        this.buttons = [
            { id: 'resume', text: 'RESUME' },
            { id: 'practice', text: 'PRACTICE MODE' },
            { id: 'restart', text: 'RESTART' },
            { id: 'exit', text: 'EXIT' }
        ];
        
        this.selectedIndex = 0;
        this.animTime = 0;
        this.data = {};
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.data = data;
        this.selectedIndex = 0;
        this.animTime = 0;
        
        // Update practice mode button text
        if (data.practiceMode) {
            this.buttons[1].text = 'EXIT PRACTICE';
        } else {
            this.buttons[1].text = 'PRACTICE MODE';
        }
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        // Nothing to clean up
    }
    
    /**
     * Update screen
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        this.handleInput();
    }
    
    /**
     * Handle input
     */
    handleInput() {
        const input = this.game.input;
        
        // Navigate
        if (input.isKeyJustPressed('ArrowUp') || input.isKeyJustPressed('KeyW')) {
            this.selectedIndex--;
            if (this.selectedIndex < 0) {
                this.selectedIndex = this.buttons.length - 1;
            }
            this.game.audio.playClick();
        }
        
        if (input.isKeyJustPressed('ArrowDown') || input.isKeyJustPressed('KeyS')) {
            this.selectedIndex++;
            if (this.selectedIndex >= this.buttons.length) {
                this.selectedIndex = 0;
            }
            this.game.audio.playClick();
        }
        
        // Select
        if (input.isKeyJustPressed('Enter') || input.isKeyJustPressed('Space')) {
            this.selectButton(this.buttons[this.selectedIndex].id);
        }
        
        // Resume on Escape
        if (input.isKeyJustPressed('Escape')) {
            this.selectButton('resume');
        }
        
        // Mouse hover and click
        const mousePos = input.updateMousePosition(this.game.canvas);
        this.updateMouseHover(mousePos);
        
        if (input.mouse.justPressed) {
            this.handleMouseClick(mousePos);
        }
    }
    
    /**
     * Update selection based on mouse hover
     */
    updateMouseHover(mousePos) {
        const buttonWidth = 250;
        const buttonHeight = 50;
        const startY = this.game.height / 2 - 50;
        const spacing = 65;
        
        for (let i = 0; i < this.buttons.length; i++) {
            const bx = this.game.width / 2 - buttonWidth / 2;
            const by = startY + i * spacing;
            
            if (mousePos.x >= bx && mousePos.x <= bx + buttonWidth &&
                mousePos.y >= by && mousePos.y <= by + buttonHeight) {
                if (this.selectedIndex !== i) {
                    this.selectedIndex = i;
                }
                break;
            }
        }
    }
    
    /**
     * Handle mouse click
     */
    handleMouseClick(mousePos) {
        const buttonWidth = 250;
        const buttonHeight = 50;
        const startY = this.game.height / 2 - 50;
        const spacing = 65;
        
        for (let i = 0; i < this.buttons.length; i++) {
            const bx = this.game.width / 2 - buttonWidth / 2;
            const by = startY + i * spacing;
            
            if (mousePos.x >= bx && mousePos.x <= bx + buttonWidth &&
                mousePos.y >= by && mousePos.y <= by + buttonHeight) {
                this.selectButton(this.buttons[i].id);
                break;
            }
        }
    }
    
    /**
     * Handle button selection
     */
    selectButton(buttonId) {
        this.game.audio.playClick();
        
        switch (buttonId) {
            case 'resume':
                this.screenManager.hideOverlay();
                // Resume game
                const gameScreen = this.screenManager.screens.game;
                if (gameScreen) {
                    gameScreen.resume();
                }
                break;
            
            case 'practice':
                this.screenManager.hideOverlay();
                // Toggle practice mode
                const game = this.screenManager.screens.game;
                if (game) {
                    game.practiceMode = !game.practiceMode;
                    if (!game.practiceMode) {
                        game.checkpoints = [];
                    }
                    game.resume();
                }
                break;
            
            case 'restart':
                this.screenManager.hideOverlay();
                this.screenManager.switchTo('game', { 
                    levelId: this.data.levelId,
                    practiceMode: this.data.practiceMode 
                });
                break;
            
            case 'exit':
                this.screenManager.hideOverlay();
                this.screenManager.switchTo('levelSelect');
                break;
        }
    }
    
    /**
     * Render screen
     */
    render(renderer) {
        const width = this.game.width;
        const height = this.game.height;
        
        // Dark overlay
        renderer.setAlpha(0.8);
        renderer.drawRect(0, 0, width, height, '#000000');
        renderer.resetAlpha();
        
        // Title
        renderer.drawText('PAUSED', width / 2, height / 4, {
            color: '#ffffff',
            font: 'bold 48px Arial',
            align: 'center',
            shadow: true
        });
        
        // Progress info
        if (this.data.progress !== undefined) {
            renderer.drawText(`Progress: ${Math.floor(this.data.progress)}%`, width / 2, height / 4 + 60, {
                color: '#00ff88',
                font: '24px Arial',
                align: 'center'
            });
        }
        
        // Buttons
        this.renderButtons(renderer, width, height);
        
        // Hint
        renderer.drawText('ESC to resume', width / 2, height - 50, {
            color: 'rgba(255,255,255,0.5)',
            font: '16px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render buttons
     */
    renderButtons(renderer, width, height) {
        const buttonWidth = 250;
        const buttonHeight = 50;
        const startY = height / 2 - 50;
        const spacing = 65;
        
        const ctx = renderer.ctx;
        
        for (let i = 0; i < this.buttons.length; i++) {
            const button = this.buttons[i];
            const isSelected = i === this.selectedIndex;
            const by = startY + i * spacing;
            
            const pulse = isSelected ? Math.sin(this.animTime * 8) * 3 : 0;
            
            ctx.save();
            ctx.translate(width / 2, by + buttonHeight / 2);
            
            if (isSelected) {
                // Selected button
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 15;
                
                ctx.fillStyle = '#00ff88';
                ctx.beginPath();
                ctx.roundRect(-buttonWidth / 2 + pulse, -buttonHeight / 2, buttonWidth, buttonHeight, 8);
                ctx.fill();
                
                ctx.shadowBlur = 0;
                ctx.fillStyle = '#000000';
            } else {
                // Unselected button
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(-buttonWidth / 2, -buttonHeight / 2, buttonWidth, buttonHeight, 8);
                ctx.stroke();
                
                ctx.fillStyle = '#00ff88';
            }
            
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(button.text, 0, 0);
            
            ctx.restore();
        }
    }
}
