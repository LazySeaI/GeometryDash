/**
 * Game Screen - Main gameplay
 */
import { Player } from '../game/Player.js';
import { Level } from '../game/Level.js';
import { Camera } from '../game/Camera.js';
import { getLevelById } from '../data/levels.js';

export class GameScreen {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        this.player = null;
        this.level = null;
        this.camera = null;
        
        this.attempts = 0;
        this.practiceMode = false;
        this.checkpoints = [];
        
        this.deathParticles = [];
        this.deathTime = 0;
        
        this.groundY = 300; // Default ground level
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        const levelId = data.levelId || 'level_1';
        const levelData = getLevelById(levelId);
        
        if (!levelData) {
            console.error('Level not found:', levelId);
            this.screenManager.switchTo('levelSelect');
            return;
        }
        
        // Create level
        this.level = new Level(levelData);
        
        // Create camera
        this.camera = new Camera(this.game.width, this.game.height);
        
        // Create player
        const customization = this.game.storage.getCustomization();
        this.player = new Player(100, this.groundY - 40, customization);
        
        // Reset state
        this.attempts = this.game.storage.getLevelProgress(levelId).attempts || 0;
        this.attempts++;
        this.practiceMode = data.practiceMode || false;
        this.checkpoints = [];
        this.deathParticles = [];
        this.deathTime = 0;
        
        // Update attempts
        this.game.storage.updateLevelProgress(levelId, { addAttempt: true });
        
        // Start music
        this.game.audio.startMusic(this.level.bpm);
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        this.game.audio.stopMusic();
    }
    
    /**
     * Update gameplay
     */
    update(deltaTime) {
        // Handle pause
        if (this.game.input.isKeyJustPressed('Escape')) {
            this.pause();
            return;
        }
        
        // Update death animation
        if (this.player.dead) {
            this.updateDeath(deltaTime);
            return;
        }
        
        // Check level complete
        if (this.level.isComplete(this.player.x)) {
            this.completeLevel();
            return;
        }
        
        // Update player
        this.player.update(deltaTime, this.game.input, this.level);
        
        // Update level objects
        this.level.update(deltaTime);
        
        // Update camera
        this.camera.follow(this.player, this.groundY);
        this.camera.update(deltaTime);
        
        // Handle window resize
        this.camera.resize(this.game.width, this.game.height);
        
        // Practice mode checkpoint
        if (this.practiceMode && this.game.input.isKeyJustPressed('KeyZ')) {
            this.addCheckpoint();
        }
    }
    
    /**
     * Update death animation
     */
    updateDeath(deltaTime) {
        this.deathTime += deltaTime;
        
        // Spawn death particles
        if (this.deathParticles.length === 0) {
            this.spawnDeathParticles();
            this.camera.shake(15);
            this.game.audio.playDeath();
        }
        
        // Update particles
        for (const p of this.deathParticles) {
            p.x += p.vx * deltaTime;
            p.y += p.vy * deltaTime;
            p.vy += 800 * deltaTime; // Gravity
            p.rotation += p.rotSpeed * deltaTime;
            p.life -= deltaTime;
        }
        
        // Auto restart
        const settings = this.game.storage.getSettings();
        if (settings.autoRetry && this.deathTime > 1) {
            this.restart();
        }
        
        // Manual restart
        if (this.game.input.isActionJustPressed()) {
            this.restart();
        }
    }
    
    /**
     * Spawn death particles
     */
    spawnDeathParticles() {
        const colors = [
            this.player.customization.primaryColor,
            this.player.customization.secondaryColor,
            '#ffffff'
        ];
        
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * Math.PI * 2;
            const speed = 200 + Math.random() * 300;
            
            this.deathParticles.push({
                x: this.player.x + this.player.width / 2,
                y: this.player.y + this.player.height / 2,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 200,
                size: 8 + Math.random() * 12,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 10,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1
            });
        }
    }
    
    /**
     * Restart level
     */
    restart() {
        if (this.practiceMode && this.checkpoints.length > 0) {
            // Restore from checkpoint
            const checkpoint = this.checkpoints[this.checkpoints.length - 1];
            this.player.x = checkpoint.x;
            this.player.y = checkpoint.y;
            this.player.velocityY = 0;
            this.player.mode = checkpoint.mode;
            this.player.gravityFlipped = checkpoint.gravityFlipped;
            this.player.speedMultiplier = checkpoint.speedMultiplier;
            this.player.dead = false;
        } else {
            // Full restart
            this.player.reset();
            this.level.reset();
            this.camera.reset();
            this.attempts++;
            this.game.storage.updateLevelProgress(this.level.id, { addAttempt: true });
        }
        
        this.deathParticles = [];
        this.deathTime = 0;
    }
    
    /**
     * Pause game
     */
    pause() {
        this.game.audio.pauseMusic();
        this.screenManager.showOverlay('pause', {
            levelId: this.level.id,
            progress: this.level.getProgress(this.player.x),
            attempts: this.attempts,
            practiceMode: this.practiceMode
        });
    }
    
    /**
     * Resume game
     */
    resume() {
        this.game.audio.resumeMusic(this.level.bpm);
    }
    
    /**
     * Complete level
     */
    completeLevel() {
        this.player.finish();
        this.game.audio.stopMusic();
        this.game.audio.playComplete();
        
        // Save progress
        this.game.storage.updateLevelProgress(this.level.id, {
            percent: 100,
            completed: true
        });
        
        this.screenManager.showOverlay('result', {
            levelId: this.level.id,
            victory: true,
            attempts: this.attempts,
            practiceMode: this.practiceMode
        });
    }
    
    /**
     * Add practice mode checkpoint
     */
    addCheckpoint() {
        this.checkpoints.push({
            x: this.player.x,
            y: this.player.y,
            mode: this.player.mode,
            gravityFlipped: this.player.gravityFlipped,
            speedMultiplier: this.player.speedMultiplier
        });
        this.game.audio.playClick();
    }
    
    /**
     * Render gameplay
     */
    render(renderer) {
        // Render level
        this.level.render(renderer, this.camera);
        
        // Render player
        if (!this.player.dead) {
            const screenPos = this.camera.worldToScreen(this.player.x, this.player.y);
            this.player.render(renderer, screenPos.x, screenPos.y);
        }
        
        // Render death particles
        this.renderDeathParticles(renderer);
        
        // Render checkpoints (practice mode)
        if (this.practiceMode) {
            this.renderCheckpoints(renderer);
        }
        
        // Render HUD
        this.renderHUD(renderer);
    }
    
    /**
     * Render death particles
     */
    renderDeathParticles(renderer) {
        const ctx = renderer.ctx;
        
        for (const p of this.deathParticles) {
            if (p.life <= 0) continue;
            
            const screenPos = this.camera.worldToScreen(p.x, p.y);
            
            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.translate(screenPos.x, screenPos.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        }
    }
    
    /**
     * Render practice mode checkpoints
     */
    renderCheckpoints(renderer) {
        const ctx = renderer.ctx;
        
        for (const cp of this.checkpoints) {
            const screenPos = this.camera.worldToScreen(cp.x, cp.y);
            
            if (screenPos.x < -50 || screenPos.x > this.game.width + 50) continue;
            
            ctx.fillStyle = 'rgba(0, 255, 136, 0.5)';
            ctx.beginPath();
            ctx.arc(screenPos.x + 20, screenPos.y + 20, 15, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = '#00ff88';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }
    
    /**
     * Render HUD
     */
    renderHUD(renderer) {
        const settings = this.game.storage.getSettings();
        const width = this.game.width;
        const progress = this.level.getProgress(this.player.x);
        
        // Progress bar
        if (settings.showProgressBar) {
            const barWidth = width - 100;
            const barHeight = 8;
            const barX = 50;
            const barY = 30;
            
            // Background
            renderer.setAlpha(0.3);
            renderer.drawRoundedRect(barX, barY, barWidth, barHeight, 4, '#000000');
            renderer.resetAlpha();
            
            // Fill
            const fillWidth = barWidth * (progress / 100);
            if (fillWidth > 0) {
                renderer.drawRoundedRect(barX, barY, fillWidth, barHeight, 4, '#00ff88');
            }
            
            // Percentage
            renderer.drawText(`${Math.floor(progress)}%`, width / 2, barY + barHeight + 15, {
                color: '#ffffff',
                font: '16px Arial',
                align: 'center'
            });
        }
        
        // Attempts counter
        if (settings.showAttempts) {
            renderer.drawText(`Attempt ${this.attempts}`, 20, this.game.height - 30, {
                color: 'rgba(255,255,255,0.5)',
                font: '18px Arial'
            });
        }
        
        // Practice mode indicator
        if (this.practiceMode) {
            renderer.drawText('PRACTICE MODE', width - 20, this.game.height - 30, {
                color: '#00ff88',
                font: '18px Arial',
                align: 'right'
            });
            
            renderer.drawText('Press Z to add checkpoint', width - 20, this.game.height - 55, {
                color: 'rgba(0, 255, 136, 0.5)',
                font: '14px Arial',
                align: 'right'
            });
        }
        
        // Death message
        if (this.player.dead) {
            renderer.setAlpha(Math.min(1, this.deathTime * 2));
            renderer.drawText('Press SPACE to retry', width / 2, this.game.height / 2 + 50, {
                color: '#ffffff',
                font: '24px Arial',
                align: 'center',
                shadow: true
            });
            renderer.resetAlpha();
        }
    }
}
