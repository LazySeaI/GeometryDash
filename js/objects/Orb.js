/**
 * Orb - Clickable sphere that activates when player presses action
 */
export class Orb {
    constructor(x, y, width, height, orbType) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.orbType = orbType;
        
        this.used = false;
        this.animTime = 0;
        this.activateTime = 0;
        
        // Set colors based on type
        this.setColors();
    }
    
    /**
     * Set orb colors based on type
     */
    setColors() {
        const typeColors = {
            'orb_yellow': { primary: '#ffff00', secondary: '#ffaa00', ring: '#ffffff' },
            'orb_pink': { primary: '#ff88ff', secondary: '#ff00ff', ring: '#ffffff' },
            'orb_red': { primary: '#ff4444', secondary: '#ff0000', ring: '#ffffff' },
            'orb_blue': { primary: '#4488ff', secondary: '#0044ff', ring: '#88ccff' }
        };
        
        const colors = typeColors[this.orbType] || typeColors['orb_yellow'];
        this.primaryColor = colors.primary;
        this.secondaryColor = colors.secondary;
        this.ringColor = colors.ring;
    }
    
    /**
     * Update orb
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        
        if (this.used) {
            this.activateTime += deltaTime;
            if (this.activateTime > 0.3) {
                this.used = false;
                this.activateTime = 0;
            }
        }
    }
    
    /**
     * Activate orb
     */
    activate() {
        this.used = true;
        this.activateTime = 0;
    }
    
    /**
     * Reset orb
     */
    reset() {
        this.used = false;
        this.activateTime = 0;
    }
    
    /**
     * Render orb
     */
    render(renderer, screenX, screenY) {
        const ctx = renderer.ctx;
        const cx = screenX + this.width / 2;
        const cy = screenY + this.height / 2;
        const radius = this.width / 2;
        
        // Pulsing effect
        const pulse = Math.sin(this.animTime * 6) * 0.15 + 1;
        const activeScale = this.used ? 1.3 - this.activateTime * 1 : 1;
        
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(pulse * activeScale, pulse * activeScale);
        
        // Outer glow
        ctx.shadowColor = this.primaryColor;
        ctx.shadowBlur = 20;
        
        // Outer ring
        ctx.strokeStyle = this.ringColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 2, 0, Math.PI * 2);
        ctx.stroke();
        
        // Inner gradient
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius - 5);
        gradient.addColorStop(0, this.primaryColor);
        gradient.addColorStop(1, this.secondaryColor);
        
        ctx.shadowBlur = 0;
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, radius - 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.arc(-radius / 4, -radius / 4, radius / 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Rotating ring
        ctx.strokeStyle = this.ringColor;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, radius + 5, this.animTime * 2, this.animTime * 2 + Math.PI);
        ctx.stroke();
        ctx.globalAlpha = 1;
        
        ctx.restore();
    }
}
