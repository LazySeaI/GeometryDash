/**
 * Customize Screen - Character customization
 */
import { COLORS, CUBE_ICONS, SHIP_ICONS, BALL_ICONS, UFO_ICONS, WAVE_ICONS, TRAILS } from '../data/icons.js';

export class CustomizeScreen {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        this.tabs = ['cube', 'ship', 'ball', 'ufo', 'wave', 'colors', 'trail'];
        this.currentTab = 0;
        this.selectedIconIndex = 0;
        this.selectedColorIndex = 0;
        this.colorTarget = 'primary'; // primary or secondary
        
        this.animTime = 0;
        this.previewRotation = 0;
        
        // Get current customization
        this.customization = {};
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.animTime = 0;
        this.currentTab = 0;
        this.customization = { ...this.game.storage.getCustomization() };
        this.updateSelectedIndices();
    }
    
    /**
     * Update selected indices from customization
     */
    updateSelectedIndices() {
        // Find color indices
        this.selectedColorIndex = COLORS.indexOf(
            this.colorTarget === 'primary' 
                ? this.customization.primaryColor 
                : this.customization.secondaryColor
        );
        if (this.selectedColorIndex === -1) this.selectedColorIndex = 0;
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        // Save customization
        this.saveCustomization();
    }
    
    /**
     * Save customization to storage
     */
    saveCustomization() {
        const storage = this.game.storage;
        Object.entries(this.customization).forEach(([key, value]) => {
            storage.setCustomization(key, value);
        });
    }
    
    /**
     * Update screen
     */
    update(deltaTime) {
        this.animTime += deltaTime;
        this.previewRotation += deltaTime * 2;
        
        this.handleInput();
    }
    
    /**
     * Handle input
     */
    handleInput() {
        const input = this.game.input;
        
        // Back to menu
        if (input.isKeyJustPressed('Escape')) {
            this.game.audio.playClick();
            this.screenManager.switchTo('mainMenu');
            return;
        }
        
        // Tab navigation
        if (input.isKeyJustPressed('KeyQ') || input.isKeyJustPressed('BracketLeft')) {
            this.currentTab--;
            if (this.currentTab < 0) this.currentTab = this.tabs.length - 1;
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('KeyE') || input.isKeyJustPressed('BracketRight')) {
            this.currentTab++;
            if (this.currentTab >= this.tabs.length) this.currentTab = 0;
            this.game.audio.playClick();
        }
        
        // Selection
        const tab = this.tabs[this.currentTab];
        
        if (tab === 'colors') {
            this.handleColorInput(input);
        } else if (tab === 'trail') {
            this.handleTrailInput(input);
        } else {
            this.handleIconInput(input, tab);
        }
    }
    
    /**
     * Handle icon selection input
     */
    handleIconInput(input, tab) {
        const icons = this.getIconsForTab(tab);
        const currentIcon = this.customization[tab + 'Icon'] || 0;
        
        if (input.isKeyJustPressed('ArrowLeft') || input.isKeyJustPressed('KeyA')) {
            const newIndex = (currentIcon - 1 + icons.length) % icons.length;
            this.customization[tab + 'Icon'] = newIndex;
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('ArrowRight') || input.isKeyJustPressed('KeyD')) {
            const newIndex = (currentIcon + 1) % icons.length;
            this.customization[tab + 'Icon'] = newIndex;
            this.game.audio.playClick();
        }
    }
    
    /**
     * Handle color selection input
     */
    handleColorInput(input) {
        // Switch between primary/secondary
        if (input.isKeyJustPressed('ArrowUp') || input.isKeyJustPressed('KeyW')) {
            this.colorTarget = this.colorTarget === 'primary' ? 'secondary' : 'primary';
            this.updateSelectedIndices();
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('ArrowDown') || input.isKeyJustPressed('KeyS')) {
            this.colorTarget = this.colorTarget === 'primary' ? 'secondary' : 'primary';
            this.updateSelectedIndices();
            this.game.audio.playClick();
        }
        
        // Color selection
        if (input.isKeyJustPressed('ArrowLeft') || input.isKeyJustPressed('KeyA')) {
            this.selectedColorIndex--;
            if (this.selectedColorIndex < 0) this.selectedColorIndex = COLORS.length - 1;
            this.applyColor();
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('ArrowRight') || input.isKeyJustPressed('KeyD')) {
            this.selectedColorIndex++;
            if (this.selectedColorIndex >= COLORS.length) this.selectedColorIndex = 0;
            this.applyColor();
            this.game.audio.playClick();
        }
    }
    
    /**
     * Apply selected color
     */
    applyColor() {
        const color = COLORS[this.selectedColorIndex];
        if (this.colorTarget === 'primary') {
            this.customization.primaryColor = color;
        } else {
            this.customization.secondaryColor = color;
        }
    }
    
    /**
     * Handle trail selection input
     */
    handleTrailInput(input) {
        const trailKeys = Object.keys(TRAILS);
        const currentIndex = trailKeys.indexOf(this.customization.trail || 'none');
        
        if (input.isKeyJustPressed('ArrowLeft') || input.isKeyJustPressed('KeyA')) {
            const newIndex = (currentIndex - 1 + trailKeys.length) % trailKeys.length;
            this.customization.trail = trailKeys[newIndex];
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('ArrowRight') || input.isKeyJustPressed('KeyD')) {
            const newIndex = (currentIndex + 1) % trailKeys.length;
            this.customization.trail = trailKeys[newIndex];
            this.game.audio.playClick();
        }
    }
    
    /**
     * Get icons for tab
     */
    getIconsForTab(tab) {
        switch (tab) {
            case 'cube': return CUBE_ICONS;
            case 'ship': return SHIP_ICONS;
            case 'ball': return BALL_ICONS;
            case 'ufo': return UFO_ICONS;
            case 'wave': return WAVE_ICONS;
            default: return CUBE_ICONS;
        }
    }
    
    /**
     * Render screen
     */
    render(renderer) {
        const width = this.game.width;
        const height = this.game.height;
        
        // Background
        renderer.drawGradientRect(0, 0, width, height,
            ['#0a1628', '#162840', '#0a1628'], true);
        
        // Title
        renderer.drawText('CUSTOMIZE', width / 2, 50, {
            color: '#ffffff',
            font: 'bold 36px Arial',
            align: 'center',
            shadow: true
        });
        
        // Tabs
        this.renderTabs(renderer, width);
        
        // Preview
        this.renderPreview(renderer, width, height);
        
        // Tab content
        this.renderTabContent(renderer, width, height);
        
        // Controls
        renderer.drawText('Q/E: Switch tab    ←→: Select    ESC: Back', width / 2, height - 30, {
            color: 'rgba(255,255,255,0.5)',
            font: '16px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render tabs
     */
    renderTabs(renderer, width) {
        const tabWidth = 100;
        const tabY = 100;
        const startX = width / 2 - (this.tabs.length * tabWidth) / 2;
        
        const ctx = renderer.ctx;
        
        for (let i = 0; i < this.tabs.length; i++) {
            const x = startX + i * tabWidth;
            const isSelected = i === this.currentTab;
            
            // Tab background
            ctx.fillStyle = isSelected ? '#00ff88' : 'rgba(255,255,255,0.1)';
            ctx.beginPath();
            ctx.roundRect(x, tabY, tabWidth - 5, 35, 5);
            ctx.fill();
            
            // Tab text
            ctx.fillStyle = isSelected ? '#000000' : '#888888';
            ctx.font = isSelected ? 'bold 14px Arial' : '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(this.tabs[i].toUpperCase(), x + tabWidth / 2 - 2, tabY + 23);
        }
    }
    
    /**
     * Render preview
     */
    renderPreview(renderer, width, height) {
        const ctx = renderer.ctx;
        const previewX = width / 2;
        const previewY = height / 2 - 80;
        const previewSize = 80;
        
        // Preview background
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.arc(previewX, previewY, previewSize + 20, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow
        ctx.shadowColor = this.customization.primaryColor;
        ctx.shadowBlur = 30;
        ctx.beginPath();
        ctx.arc(previewX, previewY, previewSize + 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // Draw icon
        ctx.save();
        ctx.translate(previewX, previewY);
        
        // Rotate for cube
        if (this.tabs[this.currentTab] === 'cube') {
            ctx.rotate(this.previewRotation);
        }
        
        const tab = this.tabs[this.currentTab];
        const icons = this.getIconsForTab(tab);
        const iconIndex = this.customization[tab + 'Icon'] || 0;
        
        if (icons && icons[iconIndex]) {
            icons[iconIndex](
                ctx,
                -previewSize / 2,
                -previewSize / 2,
                previewSize,
                this.customization.primaryColor,
                this.customization.secondaryColor
            );
        }
        
        ctx.restore();
        
        // Label
        renderer.drawText('PREVIEW', previewX, previewY + previewSize + 50, {
            color: '#888888',
            font: '14px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render tab content
     */
    renderTabContent(renderer, width, height) {
        const tab = this.tabs[this.currentTab];
        const contentY = height / 2 + 80;
        
        if (tab === 'colors') {
            this.renderColorPicker(renderer, width, contentY);
        } else if (tab === 'trail') {
            this.renderTrailPicker(renderer, width, contentY);
        } else {
            this.renderIconPicker(renderer, width, contentY, tab);
        }
    }
    
    /**
     * Render icon picker
     */
    renderIconPicker(renderer, width, contentY, tab) {
        const icons = this.getIconsForTab(tab);
        const currentIcon = this.customization[tab + 'Icon'] || 0;
        const iconSize = 50;
        const spacing = 70;
        const visibleCount = Math.min(icons.length, 7);
        const startX = width / 2 - (visibleCount * spacing) / 2;
        
        const ctx = renderer.ctx;
        
        for (let i = 0; i < visibleCount; i++) {
            const iconIndex = (currentIcon - Math.floor(visibleCount / 2) + i + icons.length) % icons.length;
            const x = startX + i * spacing;
            const isSelected = iconIndex === currentIcon;
            
            // Selection indicator
            if (isSelected) {
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 20;
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(x - 5, contentY - 5, iconSize + 10, iconSize + 10, 8);
                ctx.stroke();
                ctx.shadowBlur = 0;
            }
            
            // Icon background
            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            ctx.fillRect(x, contentY, iconSize, iconSize);
            
            // Draw icon
            if (icons[iconIndex]) {
                icons[iconIndex](
                    ctx, x, contentY, iconSize,
                    this.customization.primaryColor,
                    this.customization.secondaryColor
                );
            }
        }
        
        // Label
        renderer.drawText(`Icon ${currentIcon + 1}/${icons.length}`, width / 2, contentY + iconSize + 30, {
            color: '#ffffff',
            font: '16px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render color picker
     */
    renderColorPicker(renderer, width, contentY) {
        const ctx = renderer.ctx;
        const colorSize = 30;
        const colorsPerRow = 10;
        const spacing = 40;
        const startX = width / 2 - (colorsPerRow * spacing) / 2;
        
        // Primary/Secondary selector
        const selectorY = contentY - 60;
        
        for (let i = 0; i < 2; i++) {
            const label = i === 0 ? 'PRIMARY' : 'SECONDARY';
            const color = i === 0 ? this.customization.primaryColor : this.customization.secondaryColor;
            const isSelected = (i === 0 && this.colorTarget === 'primary') || 
                              (i === 1 && this.colorTarget === 'secondary');
            const x = width / 2 + (i === 0 ? -100 : 100);
            
            // Background
            if (isSelected) {
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(x - 50, selectorY - 15, 100, 50, 5);
                ctx.stroke();
            }
            
            // Color preview
            ctx.fillStyle = color;
            ctx.fillRect(x - 15, selectorY, 30, 30);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.strokeRect(x - 15, selectorY, 30, 30);
            
            // Label
            renderer.drawText(label, x, selectorY - 5, {
                color: isSelected ? '#00ff88' : '#888888',
                font: '12px Arial',
                align: 'center'
            });
        }
        
        // Color grid
        for (let i = 0; i < COLORS.length; i++) {
            const row = Math.floor(i / colorsPerRow);
            const col = i % colorsPerRow;
            const x = startX + col * spacing;
            const y = contentY + row * spacing;
            
            const isSelected = i === this.selectedColorIndex;
            
            // Selection
            if (isSelected) {
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 3;
                ctx.strokeRect(x - 3, y - 3, colorSize + 6, colorSize + 6);
            }
            
            // Color
            ctx.fillStyle = COLORS[i];
            ctx.fillRect(x, y, colorSize, colorSize);
        }
        
        // Instructions
        renderer.drawText('↑↓: Switch Primary/Secondary    ←→: Select Color', width / 2, contentY + 180, {
            color: 'rgba(255,255,255,0.5)',
            font: '14px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render trail picker
     */
    renderTrailPicker(renderer, width, contentY) {
        const ctx = renderer.ctx;
        const trailKeys = Object.keys(TRAILS);
        const currentTrail = this.customization.trail || 'none';
        const currentIndex = trailKeys.indexOf(currentTrail);
        
        const itemWidth = 100;
        const spacing = 120;
        const visibleCount = Math.min(trailKeys.length, 5);
        const startX = width / 2 - (visibleCount * spacing) / 2;
        
        for (let i = 0; i < visibleCount; i++) {
            const trailIndex = (currentIndex - Math.floor(visibleCount / 2) + i + trailKeys.length) % trailKeys.length;
            const trailName = trailKeys[trailIndex];
            const x = startX + i * spacing;
            const isSelected = trailIndex === currentIndex;
            
            // Selection
            if (isSelected) {
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 15;
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(x, contentY - 10, itemWidth, 60, 8);
                ctx.stroke();
                ctx.shadowBlur = 0;
            }
            
            // Background
            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            ctx.beginPath();
            ctx.roundRect(x, contentY - 10, itemWidth, 60, 8);
            ctx.fill();
            
            // Trail preview
            const trail = TRAILS[trailName];
            if (trail && trail.color !== 'rainbow') {
                ctx.fillStyle = trail.color;
            } else if (trail?.color === 'rainbow') {
                const gradient = ctx.createLinearGradient(x + 10, 0, x + itemWidth - 10, 0);
                gradient.addColorStop(0, '#ff0000');
                gradient.addColorStop(0.33, '#00ff00');
                gradient.addColorStop(0.66, '#0000ff');
                gradient.addColorStop(1, '#ff0000');
                ctx.fillStyle = gradient;
            } else {
                ctx.fillStyle = '#333333';
            }
            
            ctx.beginPath();
            ctx.arc(x + itemWidth / 2, contentY + 15, 15, 0, Math.PI * 2);
            ctx.fill();
            
            // Name
            ctx.fillStyle = isSelected ? '#ffffff' : '#888888';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(trailName.toUpperCase(), x + itemWidth / 2, contentY + 70);
        }
    }
}
