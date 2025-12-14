/**
 * Editor Grid - Grid rendering and snapping
 */
export class EditorGrid {
    constructor(gridSize = 50) {
        this.gridSize = gridSize;
        this.showGrid = true;
        this.showGuides = true;
        this.snapEnabled = true;
        
        this.gridColor = 'rgba(255, 255, 255, 0.1)';
        this.guideColor = 'rgba(0, 255, 136, 0.3)';
        this.groundColor = 'rgba(0, 255, 136, 0.5)';
        
        this.groundY = 300;
    }
    
    /**
     * Snap position to grid
     */
    snap(x, y) {
        if (!this.snapEnabled) {
            return { x, y };
        }
        
        return {
            x: Math.round(x / this.gridSize) * this.gridSize,
            y: Math.round(y / this.gridSize) * this.gridSize
        };
    }
    
    /**
     * Snap single value to grid
     */
    snapValue(value) {
        if (!this.snapEnabled) return value;
        return Math.round(value / this.gridSize) * this.gridSize;
    }
    
    /**
     * Toggle grid visibility
     */
    toggleGrid() {
        this.showGrid = !this.showGrid;
    }
    
    /**
     * Toggle guides visibility
     */
    toggleGuides() {
        this.showGuides = !this.showGuides;
    }
    
    /**
     * Toggle snap
     */
    toggleSnap() {
        this.snapEnabled = !this.snapEnabled;
    }
    
    /**
     * Set grid size
     */
    setGridSize(size) {
        this.gridSize = Math.max(10, Math.min(200, size));
    }
    
    /**
     * Render grid
     */
    render(ctx, cameraX, cameraY, viewWidth, viewHeight) {
        if (!this.showGrid) return;
        
        ctx.strokeStyle = this.gridColor;
        ctx.lineWidth = 1;
        
        // Calculate visible grid area
        const startX = Math.floor(cameraX / this.gridSize) * this.gridSize;
        const startY = Math.floor(cameraY / this.gridSize) * this.gridSize;
        const endX = cameraX + viewWidth + this.gridSize;
        const endY = cameraY + viewHeight + this.gridSize;
        
        // Vertical lines
        for (let x = startX; x <= endX; x += this.gridSize) {
            const screenX = x - cameraX;
            ctx.beginPath();
            ctx.moveTo(screenX, 0);
            ctx.lineTo(screenX, viewHeight);
            ctx.stroke();
        }
        
        // Horizontal lines
        for (let y = startY; y <= endY; y += this.gridSize) {
            const screenY = y - cameraY;
            ctx.beginPath();
            ctx.moveTo(0, screenY);
            ctx.lineTo(viewWidth, screenY);
            ctx.stroke();
        }
        
        // Ground line
        if (this.showGuides) {
            const groundScreenY = this.groundY - cameraY;
            
            if (groundScreenY >= 0 && groundScreenY <= viewHeight) {
                ctx.strokeStyle = this.groundColor;
                ctx.lineWidth = 2;
                ctx.setLineDash([10, 5]);
                ctx.beginPath();
                ctx.moveTo(0, groundScreenY);
                ctx.lineTo(viewWidth, groundScreenY);
                ctx.stroke();
                ctx.setLineDash([]);
                
                // Ground label
                ctx.fillStyle = this.groundColor;
                ctx.font = '12px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('Ground Level', 10, groundScreenY - 5);
            }
            
            // Origin marker
            const originX = -cameraX;
            const originY = -cameraY;
            
            if (originX >= -20 && originX <= viewWidth + 20 &&
                originY >= -20 && originY <= viewHeight + 20) {
                ctx.fillStyle = '#ff8800';
                ctx.beginPath();
                ctx.arc(originX, originY, 8, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = '#ffffff';
                ctx.font = '10px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('0,0', originX, originY - 15);
            }
        }
    }
    
    /**
     * Render cursor preview
     */
    renderCursor(ctx, worldX, worldY, cameraX, cameraY, objectWidth, objectHeight) {
        const snapped = this.snap(worldX, worldY);
        const screenX = snapped.x - cameraX;
        const screenY = snapped.y - cameraY;
        
        // Preview rectangle
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(screenX, screenY, objectWidth, objectHeight);
        ctx.setLineDash([]);
        
        // Coordinates
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(screenX, screenY - 25, 80, 20);
        
        ctx.fillStyle = '#00ff88';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`${snapped.x}, ${snapped.y}`, screenX + 5, screenY - 10);
    }
    
    /**
     * Render selection box
     */
    renderSelectionBox(ctx, startX, startY, endX, endY, cameraX, cameraY) {
        const x = Math.min(startX, endX) - cameraX;
        const y = Math.min(startY, endY) - cameraY;
        const width = Math.abs(endX - startX);
        const height = Math.abs(endY - startY);
        
        // Fill
        ctx.fillStyle = 'rgba(0, 255, 136, 0.1)';
        ctx.fillRect(x, y, width, height);
        
        // Border
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(x, y, width, height);
        ctx.setLineDash([]);
    }
}
