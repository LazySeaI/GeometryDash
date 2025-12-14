/**
 * Portal - Changes game mode, gravity, or speed
 */
export class Portal {
    constructor(x, y, width, height, portalType) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.portalType = portalType;
        
        this.used = false;
        this.animTime = 0;
        
        // Set colors based on type
        this.setColors();
    }
    
    /**
     * Set portal colors based on type
     */
    setColors() {
        const typeColors = {
            'portal_cube': { primary: '#00ff00', secondary: '#88ff88' },
            'portal_ship': { primary: '#ff00ff', secondary: '#ff88ff' },
            'portal_ball': { primary: '#ff8800', secondary: '#ffcc88' },
            'portal_ufo': { primary: '#ffff00', secondary: '#ffffaa' },
            'portal_wave': { primary: '#00ffff', secondary: '#88ffff' },
            'portal_gravity': { primary: '#0088ff', secondary: '#88ccff' },
            'portal_speed_slow': { primary: '#88ff00', secondary: '#ccff88' },
            'portal_speed_normal': { primary: '#ff8800', secondary: '#ffcc88' },
            'portal_speed_fast': { primary: '#ff4400', secondary: '#ff8844' },
            'portal_speed_vfast': { primary: '#ff0000', secondary: '#ff8888' }
        };
        
        const colors = typeColors[this.portalType] || { primary: '#ffffff', secondary: '#888888' };
        this.primaryColor = colors.primary;
        this.secondaryColor = colors.secondary;
    }
    
    /**
     * Update portal animation
     */
    update(deltaTime) {
        this.animTime += deltaTime;
    }
    
    /**
     * Activate portal
     */
    activate() {
        this.used = true;
        setTimeout(() => this.used = false, 500);
    }
    
    /**
     * Reset portal
     */
    reset() {
        this.used = false;
    }
    
    /**
     * Render portal
     */
    render(renderer, screenX, screenY) {
        const ctx = renderer.ctx;
        const cx = screenX + this.width / 2;
        const cy = screenY + this.height / 2;
        
        // Pulsing effect
        const pulse = Math.sin(this.animTime * 5) * 0.2 + 0.8;
        
        ctx.save();
        
        // Glow
        ctx.shadowColor = this.primaryColor;
        ctx.shadowBlur = 20 * pulse;
        
        // Outer ring
        ctx.strokeStyle = this.primaryColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, this.width / 2 - 4, this.height / 2 - 4, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        // Inner ring
        ctx.shadowBlur = 10;
        ctx.strokeStyle = this.secondaryColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, this.width / 2 - 12, this.height / 2 - 12, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        // Center fill
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 0.3 * pulse;
        ctx.fillStyle = this.primaryColor;
        ctx.beginPath();
        ctx.ellipse(cx, cy, this.width / 2 - 4, this.height / 2 - 4, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Rotating particles
        ctx.globalAlpha = 0.8;
        const particleCount = 6;
        for (let i = 0; i < particleCount; i++) {
            const angle = (i / particleCount) * Math.PI * 2 + this.animTime * 3;
            const px = cx + Math.cos(angle) * (this.width / 2 - 20);
            const py = cy + Math.sin(angle) * (this.height / 2 - 20);
            
            ctx.fillStyle = this.secondaryColor;
            ctx.beginPath();
            ctx.arc(px, py, 4, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.globalAlpha = 1;
        ctx.restore();
        
        // Draw portal type icon
        this.drawIcon(ctx, cx, cy);
    }
    
    /**
     * Draw portal type icon
     */
    drawIcon(ctx, cx, cy) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        let icon = '';
        if (this.portalType.includes('cube')) icon = '■';
        else if (this.portalType.includes('ship')) icon = '▶';
        else if (this.portalType.includes('ball')) icon = '●';
        else if (this.portalType.includes('ufo')) icon = '◎';
        else if (this.portalType.includes('wave')) icon = '◆';
        else if (this.portalType.includes('gravity')) icon = '↕';
        else if (this.portalType.includes('speed')) {
            if (this.portalType.includes('slow')) icon = '>';
            else if (this.portalType.includes('normal')) icon = '>>';
            else if (this.portalType.includes('fast')) icon = '>>>';
            else icon = '>>>>';
        }
        
        ctx.fillText(icon, cx, cy);
    }
}
