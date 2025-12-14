/**
 * Decoration - Visual elements with no collision
 */
export class Decoration {
    constructor(x, y, width, height, decorationType = 'square', color = '#ffffff') {
        this.x = x;
        this.y = y;
        this.width = width || 30;
        this.height = height || 30;
        this.decorationType = decorationType;
        this.color = color;
        
        this.animTime = Math.random() * Math.PI * 2; // Random start phase
        this.rotation = 0;
        this.rotationSpeed = (Math.random() - 0.5) * 2;
    }
    
    /**
     * Update decoration
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        this.rotation += this.rotationSpeed * deltaTime;
    }
    
    /**
     * Render decoration
     */
    render(renderer, screenX, screenY) {
        const ctx = renderer.ctx;
        const cx = screenX + this.width / 2;
        const cy = screenY + this.height / 2;
        
        // Pulsing/floating effect
        const pulse = Math.sin(this.animTime * 2) * 0.1 + 0.9;
        const floatY = Math.sin(this.animTime * 1.5) * 5;
        
        ctx.save();
        ctx.translate(cx, cy + floatY);
        ctx.rotate(this.rotation);
        ctx.scale(pulse, pulse);
        ctx.globalAlpha = 0.6;
        
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        
        switch (this.decorationType) {
            case 'square':
                ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
                break;
            
            case 'circle':
                ctx.beginPath();
                ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
                ctx.fill();
                break;
            
            case 'triangle':
                ctx.beginPath();
                ctx.moveTo(0, -this.height / 2);
                ctx.lineTo(this.width / 2, this.height / 2);
                ctx.lineTo(-this.width / 2, this.height / 2);
                ctx.closePath();
                ctx.fill();
                break;
            
            case 'diamond':
                ctx.beginPath();
                ctx.moveTo(0, -this.height / 2);
                ctx.lineTo(this.width / 2, 0);
                ctx.lineTo(0, this.height / 2);
                ctx.lineTo(-this.width / 2, 0);
                ctx.closePath();
                ctx.fill();
                break;
            
            case 'star':
                this.drawStar(ctx, 0, 0, 5, this.width / 2, this.width / 4);
                break;
            
            case 'ring':
                ctx.beginPath();
                ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
                ctx.stroke();
                break;
            
            case 'cross':
                const thickness = this.width / 4;
                ctx.fillRect(-thickness / 2, -this.height / 2, thickness, this.height);
                ctx.fillRect(-this.width / 2, -thickness / 2, this.width, thickness);
                break;
            
            case 'line':
                ctx.beginPath();
                ctx.moveTo(-this.width / 2, 0);
                ctx.lineTo(this.width / 2, 0);
                ctx.stroke();
                break;
            
            default:
                ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        }
        
        ctx.globalAlpha = 1;
        ctx.restore();
    }
    
    /**
     * Draw a star shape
     */
    drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;
            
            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }
        
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fill();
    }
}
