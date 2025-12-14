/**
 * Physics - Handles collision detection and physics calculations
 */
export class Physics {
    constructor() {
        // Physics constants
        this.gravity = 2800; // Pixels per second squared
        this.jumpForce = -800; // Initial jump velocity
        this.shipGravity = 1500;
        this.shipLift = -2500;
        this.ufoImpulse = -600;
        this.waveSpeed = 400;
        this.ballGravity = 2000;
        
        // Speed multipliers
        this.speeds = {
            slow: 250,
            normal: 350,
            fast: 450,
            vfast: 550
        };
    }
    
    /**
     * Check rectangle collision
     */
    rectCollision(a, b) {
        return a.x < b.x + b.width &&
               a.x + a.width > b.x &&
               a.y < b.y + b.height &&
               a.y + a.height > b.y;
    }
    
    /**
     * Check if player is on top of a block
     */
    isOnTop(player, block) {
        const onTop = player.y + player.height >= block.y - 2 &&
                      player.y + player.height <= block.y + 10 &&
                      player.x + player.width > block.x &&
                      player.x < block.x + block.width;
        return onTop;
    }
    
    /**
     * Check if player is under a block (for inverted gravity)
     */
    isUnder(player, block) {
        const under = player.y <= block.y + block.height + 2 &&
                      player.y >= block.y + block.height - 10 &&
                      player.x + player.width > block.x &&
                      player.x < block.x + block.width;
        return under;
    }
    
    /**
     * Check collision with spike (triangular)
     */
    spikeCollision(player, spike) {
        // Use inner hitbox for spikes (more forgiving)
        const margin = 8;
        const innerSpike = {
            x: spike.x + margin,
            y: spike.y + margin,
            width: spike.width - margin * 2,
            height: spike.height - margin * 2
        };
        
        return this.rectCollision(player, innerSpike);
    }
    
    /**
     * Check collision with orb (circular)
     */
    orbCollision(player, orb) {
        const orbCenterX = orb.x + orb.width / 2;
        const orbCenterY = orb.y + orb.height / 2;
        const orbRadius = orb.width / 2;
        
        // Find closest point on player to orb center
        const closestX = Math.max(player.x, Math.min(orbCenterX, player.x + player.width));
        const closestY = Math.max(player.y, Math.min(orbCenterY, player.y + player.height));
        
        const distX = orbCenterX - closestX;
        const distY = orbCenterY - closestY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        
        return distance < orbRadius;
    }
    
    /**
     * Resolve collision with block (push player out)
     */
    resolveBlockCollision(player, block, gravityFlipped) {
        // Calculate overlap on each axis
        const overlapX = Math.min(
            player.x + player.width - block.x,
            block.x + block.width - player.x
        );
        const overlapY = Math.min(
            player.y + player.height - block.y,
            block.y + block.height - player.y
        );
        
        // Push out on axis with smallest overlap
        if (overlapX < overlapY) {
            // Horizontal collision
            if (player.x < block.x) {
                // Player is to the left - this is a wall, player dies
                return { collision: 'wall', x: block.x - player.width };
            } else {
                player.x = block.x + block.width;
            }
        } else {
            // Vertical collision
            if (!gravityFlipped) {
                if (player.y < block.y) {
                    // Player is above - land on block
                    player.y = block.y - player.height;
                    player.velocityY = 0;
                    player.grounded = true;
                    return { collision: 'top' };
                } else {
                    // Player is below - hit ceiling
                    player.y = block.y + block.height;
                    player.velocityY = 0;
                    return { collision: 'bottom' };
                }
            } else {
                if (player.y > block.y) {
                    // Inverted - land on bottom of block
                    player.y = block.y + block.height;
                    player.velocityY = 0;
                    player.grounded = true;
                    return { collision: 'bottom' };
                } else {
                    // Inverted - hit floor
                    player.y = block.y - player.height;
                    player.velocityY = 0;
                    return { collision: 'top' };
                }
            }
        }
        
        return { collision: 'none' };
    }
    
    /**
     * Apply gravity to player
     */
    applyGravity(player, deltaTime, mode, gravityFlipped, isHoldingAction) {
        const gravityDir = gravityFlipped ? -1 : 1;
        
        switch (mode) {
            case 'cube':
            case 'ball':
                const grav = mode === 'ball' ? this.ballGravity : this.gravity;
                player.velocityY += grav * gravityDir * deltaTime;
                break;
            
            case 'ship':
                if (isHoldingAction) {
                    player.velocityY += this.shipLift * gravityDir * deltaTime;
                } else {
                    player.velocityY += this.shipGravity * gravityDir * deltaTime;
                }
                // Clamp ship velocity
                player.velocityY = Math.max(-600, Math.min(600, player.velocityY));
                break;
            
            case 'ufo':
                player.velocityY += this.gravity * 0.8 * gravityDir * deltaTime;
                break;
            
            case 'wave':
                // Wave moves diagonally
                if (isHoldingAction) {
                    player.velocityY = -this.waveSpeed * gravityDir;
                } else {
                    player.velocityY = this.waveSpeed * gravityDir;
                }
                break;
        }
        
        // Apply terminal velocity
        const maxVelocity = 1000;
        if (!gravityFlipped) {
            player.velocityY = Math.min(player.velocityY, maxVelocity);
        } else {
            player.velocityY = Math.max(player.velocityY, -maxVelocity);
        }
    }
    
    /**
     * Get jump force for mode
     */
    getJumpForce(mode, padType = null) {
        if (padType) {
            switch (padType) {
                case 'pad_yellow': return this.jumpForce * 1.0;
                case 'pad_pink': return this.jumpForce * 1.4;
                case 'pad_red': return this.jumpForce * 1.8;
            }
        }
        
        switch (mode) {
            case 'cube': return this.jumpForce;
            case 'ball': return this.jumpForce * 0.9;
            case 'ufo': return this.ufoImpulse;
            default: return this.jumpForce;
        }
    }
    
    /**
     * Get orb jump force
     */
    getOrbForce(orbType, gravityFlipped) {
        const dir = gravityFlipped ? 1 : -1;
        switch (orbType) {
            case 'orb_yellow': return 700 * dir;
            case 'orb_pink': return 900 * dir;
            case 'orb_red': return 1100 * dir;
            case 'orb_blue': return 0; // Blue orb flips gravity
            default: return 700 * dir;
        }
    }
    
    /**
     * Get speed for speed portal type
     */
    getSpeed(speedType) {
        switch (speedType) {
            case 'portal_speed_slow': return this.speeds.slow;
            case 'portal_speed_normal': return this.speeds.normal;
            case 'portal_speed_fast': return this.speeds.fast;
            case 'portal_speed_vfast': return this.speeds.vfast;
            default: return this.speeds.normal;
        }
    }
}
