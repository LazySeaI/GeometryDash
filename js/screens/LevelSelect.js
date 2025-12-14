/**
 * Level Select Screen
 */
import { LEVELS, getDifficultyColor } from '../data/levels.js';

export class LevelSelect {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        this.levels = LEVELS;
        this.selectedIndex = 0;
        this.animTime = 0;
        this.scrollOffset = 0;
        this.targetScrollOffset = 0;
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.selectedIndex = data.selectedIndex || 0;
        this.animTime = 0;
        this.updateScrollTarget();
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
        
        // Smooth scroll
        this.scrollOffset += (this.targetScrollOffset - this.scrollOffset) * 10 * deltaTime;
        
        // Handle input
        this.handleInput();
    }
    
    /**
     * Handle input
     */
    handleInput() {
        const input = this.game.input;
        
        // Navigate left
        if (input.isKeyJustPressed('ArrowLeft') || input.isKeyJustPressed('KeyA')) {
            this.selectedIndex--;
            if (this.selectedIndex < 0) {
                this.selectedIndex = this.levels.length - 1;
            }
            this.updateScrollTarget();
            this.game.audio.playClick();
        }
        
        // Navigate right
        if (input.isKeyJustPressed('ArrowRight') || input.isKeyJustPressed('KeyD')) {
            this.selectedIndex++;
            if (this.selectedIndex >= this.levels.length) {
                this.selectedIndex = 0;
            }
            this.updateScrollTarget();
            this.game.audio.playClick();
        }
        
        // Select level
        if (input.isKeyJustPressed('Enter') || input.isKeyJustPressed('Space')) {
            this.playLevel();
        }
        
        // Back
        if (input.isKeyJustPressed('Escape')) {
            this.game.audio.playClick();
            this.screenManager.switchTo('mainMenu');
        }
        
        // Mouse click on level cards
        if (input.mouse.justPressed) {
            const mousePos = input.updateMousePosition(this.game.canvas);
            this.handleMouseClick(mousePos);
        }
    }
    
    /**
     * Handle mouse click on level cards
     */
    handleMouseClick(mousePos) {
        const cardWidth = 300;
        const cardHeight = 350;
        const spacing = 50;
        const centerY = this.game.height / 2;
        const centerX = this.game.width / 2;
        
        for (let i = 0; i < this.levels.length; i++) {
            const baseX = centerX - cardWidth / 2 + i * (cardWidth + spacing) - this.scrollOffset;
            
            // Check if click is within card bounds
            const scale = i === this.selectedIndex ? 1.1 : 0.9;
            const scaledWidth = cardWidth * scale;
            const scaledHeight = cardHeight * scale;
            
            const cardLeft = baseX + cardWidth / 2 - scaledWidth / 2;
            const cardTop = centerY - scaledHeight / 2;
            
            if (mousePos.x >= cardLeft && mousePos.x <= cardLeft + scaledWidth &&
                mousePos.y >= cardTop && mousePos.y <= cardTop + scaledHeight) {
                
                if (i === this.selectedIndex) {
                    // Double click on selected - play level
                    this.playLevel();
                } else {
                    // Select this level
                    this.selectedIndex = i;
                    this.updateScrollTarget();
                    this.game.audio.playClick();
                }
                break;
            }
        }
    }
    
    /**
     * Update scroll target based on selection
     */
    updateScrollTarget() {
        const cardWidth = 300;
        const spacing = 50;
        const totalWidth = (cardWidth + spacing) * this.levels.length;
        
        this.targetScrollOffset = this.selectedIndex * (cardWidth + spacing);
    }
    
    /**
     * Play selected level
     */
    playLevel() {
        const level = this.levels[this.selectedIndex];
        this.game.audio.playClick();
        this.screenManager.switchTo('game', { levelId: level.id });
    }
    
    /**
     * Render screen
     */
    render(renderer) {
        const width = this.game.width;
        const height = this.game.height;
        
        // Background
        renderer.drawGradientRect(0, 0, width, height,
            ['#0a1628', '#162840', '#0a1628'], true);
        
        // Title
        renderer.drawText('SELECT LEVEL', width / 2, 60, {
            color: '#ffffff',
            font: 'bold 36px Arial',
            align: 'center',
            shadow: true
        });
        
        // Level cards carousel
        this.renderLevelCards(renderer, width, height);
        
        // Navigation hints
        renderer.drawText('← →  Navigate    ENTER  Play    ESC  Back', width / 2, height - 40, {
            color: 'rgba(255,255,255,0.5)',
            font: '16px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render level cards
     */
    renderLevelCards(renderer, width, height) {
        const cardWidth = 300;
        const cardHeight = 350;
        const spacing = 50;
        const centerY = height / 2;
        const centerX = width / 2;
        
        const ctx = renderer.ctx;
        
        for (let i = 0; i < this.levels.length; i++) {
            const level = this.levels[i];
            const isSelected = i === this.selectedIndex;
            
            // Calculate card position
            const baseX = centerX - cardWidth / 2 + i * (cardWidth + spacing) - this.scrollOffset;
            
            // Skip if off screen
            if (baseX < -cardWidth - 100 || baseX > width + 100) continue;
            
            // Selection effects
            const scale = isSelected ? 1.1 : 0.9;
            const alpha = isSelected ? 1 : 0.6;
            const bounce = isSelected ? Math.sin(this.animTime * 4) * 5 : 0;
            
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(baseX + cardWidth / 2, centerY + bounce);
            ctx.scale(scale, scale);
            
            // Card background
            const diffColor = getDifficultyColor(level.difficulty);
            
            if (isSelected) {
                ctx.shadowColor = diffColor;
                ctx.shadowBlur = 30;
            }
            
            // Background
            ctx.fillStyle = '#1a2a3a';
            ctx.beginPath();
            ctx.roundRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 15);
            ctx.fill();
            
            ctx.shadowBlur = 0;
            
            // Border
            ctx.strokeStyle = diffColor;
            ctx.lineWidth = isSelected ? 4 : 2;
            ctx.stroke();
            
            // Level preview area
            ctx.fillStyle = '#0a1520';
            ctx.fillRect(-cardWidth / 2 + 20, -cardHeight / 2 + 20, cardWidth - 40, 120);
            
            // Level number
            ctx.fillStyle = diffColor;
            ctx.font = 'bold 48px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(String(i + 1), 0, -cardHeight / 2 + 90);
            
            // Level name
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 22px Arial';
            ctx.fillText(level.name, 0, -cardHeight / 2 + 170);
            
            // Difficulty
            ctx.fillStyle = diffColor;
            ctx.font = '18px Arial';
            ctx.fillText(level.difficulty.toUpperCase(), 0, -cardHeight / 2 + 200);
            
            // Stars
            const stars = level.stars || 1;
            ctx.fillStyle = '#ffff00';
            ctx.font = '20px Arial';
            ctx.fillText('★'.repeat(stars), 0, -cardHeight / 2 + 230);
            
            // Progress bar
            const progress = this.game.storage.getLevelProgress(level.id);
            const barWidth = cardWidth - 60;
            const barHeight = 20;
            const barY = -cardHeight / 2 + 260;
            
            // Bar background
            ctx.fillStyle = '#0a1520';
            ctx.beginPath();
            ctx.roundRect(-barWidth / 2, barY, barWidth, barHeight, 5);
            ctx.fill();
            
            // Bar fill
            if (progress.percent > 0) {
                ctx.fillStyle = progress.completed ? '#00ff88' : diffColor;
                ctx.beginPath();
                ctx.roundRect(-barWidth / 2, barY, barWidth * (progress.percent / 100), barHeight, 5);
                ctx.fill();
            }
            
            // Percentage text
            ctx.fillStyle = '#ffffff';
            ctx.font = '14px Arial';
            ctx.fillText(`${Math.floor(progress.percent)}%`, 0, barY + 15);
            
            // Attempts
            ctx.fillStyle = '#888888';
            ctx.font = '14px Arial';
            ctx.fillText(`Attempts: ${progress.attempts || 0}`, 0, -cardHeight / 2 + 310);
            
            // Completed badge
            if (progress.completed) {
                ctx.fillStyle = '#00ff88';
                ctx.font = 'bold 14px Arial';
                ctx.fillText('✓ COMPLETED', 0, -cardHeight / 2 + 330);
            }
            
            ctx.restore();
        }
    }
}
