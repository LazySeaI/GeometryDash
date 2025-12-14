/**
 * Main Menu Screen
 */
export class MainMenu {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        // Menu buttons
        this.buttons = [
            { id: 'play', text: 'PLAY', y: 0 },
            { id: 'editor', text: 'EDITOR', y: 0 },
            { id: 'customize', text: 'CUSTOMIZE', y: 0 },
            { id: 'settings', text: 'SETTINGS', y: 0 }
        ];
        
        this.selectedIndex = 0;
        this.animTime = 0;
        
        // Background particles
        this.particles = [];
        this.initParticles();
    }
    
    /**
     * Initialize background particles
     */
    initParticles() {
        this.particles = [];
        for (let i = 0; i < 30; i++) {
            this.particles.push({
                x: Math.random() * 2000,
                y: Math.random() * 1000,
                size: Math.random() * 20 + 10,
                speed: Math.random() * 50 + 20,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 2,
                type: Math.floor(Math.random() * 3)
            });
        }
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.selectedIndex = 0;
        this.animTime = 0;
        
        // Initialize audio if not done
        this.game.audio.init();
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        // Nothing to clean up
    }
    
    /**
     * Update menu
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        
        // Update particles
        this.updateParticles(deltaTime);
        
        // Handle input
        this.handleInput();
    }
    
    /**
     * Update background particles
     */
    updateParticles(deltaTime) {
        for (const p of this.particles) {
            p.x -= p.speed * deltaTime;
            p.rotation += p.rotSpeed * deltaTime;
            
            // Wrap around
            if (p.x < -50) {
                p.x = this.game.width + 50;
                p.y = Math.random() * this.game.height;
            }
        }
    }
    
    /**
     * Handle input
     */
    handleInput() {
        const input = this.game.input;
        
        // Navigate up
        if (input.isKeyJustPressed('ArrowUp') || input.isKeyJustPressed('KeyW')) {
            this.selectedIndex--;
            if (this.selectedIndex < 0) {
                this.selectedIndex = this.buttons.length - 1;
            }
            this.game.audio.playClick();
        }
        
        // Navigate down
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
        
        // Mouse hover and click
        const mousePos = input.updateMousePosition(this.game.canvas);
        this.updateMouseHover(mousePos);
        
        if (input.mouse.justPressed) {
            this.checkButtonClick(mousePos.x, mousePos.y);
        }
    }
    
    /**
     * Update selection based on mouse hover
     */
    updateMouseHover(mousePos) {
        const buttonWidth = 250;
        const buttonHeight = 50;
        const startY = this.game.height / 2 - 30;
        const spacing = 70;
        
        for (let i = 0; i < this.buttons.length; i++) {
            const bx = this.game.width / 2 - buttonWidth / 2;
            const by = startY + i * spacing;
            
            if (mousePos.x >= bx && mousePos.x <= bx + buttonWidth &&
                mousePos.y >= by && mousePos.y <= by + buttonHeight) {
                if (this.selectedIndex !== i) {
                    this.selectedIndex = i;
                    // Don't play sound on hover to avoid spam
                }
                break;
            }
        }
    }
    
    /**
     * Check if a button was clicked
     */
    checkButtonClick(mouseX, mouseY) {
        const buttonWidth = 250;
        const buttonHeight = 50;
        const startY = this.game.height / 2 - 30;
        const spacing = 70;
        
        for (let i = 0; i < this.buttons.length; i++) {
            const bx = this.game.width / 2 - buttonWidth / 2;
            const by = startY + i * spacing;
            
            if (mouseX >= bx && mouseX <= bx + buttonWidth &&
                mouseY >= by && mouseY <= by + buttonHeight) {
                this.selectedIndex = i;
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
            case 'play':
                this.screenManager.switchTo('levelSelect');
                break;
            case 'editor':
                this.screenManager.switchTo('editor');
                break;
            case 'customize':
                this.screenManager.switchTo('customize');
                break;
            case 'settings':
                this.screenManager.switchTo('settings');
                break;
        }
    }
    
    /**
     * Render menu
     */
    render(renderer) {
        const width = this.game.width;
        const height = this.game.height;
        
        // Background gradient
        renderer.drawGradientRect(0, 0, width, height, 
            ['#0a0a2e', '#1a1a4e', '#0a0a2e'], true);
        
        // Background particles
        this.renderParticles(renderer);
        
        // Title
        this.renderTitle(renderer, width, height);
        
        // Buttons
        this.renderButtons(renderer, width, height);
        
        // Footer
        renderer.drawText('Use ↑↓ to navigate, ENTER to select', width / 2, height - 40, {
            color: 'rgba(255,255,255,0.5)',
            font: '16px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render background particles
     */
    renderParticles(renderer) {
        const ctx = renderer.ctx;
        
        for (const p of this.particles) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.globalAlpha = 0.2;
            
            ctx.fillStyle = '#00ff88';
            
            switch (p.type) {
                case 0: // Square
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                    break;
                case 1: // Triangle
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size / 2);
                    ctx.lineTo(p.size / 2, p.size / 2);
                    ctx.lineTo(-p.size / 2, p.size / 2);
                    ctx.closePath();
                    ctx.fill();
                    break;
                case 2: // Circle
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                    break;
            }
            
            ctx.restore();
        }
    }
    
    /**
     * Render title
     */
    renderTitle(renderer, width, height) {
        const bounce = Math.sin(this.animTime * 3) * 10;
        
        // Shadow
        renderer.drawText('GEOMETRY DASH', width / 2 + 4, height / 4 + bounce + 4, {
            color: 'rgba(0,0,0,0.5)',
            font: 'bold 64px Arial',
            align: 'center'
        });
        
        // Main text with gradient effect
        const ctx = renderer.ctx;
        const gradient = ctx.createLinearGradient(width / 2 - 200, 0, width / 2 + 200, 0);
        gradient.addColorStop(0, '#00ff88');
        gradient.addColorStop(0.5, '#00ffff');
        gradient.addColorStop(1, '#00ff88');
        
        ctx.font = 'bold 64px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = gradient;
        ctx.fillText('GEOMETRY DASH', width / 2, height / 4 + bounce);
        
        // Subtitle
        renderer.drawText('Browser Edition', width / 2, height / 4 + 50 + bounce, {
            color: '#888888',
            font: '20px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render menu buttons
     */
    renderButtons(renderer, width, height) {
        const buttonWidth = 250;
        const buttonHeight = 50;
        const startY = height / 2 - 30;
        const spacing = 70;
        
        for (let i = 0; i < this.buttons.length; i++) {
            const button = this.buttons[i];
            const isSelected = i === this.selectedIndex;
            const bx = width / 2 - buttonWidth / 2;
            const by = startY + i * spacing;
            
            // Selection animation
            const pulse = isSelected ? Math.sin(this.animTime * 8) * 5 : 0;
            const scale = isSelected ? 1.05 : 1;
            
            const ctx = renderer.ctx;
            ctx.save();
            ctx.translate(width / 2, by + buttonHeight / 2);
            ctx.scale(scale, scale);
            
            // Button background
            if (isSelected) {
                // Glow
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 20;
                
                ctx.fillStyle = '#00ff88';
                ctx.beginPath();
                ctx.roundRect(-buttonWidth / 2 + pulse, -buttonHeight / 2, 
                             buttonWidth, buttonHeight, 10);
                ctx.fill();
                
                ctx.shadowBlur = 0;
                
                // Text
                ctx.fillStyle = '#000000';
                ctx.font = 'bold 24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(button.text, 0, 0);
            } else {
                // Outline style
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(-buttonWidth / 2, -buttonHeight / 2, 
                             buttonWidth, buttonHeight, 10);
                ctx.stroke();
                
                // Text
                ctx.fillStyle = '#00ff88';
                ctx.font = 'bold 24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(button.text, 0, 0);
            }
            
            ctx.restore();
        }
    }
}
