/**
 * Spike - Hazard that kills player on contact
 */
export class Spike {
    constructor(x, y, width, height, rotation = 0) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.rotation = rotation;
        
        // Visual
        this.color = '#000000';
        this.borderColor = '#ffffff';
        this.glowColor = '#ff4444';
    }
    
    /**
     * Render spike
     */
    render(renderer, screenX, screenY) {
        const ctx = renderer.ctx;
        const cx = screenX + this.width / 2;
        const cy = screenY + this.height / 2;
        
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.rotation);
        
        // Glow effect
        ctx.shadowColor = this.glowColor;
        ctx.shadowBlur = 10;
        
        // Draw spike triangle
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(this.width / 2, this.height / 2);
        ctx.lineTo(-this.width / 2, this.height / 2);
        ctx.closePath();
        
        // Fill
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Border
        ctx.shadowBlur = 0;
        ctx.strokeStyle = this.borderColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Inner line detail
        ctx.strokeStyle = this.glowColor;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2 + 8);
        ctx.lineTo(this.width / 2 - 8, this.height / 2 - 4);
        ctx.lineTo(-this.width / 2 + 8, this.height / 2 - 4);
        ctx.closePath();
        ctx.stroke();
        ctx.globalAlpha = 1;
        
        ctx.restore();
    }
}
