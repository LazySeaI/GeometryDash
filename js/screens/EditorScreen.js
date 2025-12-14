/**
 * Level Editor Screen
 */
import { Block } from '../objects/Block.js';
import { Spike } from '../objects/Spike.js';
import { Portal } from '../objects/Portal.js';
import { Pad } from '../objects/Pad.js';
import { Orb } from '../objects/Orb.js';

export class EditorScreen {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        // Editor state
        this.mode = 'build'; // build, edit, delete
        this.selectedObject = 'block';
        this.objects = [];
        this.gridSize = 50;
        
        // Camera/view
        this.cameraX = 0;
        this.cameraY = 0;
        this.zoom = 1;
        
        // Level settings
        this.levelName = 'My Level';
        this.backgroundColor = '#0a1628';
        this.groundColor = '#1a3a5c';
        
        // UI state
        this.showPalette = true;
        this.paletteCategory = 0;
        this.animTime = 0;
        
        // Object categories
        this.categories = [
            {
                name: 'Blocks',
                objects: [
                    { type: 'block', name: 'Block', color: '#1a3a5c' }
                ]
            },
            {
                name: 'Hazards',
                objects: [
                    { type: 'spike', name: 'Spike' },
                    { type: 'spike_down', name: 'Spike Down' }
                ]
            },
            {
                name: 'Portals',
                objects: [
                    { type: 'portal_cube', name: 'Cube' },
                    { type: 'portal_ship', name: 'Ship' },
                    { type: 'portal_ball', name: 'Ball' },
                    { type: 'portal_ufo', name: 'UFO' },
                    { type: 'portal_wave', name: 'Wave' },
                    { type: 'portal_gravity', name: 'Gravity' },
                    { type: 'portal_speed_slow', name: 'Slow' },
                    { type: 'portal_speed_normal', name: 'Normal' },
                    { type: 'portal_speed_fast', name: 'Fast' },
                    { type: 'portal_speed_vfast', name: 'Very Fast' }
                ]
            },
            {
                name: 'Pads',
                objects: [
                    { type: 'pad_yellow', name: 'Yellow Pad' },
                    { type: 'pad_pink', name: 'Pink Pad' },
                    { type: 'pad_red', name: 'Red Pad' }
                ]
            },
            {
                name: 'Orbs',
                objects: [
                    { type: 'orb_yellow', name: 'Yellow Orb' },
                    { type: 'orb_pink', name: 'Pink Orb' },
                    { type: 'orb_red', name: 'Red Orb' },
                    { type: 'orb_blue', name: 'Blue Orb' }
                ]
            }
        ];
        
        // Mouse state
        this.isDragging = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.animTime = 0;
        this.cameraX = 0;
        this.cameraY = 0;
        
        // Load existing level if provided
        if (data.levelData) {
            this.loadLevel(data.levelData);
        } else {
            // Create new level with ground
            this.objects = [];
            this.createDefaultGround();
        }
    }
    
    /**
     * Create default ground
     */
    createDefaultGround() {
        for (let i = 0; i < 50; i++) {
            this.objects.push({
                type: 'block',
                x: i * 50,
                y: 300,
                width: 50,
                height: 100,
                color: this.groundColor
            });
        }
    }
    
    /**
     * Load level data
     */
    loadLevel(levelData) {
        this.levelName = levelData.name || 'My Level';
        this.backgroundColor = levelData.backgroundColor || '#0a1628';
        this.groundColor = levelData.groundColor || '#1a3a5c';
        this.objects = levelData.objects || [];
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        // Nothing to clean up
    }
    
    /**
     * Update screen
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        this.handleInput(deltaTime);
    }
    
    /**
     * Handle input
     */
    handleInput(deltaTime) {
        const input = this.game.input;
        const mousePos = input.updateMousePosition(this.game.canvas);
        
        // Back to menu
        if (input.isKeyJustPressed('Escape')) {
            this.game.audio.playClick();
            this.screenManager.switchTo('mainMenu');
            return;
        }
        
        // Camera movement with arrow keys
        const camSpeed = 500 * deltaTime;
        if (input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA')) {
            this.cameraX -= camSpeed;
        }
        if (input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD')) {
            this.cameraX += camSpeed;
        }
        if (input.isKeyDown('ArrowUp') || input.isKeyDown('KeyW')) {
            this.cameraY -= camSpeed;
        }
        if (input.isKeyDown('ArrowDown') || input.isKeyDown('KeyS')) {
            this.cameraY += camSpeed;
        }
        
        // Mode switching
        if (input.isKeyJustPressed('Digit1')) {
            this.mode = 'build';
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('Digit2')) {
            this.mode = 'edit';
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('Digit3')) {
            this.mode = 'delete';
            this.game.audio.playClick();
        }
        
        // Toggle palette
        if (input.isKeyJustPressed('Tab')) {
            this.showPalette = !this.showPalette;
        }
        
        // Category switching
        if (input.isKeyJustPressed('KeyQ')) {
            this.paletteCategory--;
            if (this.paletteCategory < 0) {
                this.paletteCategory = this.categories.length - 1;
            }
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('KeyE')) {
            this.paletteCategory++;
            if (this.paletteCategory >= this.categories.length) {
                this.paletteCategory = 0;
            }
            this.game.audio.playClick();
        }
        
        // Test level
        if (input.isKeyJustPressed('Space')) {
            this.testLevel();
        }
        
        // Save level
        if (input.isKeyDown('ControlLeft') && input.isKeyJustPressed('KeyS')) {
            this.saveLevel();
        }
        
        // Mouse interaction
        this.handleMouse(mousePos, input);
    }
    
    /**
     * Handle mouse interaction
     */
    handleMouse(mousePos, input) {
        const worldX = mousePos.x + this.cameraX;
        const worldY = mousePos.y + this.cameraY;
        
        // Snap to grid
        const gridX = Math.floor(worldX / this.gridSize) * this.gridSize;
        const gridY = Math.floor(worldY / this.gridSize) * this.gridSize;
        
        // Check if clicking on palette
        if (this.showPalette && mousePos.x < 200 && mousePos.y > 100) {
            if (input.mouse.justPressed) {
                this.handlePaletteClick(mousePos);
            }
            return;
        }
        
        // Place/delete objects
        if (input.mouse.isDown) {
            if (this.mode === 'build') {
                this.placeObject(gridX, gridY);
            } else if (this.mode === 'delete') {
                this.deleteObjectAt(worldX, worldY);
            }
        }
    }
    
    /**
     * Handle palette click
     */
    handlePaletteClick(mousePos) {
        const category = this.categories[this.paletteCategory];
        const startY = 150;
        const itemHeight = 40;
        
        const clickedIndex = Math.floor((mousePos.y - startY) / itemHeight);
        
        if (clickedIndex >= 0 && clickedIndex < category.objects.length) {
            this.selectedObject = category.objects[clickedIndex].type;
            this.game.audio.playClick();
        }
    }
    
    /**
     * Place object at position
     */
    placeObject(x, y) {
        // Check if object already exists at position
        const existing = this.objects.find(obj => 
            obj.x === x && obj.y === y && obj.type === this.selectedObject
        );
        
        if (existing) return;
        
        const obj = {
            type: this.selectedObject,
            x: x,
            y: y,
            width: this.getObjectWidth(this.selectedObject),
            height: this.getObjectHeight(this.selectedObject)
        };
        
        // Add rotation for spikes
        if (this.selectedObject === 'spike_down') {
            obj.type = 'spike';
            obj.rotation = Math.PI;
        }
        
        // Add color for blocks
        if (this.selectedObject === 'block') {
            obj.color = this.groundColor;
        }
        
        this.objects.push(obj);
    }
    
    /**
     * Delete object at position
     */
    deleteObjectAt(x, y) {
        const index = this.objects.findIndex(obj =>
            x >= obj.x && x < obj.x + obj.width &&
            y >= obj.y && y < obj.y + obj.height
        );
        
        if (index !== -1) {
            this.objects.splice(index, 1);
        }
    }
    
    /**
     * Get default object width
     */
    getObjectWidth(type) {
        if (type.startsWith('portal')) return 40;
        if (type.startsWith('pad')) return 50;
        if (type.startsWith('orb')) return 40;
        if (type === 'spike' || type === 'spike_down') return 40;
        return 50;
    }
    
    /**
     * Get default object height
     */
    getObjectHeight(type) {
        if (type.startsWith('portal')) return 100;
        if (type.startsWith('pad')) return 20;
        if (type.startsWith('orb')) return 40;
        if (type === 'spike' || type === 'spike_down') return 40;
        return 50;
    }
    
    /**
     * Test the level
     */
    testLevel() {
        const levelData = this.exportLevel();
        levelData.id = 'custom_test';
        
        this.game.audio.playClick();
        this.screenManager.switchTo('game', { 
            levelId: 'custom_test',
            customLevel: levelData 
        });
    }
    
    /**
     * Save level
     */
    saveLevel() {
        const levelData = this.exportLevel();
        levelData.id = 'custom_' + Date.now();
        
        this.game.storage.saveCustomLevel(levelData);
        this.game.audio.playClick();
        
        console.log('Level saved!');
    }
    
    /**
     * Export level data
     */
    exportLevel() {
        // Calculate level length
        let maxX = 0;
        for (const obj of this.objects) {
            if (obj.x + obj.width > maxX) {
                maxX = obj.x + obj.width;
            }
        }
        
        return {
            name: this.levelName,
            difficulty: 'normal',
            stars: 1,
            bpm: 128,
            backgroundColor: this.backgroundColor,
            groundColor: this.groundColor,
            objects: this.objects.map(obj => ({ ...obj })),
            length: maxX + 200
        };
    }
    
    /**
     * Render screen
     */
    render(renderer) {
        const width = this.game.width;
        const height = this.game.height;
        
        // Background
        renderer.drawRect(0, 0, width, height, this.backgroundColor);
        
        // Grid
        this.renderGrid(renderer, width, height);
        
        // Objects
        this.renderObjects(renderer);
        
        // Mouse preview
        this.renderPreview(renderer);
        
        // UI
        this.renderUI(renderer, width, height);
        
        // Palette
        if (this.showPalette) {
            this.renderPalette(renderer, height);
        }
    }
    
    /**
     * Render grid
     */
    renderGrid(renderer, width, height) {
        const ctx = renderer.ctx;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        
        const startX = -this.cameraX % this.gridSize;
        const startY = -this.cameraY % this.gridSize;
        
        // Vertical lines
        for (let x = startX; x < width; x += this.gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        // Horizontal lines
        for (let y = startY; y < height; y += this.gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        // Ground line
        const groundScreenY = 300 - this.cameraY;
        ctx.strokeStyle = 'rgba(0, 255, 136, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, groundScreenY);
        ctx.lineTo(width, groundScreenY);
        ctx.stroke();
    }
    
    /**
     * Render objects
     */
    renderObjects(renderer) {
        for (const obj of this.objects) {
            const screenX = obj.x - this.cameraX;
            const screenY = obj.y - this.cameraY;
            
            // Skip if off screen
            if (screenX + obj.width < 0 || screenX > this.game.width) continue;
            if (screenY + obj.height < 0 || screenY > this.game.height) continue;
            
            this.renderObject(renderer, obj, screenX, screenY);
        }
    }
    
    /**
     * Render a single object
     */
    renderObject(renderer, obj, screenX, screenY) {
        const ctx = renderer.ctx;
        
        switch (obj.type) {
            case 'block':
                ctx.fillStyle = obj.color || this.groundColor;
                ctx.fillRect(screenX, screenY, obj.width, obj.height);
                ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                ctx.strokeRect(screenX, screenY, obj.width, obj.height);
                break;
            
            case 'spike':
                ctx.save();
                ctx.translate(screenX + obj.width / 2, screenY + obj.height / 2);
                ctx.rotate(obj.rotation || 0);
                ctx.fillStyle = '#000000';
                ctx.beginPath();
                ctx.moveTo(0, -obj.height / 2);
                ctx.lineTo(obj.width / 2, obj.height / 2);
                ctx.lineTo(-obj.width / 2, obj.height / 2);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.restore();
                break;
            
            default:
                // Portal, pad, orb - simple colored rectangle preview
                const colors = {
                    'portal_cube': '#00ff00',
                    'portal_ship': '#ff00ff',
                    'portal_ball': '#ff8800',
                    'portal_ufo': '#ffff00',
                    'portal_wave': '#00ffff',
                    'portal_gravity': '#0088ff',
                    'portal_speed_slow': '#88ff00',
                    'portal_speed_normal': '#ff8800',
                    'portal_speed_fast': '#ff4400',
                    'portal_speed_vfast': '#ff0000',
                    'pad_yellow': '#ffff00',
                    'pad_pink': '#ff88ff',
                    'pad_red': '#ff4444',
                    'orb_yellow': '#ffff00',
                    'orb_pink': '#ff88ff',
                    'orb_red': '#ff4444',
                    'orb_blue': '#4488ff'
                };
                
                ctx.fillStyle = colors[obj.type] || '#ffffff';
                ctx.globalAlpha = 0.7;
                ctx.fillRect(screenX, screenY, obj.width, obj.height);
                ctx.globalAlpha = 1;
                ctx.strokeStyle = '#ffffff';
                ctx.strokeRect(screenX, screenY, obj.width, obj.height);
                break;
        }
    }
    
    /**
     * Render mouse preview
     */
    renderPreview(renderer) {
        if (this.mode !== 'build' || !this.showPalette) return;
        
        const mousePos = this.game.input.updateMousePosition(this.game.canvas);
        
        // Don't show preview over palette
        if (mousePos.x < 200 && mousePos.y > 100) return;
        
        const worldX = mousePos.x + this.cameraX;
        const worldY = mousePos.y + this.cameraY;
        const gridX = Math.floor(worldX / this.gridSize) * this.gridSize;
        const gridY = Math.floor(worldY / this.gridSize) * this.gridSize;
        
        const screenX = gridX - this.cameraX;
        const screenY = gridY - this.cameraY;
        
        const ctx = renderer.ctx;
        ctx.globalAlpha = 0.5;
        
        const previewObj = {
            type: this.selectedObject,
            x: gridX,
            y: gridY,
            width: this.getObjectWidth(this.selectedObject),
            height: this.getObjectHeight(this.selectedObject)
        };
        
        this.renderObject(renderer, previewObj, screenX, screenY);
        ctx.globalAlpha = 1;
    }
    
    /**
     * Render UI
     */
    renderUI(renderer, width, height) {
        // Top bar
        renderer.setAlpha(0.8);
        renderer.drawRect(0, 0, width, 50, '#1a1a2e');
        renderer.resetAlpha();
        
        // Title
        renderer.drawText('LEVEL EDITOR', 20, 30, {
            color: '#ffffff',
            font: 'bold 20px Arial'
        });
        
        // Mode indicator
        const modeColors = {
            build: '#00ff88',
            edit: '#ffff00',
            delete: '#ff4444'
        };
        
        renderer.drawText(`Mode: ${this.mode.toUpperCase()}`, width / 2, 30, {
            color: modeColors[this.mode],
            font: 'bold 18px Arial',
            align: 'center'
        });
        
        // Controls hint
        renderer.drawText('1:Build  2:Edit  3:Delete  SPACE:Test  ESC:Exit', width - 20, 30, {
            color: 'rgba(255,255,255,0.5)',
            font: '14px Arial',
            align: 'right'
        });
        
        // Object count
        renderer.drawText(`Objects: ${this.objects.length}`, 20, height - 20, {
            color: 'rgba(255,255,255,0.5)',
            font: '14px Arial'
        });
    }
    
    /**
     * Render object palette
     */
    renderPalette(renderer, height) {
        const ctx = renderer.ctx;
        const paletteWidth = 180;
        
        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 60, paletteWidth, height - 60);
        
        // Category tabs
        const tabWidth = paletteWidth / this.categories.length;
        
        for (let i = 0; i < this.categories.length; i++) {
            const isSelected = i === this.paletteCategory;
            
            ctx.fillStyle = isSelected ? '#00ff88' : '#333333';
            ctx.fillRect(i * tabWidth, 60, tabWidth - 2, 30);
            
            ctx.fillStyle = isSelected ? '#000000' : '#888888';
            ctx.font = '10px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(this.categories[i].name, i * tabWidth + tabWidth / 2, 80);
        }
        
        // Category objects
        const category = this.categories[this.paletteCategory];
        const startY = 100;
        const itemHeight = 40;
        
        for (let i = 0; i < category.objects.length; i++) {
            const obj = category.objects[i];
            const isSelected = this.selectedObject === obj.type;
            const y = startY + i * itemHeight;
            
            // Background
            ctx.fillStyle = isSelected ? 'rgba(0, 255, 136, 0.3)' : 'rgba(255, 255, 255, 0.1)';
            ctx.fillRect(5, y, paletteWidth - 10, itemHeight - 5);
            
            // Border if selected
            if (isSelected) {
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 2;
                ctx.strokeRect(5, y, paletteWidth - 10, itemHeight - 5);
            }
            
            // Name
            ctx.fillStyle = isSelected ? '#00ff88' : '#ffffff';
            ctx.font = '14px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(obj.name, 15, y + 25);
        }
        
        // Instructions
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Q/E: Change category', paletteWidth / 2, height - 40);
        ctx.fillText('TAB: Toggle palette', paletteWidth / 2, height - 20);
    }
}
