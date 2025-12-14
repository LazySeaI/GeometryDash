/**
 * Settings Screen - Game settings
 */
export class SettingsScreen {
    constructor(game, screenManager) {
        this.game = game;
        this.screenManager = screenManager;
        
        this.categories = [
            {
                name: 'Audio',
                settings: [
                    { key: 'musicVolume', name: 'Music Volume', type: 'slider', min: 0, max: 100 },
                    { key: 'sfxVolume', name: 'SFX Volume', type: 'slider', min: 0, max: 100 }
                ]
            },
            {
                name: 'Gameplay',
                settings: [
                    { key: 'autoRetry', name: 'Auto Retry', type: 'toggle' },
                    { key: 'showProgressBar', name: 'Show Progress Bar', type: 'toggle' },
                    { key: 'showAttempts', name: 'Show Attempts', type: 'toggle' }
                ]
            },
            {
                name: 'Graphics',
                settings: [
                    { key: 'particleQuality', name: 'Particle Quality', type: 'select', options: ['low', 'medium', 'high'] },
                    { key: 'showFPS', name: 'Show FPS', type: 'toggle' }
                ]
            }
        ];
        
        this.selectedCategory = 0;
        this.selectedSetting = 0;
        this.animTime = 0;
        
        this.settings = {};
    }
    
    /**
     * Called when entering this screen
     */
    enter(data = {}) {
        this.animTime = 0;
        this.selectedCategory = 0;
        this.selectedSetting = 0;
        this.settings = { ...this.game.storage.getSettings() };
    }
    
    /**
     * Called when exiting this screen
     */
    exit() {
        // Save settings
        this.saveSettings();
    }
    
    /**
     * Save settings to storage
     */
    saveSettings() {
        const storage = this.game.storage;
        Object.entries(this.settings).forEach(([key, value]) => {
            storage.setSetting(key, value);
        });
        
        // Apply audio settings
        this.game.audio.setMusicVolume(this.settings.musicVolume / 100);
        this.game.audio.setSfxVolume(this.settings.sfxVolume / 100);
    }
    
    /**
     * Update screen
     */
    update(deltaTime) {
        this.animTime += deltaTime;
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
        
        const category = this.categories[this.selectedCategory];
        const settingsList = category.settings;
        
        // Navigate categories
        if (input.isKeyJustPressed('KeyQ') || input.isKeyJustPressed('BracketLeft')) {
            this.selectedCategory--;
            if (this.selectedCategory < 0) this.selectedCategory = this.categories.length - 1;
            this.selectedSetting = 0;
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('KeyE') || input.isKeyJustPressed('BracketRight')) {
            this.selectedCategory++;
            if (this.selectedCategory >= this.categories.length) this.selectedCategory = 0;
            this.selectedSetting = 0;
            this.game.audio.playClick();
        }
        
        // Navigate settings
        if (input.isKeyJustPressed('ArrowUp') || input.isKeyJustPressed('KeyW')) {
            this.selectedSetting--;
            if (this.selectedSetting < 0) this.selectedSetting = settingsList.length - 1;
            this.game.audio.playClick();
        }
        if (input.isKeyJustPressed('ArrowDown') || input.isKeyJustPressed('KeyS')) {
            this.selectedSetting++;
            if (this.selectedSetting >= settingsList.length) this.selectedSetting = 0;
            this.game.audio.playClick();
        }
        
        // Adjust setting
        const setting = settingsList[this.selectedSetting];
        if (setting) {
            this.handleSettingAdjust(input, setting);
        }
    }
    
    /**
     * Handle setting adjustment
     */
    handleSettingAdjust(input, setting) {
        const leftPressed = input.isKeyJustPressed('ArrowLeft') || input.isKeyJustPressed('KeyA');
        const rightPressed = input.isKeyJustPressed('ArrowRight') || input.isKeyJustPressed('KeyD');
        const enterPressed = input.isKeyJustPressed('Enter') || input.isKeyJustPressed('Space');
        
        switch (setting.type) {
            case 'slider':
                if (leftPressed) {
                    this.settings[setting.key] = Math.max(setting.min, this.settings[setting.key] - 10);
                    this.game.audio.playClick();
                }
                if (rightPressed) {
                    this.settings[setting.key] = Math.min(setting.max, this.settings[setting.key] + 10);
                    this.game.audio.playClick();
                }
                break;
            
            case 'toggle':
                if (leftPressed || rightPressed || enterPressed) {
                    this.settings[setting.key] = !this.settings[setting.key];
                    this.game.audio.playClick();
                }
                break;
            
            case 'select':
                const currentIndex = setting.options.indexOf(this.settings[setting.key]);
                if (leftPressed) {
                    const newIndex = (currentIndex - 1 + setting.options.length) % setting.options.length;
                    this.settings[setting.key] = setting.options[newIndex];
                    this.game.audio.playClick();
                }
                if (rightPressed) {
                    const newIndex = (currentIndex + 1) % setting.options.length;
                    this.settings[setting.key] = setting.options[newIndex];
                    this.game.audio.playClick();
                }
                break;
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
        renderer.drawText('SETTINGS', width / 2, 50, {
            color: '#ffffff',
            font: 'bold 36px Arial',
            align: 'center',
            shadow: true
        });
        
        // Category tabs
        this.renderCategoryTabs(renderer, width);
        
        // Settings list
        this.renderSettings(renderer, width, height);
        
        // Reset button
        this.renderResetButton(renderer, width, height);
        
        // Controls
        renderer.drawText('Q/E: Category    ↑↓: Navigate    ←→: Adjust    ESC: Back', width / 2, height - 30, {
            color: 'rgba(255,255,255,0.5)',
            font: '16px Arial',
            align: 'center'
        });
    }
    
    /**
     * Render category tabs
     */
    renderCategoryTabs(renderer, width) {
        const tabWidth = 120;
        const tabY = 100;
        const startX = width / 2 - (this.categories.length * tabWidth) / 2;
        
        const ctx = renderer.ctx;
        
        for (let i = 0; i < this.categories.length; i++) {
            const x = startX + i * tabWidth;
            const isSelected = i === this.selectedCategory;
            
            // Tab background
            ctx.fillStyle = isSelected ? '#00ff88' : 'rgba(255,255,255,0.1)';
            ctx.beginPath();
            ctx.roundRect(x, tabY, tabWidth - 10, 35, 5);
            ctx.fill();
            
            // Tab text
            ctx.fillStyle = isSelected ? '#000000' : '#888888';
            ctx.font = isSelected ? 'bold 16px Arial' : '16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(this.categories[i].name, x + tabWidth / 2 - 5, tabY + 23);
        }
    }
    
    /**
     * Render settings list
     */
    renderSettings(renderer, width, height) {
        const category = this.categories[this.selectedCategory];
        const startY = 180;
        const itemHeight = 60;
        
        const ctx = renderer.ctx;
        
        for (let i = 0; i < category.settings.length; i++) {
            const setting = category.settings[i];
            const y = startY + i * itemHeight;
            const isSelected = i === this.selectedSetting;
            
            // Background
            if (isSelected) {
                ctx.fillStyle = 'rgba(0, 255, 136, 0.1)';
                ctx.beginPath();
                ctx.roundRect(width / 2 - 250, y - 5, 500, itemHeight - 10, 8);
                ctx.fill();
                
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            
            // Setting name
            ctx.fillStyle = isSelected ? '#ffffff' : '#888888';
            ctx.font = '18px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(setting.name, width / 2 - 230, y + 25);
            
            // Setting value
            this.renderSettingValue(renderer, setting, width / 2 + 50, y + 25, isSelected);
        }
    }
    
    /**
     * Render setting value
     */
    renderSettingValue(renderer, setting, x, y, isSelected) {
        const ctx = renderer.ctx;
        const value = this.settings[setting.key];
        
        switch (setting.type) {
            case 'slider':
                // Slider background
                const sliderWidth = 150;
                ctx.fillStyle = 'rgba(255,255,255,0.2)';
                ctx.beginPath();
                ctx.roundRect(x, y - 10, sliderWidth, 20, 5);
                ctx.fill();
                
                // Slider fill
                const fillWidth = (value - setting.min) / (setting.max - setting.min) * sliderWidth;
                ctx.fillStyle = isSelected ? '#00ff88' : '#666666';
                ctx.beginPath();
                ctx.roundRect(x, y - 10, fillWidth, 20, 5);
                ctx.fill();
                
                // Value text
                ctx.fillStyle = '#ffffff';
                ctx.font = '14px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(`${value}%`, x + sliderWidth / 2, y + 4);
                break;
            
            case 'toggle':
                // Toggle background
                const toggleWidth = 60;
                const toggleHeight = 28;
                ctx.fillStyle = value ? '#00ff88' : 'rgba(255,255,255,0.2)';
                ctx.beginPath();
                ctx.roundRect(x, y - toggleHeight / 2, toggleWidth, toggleHeight, toggleHeight / 2);
                ctx.fill();
                
                // Toggle circle
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                const circleX = value ? x + toggleWidth - 16 : x + 16;
                ctx.arc(circleX, y, 10, 0, Math.PI * 2);
                ctx.fill();
                
                // Label
                ctx.fillStyle = '#888888';
                ctx.font = '14px Arial';
                ctx.textAlign = 'left';
                ctx.fillText(value ? 'ON' : 'OFF', x + toggleWidth + 15, y + 5);
                break;
            
            case 'select':
                // Arrows
                ctx.fillStyle = isSelected ? '#00ff88' : '#666666';
                ctx.font = '20px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('◀', x - 10, y + 5);
                ctx.fillText('▶', x + 120, y + 5);
                
                // Value
                ctx.fillStyle = '#ffffff';
                ctx.font = '16px Arial';
                ctx.fillText(value.toUpperCase(), x + 55, y + 5);
                break;
        }
    }
    
    /**
     * Render reset button
     */
    renderResetButton(renderer, width, height) {
        const ctx = renderer.ctx;
        const buttonY = height - 100;
        const buttonWidth = 200;
        const buttonHeight = 40;
        
        // Check if mouse is over button
        const mousePos = this.game.input.updateMousePosition(this.game.canvas);
        const isHovered = mousePos.x >= width / 2 - buttonWidth / 2 &&
                         mousePos.x <= width / 2 + buttonWidth / 2 &&
                         mousePos.y >= buttonY &&
                         mousePos.y <= buttonY + buttonHeight;
        
        // Button
        ctx.strokeStyle = isHovered ? '#ff4444' : '#888888';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(width / 2 - buttonWidth / 2, buttonY, buttonWidth, buttonHeight, 8);
        ctx.stroke();
        
        if (isHovered) {
            ctx.fillStyle = 'rgba(255, 68, 68, 0.2)';
            ctx.fill();
        }
        
        // Text
        ctx.fillStyle = isHovered ? '#ff4444' : '#888888';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('RESET PROGRESS', width / 2, buttonY + 26);
        
        // Handle click
        if (isHovered && this.game.input.mouse.justPressed) {
            this.resetProgress();
        }
    }
    
    /**
     * Reset all progress
     */
    resetProgress() {
        if (confirm('Are you sure you want to reset all progress?')) {
            this.game.storage.resetProgress();
            this.game.audio.playClick();
        }
    }
}
