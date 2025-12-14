/**
 * Result Screen - Victory/defeat overlay
 */
import { LEVELS, getDifficultyColor } from '../data/levels.js';

export class ResultScreen {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        this.buttons = [];
        this.selectedIndex = 0;
        this.animTime = 0;
        this.data = {};
        
        // Celebration particles
        this.particles = [];
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.data = data;
        this.selectedIndex = 0;
        this.animTime = 0;
        
        // Set up buttons based on result
        if (data.victory) {
            this.buttons = [
                { id: 'next', text: 'NEXT LEVEL' },
                { id: 'replay', text: 'PLAY AGAIN' },
                { id: 'exit', text: 'EXIT' }
            ];
            
            // Spawn celebration particles
            this.spawnCelebrationParticles();
        } else {
            this.buttons = [
                { id: 'retry', text: 'RETRY' },
                { id: 'exit', text: 'EXIT' }
            ];
        }
        
        this.particles = [];
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        this.particles = [];
    }
    
    /**
     * Spawn celebration particles
     */
    spawnCelebrationParticles() {
        const colors = ['#00ff88', '#ffff00', '#00ffff', '#ff00ff', '#ff8800'];
        
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.game.width,
                y: -20 - Math.random() * 200,
                vx: (Math.random() - 0.5) * 100,
                vy: Math.random() * 200 + 100,
                size: Math.random() * 10 + 5,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 5,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }
    
    /**
     * Update screen
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        
        // Update particles
        for (const p of this.particles) {
            p.x += p.vx * deltaTime;
            p.y += p.vy * deltaTime;
            p.rotation += p.rotSpeed * deltaTime;
            p.vy += 50 * deltaTime; // Gravity
            
            // Wrap around
            if (p.y > this.game.height + 20) {
                p.y = -20;
                p.x = Math.random() * this.game.width;
                p.vy = Math.random() * 200 + 100;
            }
        }
        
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
        const buttonWidth = 220;
        const buttonHeight = 50;
        const startY = this.game.height / 2 + 60;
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
        const buttonWidth = 220;
        const buttonHeight = 50;
        const startY = this.game.height / 2 + 60;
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
            case 'next':
                // Find next level
                const currentIndex = LEVELS.findIndex(l => l.id === this.data.levelId);
                const nextLevel = LEVELS[currentIndex + 1];
                
                this.screenManager.hideOverlay();
                
                if (nextLevel) {
                    this.screenManager.switchTo('game', { levelId: nextLevel.id });
                } else {
                    // No more levels
                    this.screenManager.switchTo('levelSelect');
                }
                break;
            
            case 'replay':
            case 'retry':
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
        renderer.setAlpha(0.85);
        renderer.drawRect(0, 0, width, height, '#000000');
        renderer.resetAlpha();
        
        // Particles
        this.renderParticles(renderer);
        
        if (this.data.victory) {
            this.renderVictory(renderer, width, height);
        } else {
            this.renderDefeat(renderer, width, height);
        }
        
        // Buttons
        this.renderButtons(renderer, width, height);
    }
    
    /**
     * Render celebration particles
     */
    renderParticles(renderer) {
        const ctx = renderer.ctx;
        
        for (const p of this.particles) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        }
    }
    
    /**
     * Render victory screen
     */
    renderVictory(renderer, width, height) {
        const bounce = Math.sin(this.animTime * 4) * 10;
        
        // Title
        renderer.drawText('LEVEL COMPLETE!', width / 2, height / 4 + bounce, {
            color: '#00ff88',
            font: 'bold 56px Arial',
            align: 'center',
            shadow: true
        });
        
        // Stars
        const level = LEVELS.find(l => l.id === this.data.levelId);
        const stars = level?.stars || 1;
        const starY = height / 4 + 80;
        
        const ctx = renderer.ctx;
        ctx.font = '48px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffff00';
        ctx.shadowColor = '#ffaa00';
        ctx.shadowBlur = 20;
        ctx.fillText('★'.repeat(stars), width / 2, starY);
        ctx.shadowBlur = 0;
        
        // Stats
        const statsY = height / 2 - 20;
        renderer.drawText(`Attempts: ${this.data.attempts || 1}`, width / 2, statsY, {
            color: '#ffffff',
            font: '24px Arial',
            align: 'center'
        });
        
        if (this.data.practiceMode) {
            renderer.drawText('(Practice Mode)', width / 2, statsY + 35, {
                color: '#888888',
                font: '18px Arial',
                align: 'center'
            });
        }
    }
    
    /**
     * Render defeat screen
     */
    renderDefeat(renderer, width, height) {
        // Title
        renderer.drawText('LEVEL FAILED', width / 2, height / 4, {
            color: '#ff4444',
            font: 'bold 48px Arial',
            align: 'center',
            shadow: true
        });
        
        // Progress
        const progress = this.data.progress || 0;
        renderer.drawText(`Progress: ${Math.floor(progress)}%`, width / 2, height / 4 + 60, {
            color: '#ffffff',
            font: '28px Arial',
            align: 'center'
        });
        
        // Attempts
        renderer.drawText(`Attempts: ${this.data.attempts || 1}`, width / 2, height / 2 - 40, {
            color: '#888888',
            font: '20px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render buttons
     */
    renderButtons(renderer, width, height) {
        const buttonWidth = 220;
        const buttonHeight = 50;
        const startY = height / 2 + 60;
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
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 15;
                
                ctx.fillStyle = '#00ff88';
                ctx.beginPath();
                ctx.roundRect(-buttonWidth / 2 + pulse, -buttonHeight / 2, buttonWidth, buttonHeight, 8);
                ctx.fill();
                
                ctx.shadowBlur = 0;
                ctx.fillStyle = '#000000';
            } else {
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
