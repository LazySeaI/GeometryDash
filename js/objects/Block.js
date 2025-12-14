/**
 * Block - Solid platform block
 */
export class Block {
    constructor(x, y, width, height, color = '#1a3a5c') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        
        // Visual properties
        this.borderColor = this.lightenColor(color, 1.3);
        this.shadowColor = this.darkenColor(color, 0.7);
    }
    
    /**
     * Render block
     */
    render(renderer, screenX, screenY) {
        const ctx = renderer.ctx;
        
        // Main block
        ctx.fillStyle = this.color;
        ctx.fillRect(screenX, screenY, this.width, this.height);
        
        // Top highlight
        ctx.fillStyle = this.borderColor;
        ctx.fillRect(screenX, screenY, this.width, 3);
        
        // Left highlight
        ctx.fillRect(screenX, screenY, 3, this.height);
        
        // Bottom shadow
        ctx.fillStyle = this.shadowColor;
        ctx.fillRect(screenX, screenY + this.height - 3, this.width, 3);
        
        // Right shadow
        ctx.fillRect(screenX + this.width - 3, screenY, 3, this.height);
        
        // Grid lines
        ctx.strokeStyle = this.borderColor;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        
        // Horizontal lines
        for (let y = 50; y < this.height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(screenX, screenY + y);
            ctx.lineTo(screenX + this.width, screenY + y);
            ctx.stroke();
        }
        
        // Vertical lines
        for (let x = 50; x < this.width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(screenX + x, screenY);
            ctx.lineTo(screenX + x, screenY + this.height);
            ctx.stroke();
        }
        
        ctx.globalAlpha = 1;
    }
    
    /**
     * Lighten a hex color
     */
    lightenColor(hex, factor) {
        const r = Math.min(255, Math.floor(parseInt(hex.slice(1, 3), 16) * factor));
        const g = Math.min(255, Math.floor(parseInt(hex.slice(3, 5), 16) * factor));
        const b = Math.min(255, Math.floor(parseInt(hex.slice(5, 7), 16) * factor));
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    }
    
    /**
     * Darken a hex color
     */
    darkenColor(hex, factor) {
        const r = Math.floor(parseInt(hex.slice(1, 3), 16) * factor);
        const g = Math.floor(parseInt(hex.slice(3, 5), 16) * factor);
        const b = Math.floor(parseInt(hex.slice(5, 7), 16) * factor);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    }
}
