/**
 * Player - Main player class with all game modes
 */
import { Physics } from './Physics.js';
import { CUBE_ICONS, SHIP_ICONS, BALL_ICONS, UFO_ICONS, WAVE_ICONS } from '../data/icons.js';

export class Player {
    constructor(x, y, customization) {
        // Position and size
        this.startX = x;
        this.startY = y;
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        
        // Velocity
        this.velocityX = 350; // Horizontal speed (constant movement)
        this.velocityY = 0;
        
        // State
        this.mode = 'cube'; // cube, ship, ball, ufo, wave
        this.grounded = false;
        this.gravityFlipped = false;
        this.dead = false;
        this.finished = false;
        
        // Physics
        this.physics = new Physics();
        this.speedMultiplier = 'normal';
        
        // Visual
        this.rotation = 0;
        this.targetRotation = 0;
        
        // Customization
        this.customization = customization || {
            cubeIcon: 0,
            shipIcon: 0,
            ballIcon: 0,
            ufoIcon: 0,
            waveIcon: 0,
            primaryColor: '#00ff00',
            secondaryColor: '#00ffff',
            trail: 'none'
        };
        
        // Trail particles
        this.trailParticles = [];
        
        // Interaction state
        this.canUseOrb = false;
        this.lastOrbUsed = null;
        
        // Double jump
        this.jumpsRemaining = 2;
        this.maxJumps = 2;
        
        // Animation
        this.animTime = 0;
    }
    
    /**
     * Update player
     */
    update(deltaTime, input, level) {
        if (this.dead || this.finished) return;
        
        this.animTime += deltaTime;
        
        // Get action input state
        const actionPressed = input.isActionPressed();
        const actionJustPressed = input.isActionJustPressed();
        
        // Update based on mode
        this.updateMode(deltaTime, actionPressed, actionJustPressed);
        
        // Apply gravity
        this.physics.applyGravity(this, deltaTime, this.mode, this.gravityFlipped, actionPressed);
        
        // Move player
        this.velocityX = this.physics.getSpeed('portal_speed_' + this.speedMultiplier);
        this.x += this.velocityX * deltaTime;
        this.y += this.velocityY * deltaTime;
        
        // Update rotation
        this.updateRotation(deltaTime);
        
        // Update trail
        this.updateTrail(deltaTime);
        
        // Check collisions with level objects
        if (level) {
            this.handleCollisions(level, actionJustPressed);
        }
        
        // Check bounds
        this.checkBounds();
    }
    
    /**
     * Update based on current mode
     */
    updateMode(deltaTime, actionPressed, actionJustPressed) {
        switch (this.mode) {
            case 'cube':
                // Double jump support - can jump if grounded OR has jumps remaining
                if (actionJustPressed && this.jumpsRemaining > 0) {
                    this.jump();
                    this.jumpsRemaining--;
                }
                break;
            
            case 'ship':
                // Ship is handled by gravity in physics
                break;
            
            case 'ball':
                if (actionJustPressed && this.grounded) {
                    this.flipGravity();
                }
                break;
            
            case 'ufo':
                if (actionJustPressed) {
                    this.ufoJump();
                }
                break;
            
            case 'wave':
                // Wave is handled by gravity in physics
                break;
        }
    }
    
    /**
     * Jump (cube mode)
     */
    jump(force = null) {
        const jumpForce = force || this.physics.getJumpForce(this.mode);
        this.velocityY = this.gravityFlipped ? -jumpForce : jumpForce;
        this.grounded = false;
    }
    
    /**
     * Flip gravity (ball mode)
     */
    flipGravity() {
        this.gravityFlipped = !this.gravityFlipped;
        this.velocityY = this.physics.getJumpForce('ball') * (this.gravityFlipped ? -1 : 1);
        this.grounded = false;
    }
    
    /**
     * UFO jump impulse
     */
    ufoJump() {
        const force = this.physics.getJumpForce('ufo');
        this.velocityY = this.gravityFlipped ? -force : force;
    }
    
    /**
     * Use orb
     */
    useOrb(orb) {
        if (orb === this.lastOrbUsed) return false;
        
        this.lastOrbUsed = orb;
        
        if (orb.orbType === 'orb_blue') {
            this.gravityFlipped = !this.gravityFlipped;
            this.velocityY = 0;
        } else {
            this.velocityY = this.physics.getOrbForce(orb.orbType, this.gravityFlipped);
        }
        
        orb.activate();
        return true;
    }
    
    /**
     * Hit pad
     */
    hitPad(pad) {
        const force = this.physics.getJumpForce(this.mode, pad.padType);
        this.velocityY = this.gravityFlipped ? -force : force;
        this.grounded = false;
        pad.activate();
    }
    
    /**
     * Enter portal
     */
    enterPortal(portal) {
        const type = portal.portalType;
        
        // Mode portals
        if (type === 'portal_cube') this.setMode('cube');
        else if (type === 'portal_ship') this.setMode('ship');
        else if (type === 'portal_ball') this.setMode('ball');
        else if (type === 'portal_ufo') this.setMode('ufo');
        else if (type === 'portal_wave') this.setMode('wave');
        
        // Gravity portal
        else if (type === 'portal_gravity') {
            this.gravityFlipped = !this.gravityFlipped;
        }
        
        // Speed portals
        else if (type.startsWith('portal_speed_')) {
            this.speedMultiplier = type.replace('portal_speed_', '');
        }
        
        portal.activate();
    }
    
    /**
     * Set game mode
     */
    setMode(mode) {
        this.mode = mode;
        
        // Adjust size for different modes
        switch (mode) {
            case 'cube':
            case 'ball':
                this.width = 40;
                this.height = 40;
                break;
            case 'ship':
                this.width = 50;
                this.height = 30;
                break;
            case 'ufo':
                this.width = 45;
                this.height = 35;
                break;
            case 'wave':
                this.width = 35;
                this.height = 35;
                break;
        }
    }
    
    /**
     * Handle collisions with level objects
     */
    handleCollisions(level, actionJustPressed) {
        const nearbyObjects = level.getObjectsNear(this.x);
        
        this.grounded = false;
        this.canUseOrb = false;
        
        for (const obj of nearbyObjects) {
            // Skip if no collision
            if (!this.physics.rectCollision(this, obj)) continue;
            
            // Handle by object type using property detection (more reliable than constructor.name)
            // Block: has color property but no portalType/padType/orbType
            if (obj.color !== undefined && obj.portalType === undefined && obj.padType === undefined && obj.orbType === undefined) {
                const result = this.physics.resolveBlockCollision(this, obj, this.gravityFlipped);
                if (result.collision === 'wall') {
                    this.die();
                    return;
                }
            }
            // Spike: has glowColor property
            else if (obj.glowColor !== undefined) {
                if (this.physics.spikeCollision(this, obj)) {
                    this.die();
                    return;
                }
            }
            // Portal: has portalType property
            else if (obj.portalType !== undefined) {
                if (!obj.used) {
                    this.enterPortal(obj);
                }
            }
            // Pad: has padType property
            else if (obj.padType !== undefined) {
                if (this.isOnPad(obj)) {
                    this.hitPad(obj);
                }
            }
            // Orb: has orbType property
            else if (obj.orbType !== undefined) {
                if (this.physics.orbCollision(this, obj)) {
                    this.canUseOrb = true;
                    if (actionJustPressed && !obj.used) {
                        this.useOrb(obj);
                    }
                }
            }
        }
        
        // Check if standing on ground
        if (!this.grounded) {
            for (const obj of nearbyObjects) {
                // Check for Block (has color, no special type properties)
                if (obj.color !== undefined && obj.portalType === undefined && obj.padType === undefined && obj.orbType === undefined) {
                    if (!this.gravityFlipped && this.physics.isOnTop(this, obj)) {
                        this.grounded = true;
                        break;
                    } else if (this.gravityFlipped && this.physics.isUnder(this, obj)) {
                        this.grounded = true;
                        break;
                    }
                }
            }
        }
        
        // Reset jumps when grounded
        if (this.grounded) {
            this.jumpsRemaining = this.maxJumps;
        }
        
        // Reset orb if not colliding with any
        if (!this.canUseOrb) {
            this.lastOrbUsed = null;
        }
    }
    
    /**
     * Check if player is on a pad
     */
    isOnPad(pad) {
        if (this.gravityFlipped) {
            return this.y <= pad.y + pad.height + 5 &&
                   this.y >= pad.y + pad.height - 5 &&
                   this.x + this.width > pad.x &&
                   this.x < pad.x + pad.width;
        } else {
            return this.y + this.height >= pad.y - 5 &&
                   this.y + this.height <= pad.y + 5 &&
                   this.x + this.width > pad.x &&
                   this.x < pad.x + pad.width;
        }
    }
    
    /**
     * Check bounds (death if out of bounds)
     */
    checkBounds() {
        if (this.y > 600 || this.y < -200) {
            this.die();
        }
    }
    
    /**
     * Update rotation animation
     */
    updateRotation(deltaTime) {
        switch (this.mode) {
            case 'cube':
                if (!this.grounded) {
                    // Rotate while in air
                    const rotDir = this.gravityFlipped ? -1 : 1;
                    this.rotation += rotDir * Math.PI * 2 * deltaTime * 2;
                } else {
                    // Snap to 90-degree increments
                    this.targetRotation = Math.round(this.rotation / (Math.PI / 2)) * (Math.PI / 2);
                    this.rotation += (this.targetRotation - this.rotation) * 10 * deltaTime;
                }
                break;
            
            case 'ship':
                // Tilt based on velocity
                this.rotation = Math.atan2(this.velocityY * 0.3, this.velocityX) * 0.5;
                break;
            
            case 'ball':
                // Continuous rotation
                const ballDir = this.gravityFlipped ? -1 : 1;
                this.rotation += ballDir * Math.PI * 2 * deltaTime * 3;
                break;
            
            case 'ufo':
                // Slight tilt based on velocity
                this.rotation = this.velocityY * 0.0005;
                break;
            
            case 'wave':
                // Angle based on direction
                const waveDir = this.gravityFlipped ? -1 : 1;
                this.rotation = Math.atan2(this.velocityY, this.velocityX);
                break;
        }
    }
    
    /**
     * Update trail particles
     */
    updateTrail(deltaTime) {
        // Add new particle
        if (this.customization.trail !== 'none') {
            this.trailParticles.push({
                x: this.x + this.width / 2,
                y: this.y + this.height / 2,
                life: 1,
                size: this.width * 0.4
            });
        }
        
        // Update particles
        for (let i = this.trailParticles.length - 1; i >= 0; i--) {
            const p = this.trailParticles[i];
            p.life -= deltaTime * 3;
            p.size *= 0.95;
            
            if (p.life <= 0) {
                this.trailParticles.splice(i, 1);
            }
        }
        
        // Limit particles
        while (this.trailParticles.length > 20) {
            this.trailParticles.shift();
        }
    }
    
    /**
     * Die
     */
    die() {
        this.dead = true;
    }
    
    /**
     * Finish level
     */
    finish() {
        this.finished = true;
    }
    
    /**
     * Reset player
     */
    reset() {
        this.x = this.startX;
        this.y = this.startY;
        this.velocityY = 0;
        this.mode = 'cube';
        this.grounded = false;
        this.gravityFlipped = false;
        this.dead = false;
        this.finished = false;
        this.rotation = 0;
        this.targetRotation = 0;
        this.speedMultiplier = 'normal';
        this.trailParticles = [];
        this.lastOrbUsed = null;
        this.jumpsRemaining = this.maxJumps;
        this.width = 40;
        this.height = 40;
    }
    
    /**
     * Render player
     */
    render(renderer, screenX, screenY) {
        // Render trail
        this.renderTrail(renderer, screenX - (this.x - this.trailParticles[0]?.x || 0), screenY);
        
        // Get draw position (center)
        const cx = screenX + this.width / 2;
        const cy = screenY + this.height / 2;
        
        const ctx = renderer.ctx;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.rotation);
        
        // Draw based on mode
        const primary = this.customization.primaryColor;
        const secondary = this.customization.secondaryColor;
        
        switch (this.mode) {
            case 'cube':
                this.renderCube(ctx, primary, secondary);
                break;
            case 'ship':
                this.renderShip(ctx, primary, secondary);
                break;
            case 'ball':
                this.renderBall(ctx, primary, secondary);
                break;
            case 'ufo':
                this.renderUFO(ctx, primary, secondary);
                break;
            case 'wave':
                this.renderWave(ctx, primary, secondary);
                break;
        }
        
        ctx.restore();
    }
    
    /**
     * Render trail
     */
    renderTrail(renderer, baseX, baseY) {
        if (this.customization.trail === 'none') return;
        
        const ctx = renderer.ctx;
        
        for (const p of this.trailParticles) {
            const px = baseX + (p.x - (this.trailParticles[0]?.x || this.x));
            const py = baseY + (p.y - this.y);
            
            ctx.globalAlpha = p.life * 0.5;
            ctx.fillStyle = this.customization.primaryColor;
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.globalAlpha = 1;
    }
    
    /**
     * Render cube
     */
    renderCube(ctx, primary, secondary) {
        const iconIndex = this.customization.cubeIcon;
        const icon = CUBE_ICONS[iconIndex] || CUBE_ICONS[0];
        
        const size = this.width;
        icon(ctx, -size / 2, -size / 2, size, primary, secondary);
        
        // Border
        ctx.strokeStyle = secondary;
        ctx.lineWidth = 2;
        ctx.strokeRect(-size / 2, -size / 2, size, size);
    }
    
    /**
     * Render ship
     */
    renderShip(ctx, primary, secondary) {
        const iconIndex = this.customization.shipIcon;
        const icon = SHIP_ICONS[iconIndex] || SHIP_ICONS[0];
        
        icon(ctx, -this.width / 2, -this.height / 2, this.width, primary, secondary);
    }
    
    /**
     * Render ball
     */
    renderBall(ctx, primary, secondary) {
        const iconIndex = this.customization.ballIcon;
        const icon = BALL_ICONS[iconIndex] || BALL_ICONS[0];
        
        icon(ctx, -this.width / 2, -this.height / 2, this.width, primary, secondary);
    }
    
    /**
     * Render UFO
     */
    renderUFO(ctx, primary, secondary) {
        const iconIndex = this.customization.ufoIcon;
        const icon = UFO_ICONS[iconIndex] || UFO_ICONS[0];
        
        icon(ctx, -this.width / 2, -this.height / 2, this.width, primary, secondary);
    }
    
    /**
     * Render wave
     */
    renderWave(ctx, primary, secondary) {
        const iconIndex = this.customization.waveIcon;
        const icon = WAVE_ICONS[iconIndex] || WAVE_ICONS[0];
        
        icon(ctx, -this.width / 2, -this.height / 2, this.width, primary, secondary);
    }
}
