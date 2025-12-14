/**
 * Pad - Jump pad that launches player
 */
export class Pad {
    constructor(x, y, width, height, padType) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.padType = padType;
        
        this.activated = false;
        this.animTime = 0;
        this.activateTime = 0;
        
        // Set colors based on type
        this.setColors();
    }
    
    /**
     * Set pad colors based on type
     */
    setColors() {
        const typeColors = {
            'pad_yellow': { primary: '#ffff00', secondary: '#ffaa00' },
            'pad_pink': { primary: '#ff88ff', secondary: '#ff00ff' },
            'pad_red': { primary: '#ff4444', secondary: '#ff0000' }
        };
        
        const colors = typeColors[this.padType] || typeColors['pad_yellow'];
        this.primaryColor = colors.primary;
        this.secondaryColor = colors.secondary;
    }
    
    /**
     * Update pad
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        
        if (this.activated) {
            this.activateTime += deltaTime;
            if (this.activateTime > 0.3) {
                this.activated = false;
                this.activateTime = 0;
            }
        }
    }
    
    /**
     * Activate pad
     */
    activate() {
        this.activated = true;
        this.activateTime = 0;
    }
    
    /**
     * Reset pad
     */
    reset() {
        this.activated = false;
        this.activateTime = 0;
    }
    
    /**
     * Render pad
     */
    render(renderer, screenX, screenY) {
        const ctx = renderer.ctx;
        
        // Scale when activated
        const scale = this.activated ? 1.2 - this.activateTime * 0.6 : 1;
        const scaleY = this.activated ? 0.8 + this.activateTime * 0.6 : 1;
        
        ctx.save();
        ctx.translate(screenX + this.width / 2, screenY + this.height / 2);
        ctx.scale(scale, scaleY);
        
        // Glow
        ctx.shadowColor = this.primaryColor;
        ctx.shadowBlur = this.activated ? 20 : 10;
        
        // Base
        ctx.fillStyle = this.secondaryColor;
        ctx.beginPath();
        ctx.roundRect(-this.width / 2, -this.height / 2, this.width, this.height, 4);
        ctx.fill();
        
        // Top surface
        ctx.shadowBlur = 0;
        ctx.fillStyle = this.primaryColor;
        ctx.beginPath();
        ctx.roundRect(-this.width / 2 + 4, -this.height / 2 + 2, this.width - 8, this.height / 2, 2);
        ctx.fill();
        
        // Arrow indicator
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2 - 5);
        ctx.lineTo(6, -this.height / 2 + 3);
        ctx.lineTo(-6, -this.height / 2 + 3);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
}
