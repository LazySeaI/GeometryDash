/**
 * Renderer - Canvas rendering utilities
 */
export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = 0;
        this.height = 0;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    /**
     * Handle canvas resize
     */
    resize() {
        // Set canvas size to window size
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        this.canvas.width = width * dpr;
        this.canvas.height = height * dpr;
        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';
        
        this.ctx.scale(dpr, dpr);
        
        this.width = width;
        this.height = height;
    }
    
    /**
     * Clear the canvas
     */
    clear(color = '#0a0a1a') {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
    
    /**
     * Draw a rectangle
     */
    drawRect(x, y, width, height, color, rotation = 0) {
        this.ctx.save();
        this.ctx.fillStyle = color;
        
        if (rotation !== 0) {
            this.ctx.translate(x + width / 2, y + height / 2);
            this.ctx.rotate(rotation);
            this.ctx.fillRect(-width / 2, -height / 2, width, height);
        } else {
            this.ctx.fillRect(x, y, width, height);
        }
        
        this.ctx.restore();
    }
    
    /**
     * Draw a rectangle with stroke
     */
    drawRectStroke(x, y, width, height, color, lineWidth = 2) {
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        this.ctx.strokeRect(x, y, width, height);
    }
    
    /**
     * Draw a circle
     */
    drawCircle(x, y, radius, color) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = color;
        this.ctx.fill();
    }
    
    /**
     * Draw a triangle (spike)
     */
    drawTriangle(x, y, width, height, color, rotation = 0) {
        this.ctx.save();
        this.ctx.fillStyle = color;
        this.ctx.translate(x + width / 2, y + height / 2);
        this.ctx.rotate(rotation);
        
        this.ctx.beginPath();
        this.ctx.moveTo(0, -height / 2);
        this.ctx.lineTo(width / 2, height / 2);
        this.ctx.lineTo(-width / 2, height / 2);
        this.ctx.closePath();
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    /**
     * Draw text
     */
    drawText(text, x, y, options = {}) {
        const {
            color = '#ffffff',
            font = '24px Arial',
            align = 'left',
            baseline = 'top',
            shadow = false,
            shadowColor = 'rgba(0,0,0,0.5)',
            shadowBlur = 4
        } = options;
        
        this.ctx.font = font;
        this.ctx.textAlign = align;
        this.ctx.textBaseline = baseline;
        
        if (shadow) {
            this.ctx.shadowColor = shadowColor;
            this.ctx.shadowBlur = shadowBlur;
            this.ctx.shadowOffsetX = 2;
            this.ctx.shadowOffsetY = 2;
        }
        
        this.ctx.fillStyle = color;
        this.ctx.fillText(text, x, y);
        
        if (shadow) {
            this.ctx.shadowColor = 'transparent';
            this.ctx.shadowBlur = 0;
            this.ctx.shadowOffsetX = 0;
            this.ctx.shadowOffsetY = 0;
        }
    }
    
    /**
     * Draw a gradient rectangle
     */
    drawGradientRect(x, y, width, height, colors, vertical = true) {
        const gradient = vertical
            ? this.ctx.createLinearGradient(x, y, x, y + height)
            : this.ctx.createLinearGradient(x, y, x + width, y);
        
        colors.forEach((color, i) => {
            gradient.addColorStop(i / (colors.length - 1), color);
        });
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x, y, width, height);
    }
    
    /**
     * Draw a rounded rectangle
     */
    drawRoundedRect(x, y, width, height, radius, color) {
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.roundRect(x, y, width, height, radius);
        this.ctx.fill();
    }
    
    /**
     * Draw a line
     */
    drawLine(x1, y1, x2, y2, color, lineWidth = 2) {
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
    }
    
    /**
     * Set global alpha
     */
    setAlpha(alpha) {
        this.ctx.globalAlpha = alpha;
    }
    
    /**
     * Reset global alpha
     */
    resetAlpha() {
        this.ctx.globalAlpha = 1;
    }
    
    /**
     * Save context state
     */
    save() {
        this.ctx.save();
    }
    
    /**
     * Restore context state
     */
    restore() {
        this.ctx.restore();
    }
    
    /**
     * Translate context
     */
    translate(x, y) {
        this.ctx.translate(x, y);
    }
    
    /**
     * Rotate context
     */
    rotate(angle) {
        this.ctx.rotate(angle);
    }
    
    /**
     * Scale context
     */
    scale(x, y) {
        this.ctx.scale(x, y);
    }
    
    /**
     * Draw an image
     */
    drawImage(img, x, y, width, height) {
        this.ctx.drawImage(img, x, y, width, height);
    }
    
    /**
     * Measure text width
     */
    measureText(text, font = '24px Arial') {
        this.ctx.font = font;
        return this.ctx.measureText(text).width;
    }
}
