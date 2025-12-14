/**
 * Level - Handles level loading and object management
 */
import { Block } from '../objects/Block.js';
import { Spike } from '../objects/Spike.js';
import { Portal } from '../objects/Portal.js';
import { Pad } from '../objects/Pad.js';
import { Orb } from '../objects/Orb.js';
import { Decoration } from '../objects/Decoration.js';

export class Level {
    constructor(levelData) {
        this.data = levelData;
        this.objects = [];
        this.decorations = [];
        
        this.id = levelData.id;
        this.name = levelData.name;
        this.difficulty = levelData.difficulty;
        this.stars = levelData.stars;
        this.bpm = levelData.bpm || 128;
        this.backgroundColor = levelData.backgroundColor || '#0a1628';
        this.groundColor = levelData.groundColor || '#1a3a5c';
        this.length = levelData.length || 2000;
        
        // Ground configuration
        this.groundY = 300;
        this.groundHeight = 200;
        
        this.loadObjects();
        this.addContinuousGround();
    }
    
    /**
     * Add continuous ground collision block
     */
    addContinuousGround() {
        // Add a large ground block for collision
        const groundBlock = new Block(
            -100,           // Start before level
            this.groundY,
            this.length + 500,  // Extend past level end
            this.groundHeight,
            this.groundColor
        );
        groundBlock.isGround = true;
        this.objects.unshift(groundBlock); // Add at beginning so it renders first
    }
    
    /**
     * Load level objects from data
     */
    loadObjects() {
        this.objects = [];
        this.decorations = [];
        
        if (!this.data.objects) return;
        
        for (const objData of this.data.objects) {
            const obj = this.createObject(objData);
            if (obj) {
                if (objData.type === 'decoration') {
                    this.decorations.push(obj);
                } else {
                    this.objects.push(obj);
                }
            }
        }
    }
    
    /**
     * Create an object from data
     */
    createObject(data) {
        const { type, x, y, width, height, rotation } = data;
        
        switch (type) {
            case 'block':
                return new Block(x, y, width || 50, height || 50, this.groundColor);
            
            case 'spike':
                return new Spike(x, y, width || 40, height || 40, rotation || 0);
            
            case 'portal_cube':
            case 'portal_ship':
            case 'portal_ball':
            case 'portal_ufo':
            case 'portal_wave':
            case 'portal_gravity':
            case 'portal_speed_slow':
            case 'portal_speed_normal':
            case 'portal_speed_fast':
            case 'portal_speed_vfast':
                return new Portal(x, y, width || 40, height || 100, type);
            
            case 'pad_yellow':
            case 'pad_pink':
            case 'pad_red':
                return new Pad(x, y, width || 50, height || 20, type);
            
            case 'orb_yellow':
            case 'orb_pink':
            case 'orb_red':
            case 'orb_blue':
                return new Orb(x, y, width || 40, height || 40, type);
            
            case 'decoration':
                return new Decoration(x, y, width, height, data.decorationType, data.color);
            
            default:
                console.warn(`Unknown object type: ${type}`);
                return null;
        }
    }
    
    /**
     * Get objects near a position (for collision optimization)
     */
    getObjectsNear(x, range = 500) {
        return this.objects.filter(obj => 
            obj.x + obj.width > x - range && 
            obj.x < x + range
        );
    }
    
    /**
     * Update all objects
     */
    update(deltaTime) {
        for (const obj of this.objects) {
            if (obj.update) {
                obj.update(deltaTime);
            }
        }
    }
    
    /**
     * Render level
     */
    render(renderer, camera) {
        // Draw background
        renderer.drawGradientRect(
            0, 0, 
            renderer.width, renderer.height,
            [this.backgroundColor, this.darkenColor(this.backgroundColor, 0.5)],
            true
        );
        
        // Draw background grid effect
        this.drawBackgroundGrid(renderer, camera);
        
        // Draw continuous ground
        this.renderGround(renderer, camera);
        
        // Draw decorations (behind objects)
        for (const deco of this.decorations) {
            if (camera.isVisible(deco.x, deco.y, deco.width, deco.height)) {
                const screenPos = camera.worldToScreen(deco.x, deco.y);
                deco.render(renderer, screenPos.x, screenPos.y);
            }
        }
        
        // Draw objects (except ground block which is rendered separately)
        for (const obj of this.objects) {
            if (obj.isGround) continue; // Skip ground, already rendered
            if (camera.isVisible(obj.x, obj.y, obj.width, obj.height)) {
                const screenPos = camera.worldToScreen(obj.x, obj.y);
                obj.render(renderer, screenPos.x, screenPos.y);
            }
        }
    }
    
    /**
     * Render continuous ground
     */
    renderGround(renderer, camera) {
        const screenY = this.groundY - camera.y;
        
        // Main ground fill
        renderer.drawRect(0, screenY, renderer.width, this.groundHeight + 100, this.groundColor);
        
        // Ground surface highlight
        const highlightColor = this.lightenColor(this.groundColor, 1.3);
        renderer.drawRect(0, screenY, renderer.width, 4, highlightColor);
        
        // Ground pattern lines
        renderer.setAlpha(0.2);
        const lineSpacing = 50;
        const startX = Math.floor(camera.x / lineSpacing) * lineSpacing;
        for (let x = startX; x < camera.x + camera.width + lineSpacing; x += lineSpacing) {
            const screenX = x - camera.x;
            renderer.drawLine(screenX, screenY, screenX, screenY + this.groundHeight, '#ffffff', 1);
        }
        renderer.resetAlpha();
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
     * Draw background grid effect
     */
    drawBackgroundGrid(renderer, camera) {
        const gridSize = 50;
        const startX = Math.floor(camera.x / gridSize) * gridSize;
        const startY = Math.floor(camera.y / gridSize) * gridSize;
        
        renderer.setAlpha(0.1);
        
        for (let x = startX; x < camera.x + camera.width + gridSize; x += gridSize) {
            const screenX = x - camera.x;
            renderer.drawLine(screenX, 0, screenX, renderer.height, '#ffffff', 1);
        }
        
        for (let y = startY; y < camera.y + camera.height + gridSize; y += gridSize) {
            const screenY = y - camera.y;
            renderer.drawLine(0, screenY, renderer.width, screenY, '#ffffff', 1);
        }
        
        renderer.resetAlpha();
    }
    
    /**
     * Darken a hex color
     */
    darkenColor(hex, factor) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        const newR = Math.floor(r * factor);
        const newG = Math.floor(g * factor);
        const newB = Math.floor(b * factor);
        
        return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    }
    
    /**
     * Calculate progress percentage
     */
    getProgress(playerX) {
        return Math.min(100, Math.max(0, (playerX / this.length) * 100));
    }
    
    /**
     * Check if level is complete
     */
    isComplete(playerX) {
        return playerX >= this.length;
    }
    
    /**
     * Reset level state
     */
    reset() {
        for (const obj of this.objects) {
            if (obj.reset) {
                obj.reset();
            }
        }
    }
}
