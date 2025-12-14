/**
 * Camera - Follows the player and handles view transformation
 */
export class Camera {
    constructor(width, height) {
        this.x = 0;
        this.y = 0;
        this.width = width;
        this.height = height;
        
        this.targetX = 0;
        this.targetY = 0;
        
        // Camera follows player with offset
        this.followOffsetX = 200; // Player is 200px from left edge
        this.followOffsetY = 0;
        
        this.shakeIntensity = 0;
        this.shakeDecay = 5;
    }
    
    /**
     * Update camera to follow a target
     */
    follow(target, groundY) {
        // X follows player directly (auto-scroll style)
        this.targetX = target.x - this.followOffsetX;
        
        // Y centers on ground level, with some following of player
        const centerY = groundY - this.height / 2;
        this.targetY = centerY + (target.y - groundY) * 0.3;
        
        // Smooth camera movement
        this.x = this.targetX;
        this.y = this.targetY;
        
        // Apply screen shake
        if (this.shakeIntensity > 0) {
            this.x += (Math.random() - 0.5) * this.shakeIntensity;
            this.y += (Math.random() - 0.5) * this.shakeIntensity;
        }
    }
    
    /**
     * Update camera
     */
    update(deltaTime) {
        // Decay screen shake
        if (this.shakeIntensity > 0) {
            this.shakeIntensity -= this.shakeDecay * deltaTime;
            if (this.shakeIntensity < 0) {
                this.shakeIntensity = 0;
            }
        }
    }
    
    /**
     * Trigger screen shake
     */
    shake(intensity = 10) {
        this.shakeIntensity = intensity;
    }
    
    /**
     * Convert world coordinates to screen coordinates
     */
    worldToScreen(worldX, worldY) {
        return {
            x: worldX - this.x,
            y: worldY - this.y
        };
    }
    
    /**
     * Convert screen coordinates to world coordinates
     */
    screenToWorld(screenX, screenY) {
        return {
            x: screenX + this.x,
            y: screenY + this.y
        };
    }
    
    /**
     * Check if a rectangle is visible
     */
    isVisible(x, y, width, height) {
        return x + width > this.x && 
               x < this.x + this.width &&
               y + height > this.y && 
               y < this.y + this.height;
    }
    
    /**
     * Reset camera position
     */
    reset() {
        this.x = 0;
        this.y = 0;
        this.targetX = 0;
        this.targetY = 0;
        this.shakeIntensity = 0;
    }
    
    /**
     * Resize camera viewport
     */
    resize(width, height) {
        this.width = width;
        this.height = height;
    }
}
