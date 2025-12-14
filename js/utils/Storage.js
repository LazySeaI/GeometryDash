/**
 * Storage Manager - Handles saving/loading game data to localStorage
 */
export class Storage {
    constructor() {
        this.STORAGE_KEY = 'geometry_dash_save';
        this.data = this.load();
    }
    
    /**
     * Get default save data structure
     */
    getDefaultData() {
        return {
            progress: {},
            customization: {
                cubeIcon: 0,
                shipIcon: 0,
                ballIcon: 0,
                ufoIcon: 0,
                waveIcon: 0,
                primaryColor: '#00ff00',
                secondaryColor: '#00ffff',
                trail: 'none'
            },
            settings: {
                musicVolume: 80,
                sfxVolume: 100,
                autoRetry: true,
                showProgressBar: true,
                showAttempts: true,
                particleQuality: 'medium',
                showFPS: false
            },
            customLevels: []
        };
    }
    
    /**
     * Load data from localStorage
     */
    load() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                // Merge with defaults to handle new fields
                return this.mergeWithDefaults(parsed);
            }
        } catch (e) {
            console.warn('Failed to load save data:', e);
        }
        return this.getDefaultData();
    }
    
    /**
     * Merge saved data with defaults
     */
    mergeWithDefaults(saved) {
        const defaults = this.getDefaultData();
        return {
            progress: { ...defaults.progress, ...saved.progress },
            customization: { ...defaults.customization, ...saved.customization },
            settings: { ...defaults.settings, ...saved.settings },
            customLevels: saved.customLevels || []
        };
    }
    
    /**
     * Save data to localStorage
     */
    save() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
        } catch (e) {
            console.warn('Failed to save data:', e);
        }
    }
    
    /**
     * Get level progress
     */
    getLevelProgress(levelId) {
        return this.data.progress[levelId] || {
            percent: 0,
            attempts: 0,
            completed: false,
            practicePercent: 0
        };
    }
    
    /**
     * Update level progress
     */
    updateLevelProgress(levelId, progress) {
        const current = this.getLevelProgress(levelId);
        this.data.progress[levelId] = {
            percent: Math.max(current.percent, progress.percent || 0),
            attempts: (current.attempts || 0) + (progress.addAttempt ? 1 : 0),
            completed: current.completed || progress.completed || false,
            practicePercent: Math.max(current.practicePercent || 0, progress.practicePercent || 0)
        };
        this.save();
    }
    
    /**
     * Get customization settings
     */
    getCustomization() {
        return this.data.customization;
    }
    
    /**
     * Update customization
     */
    setCustomization(key, value) {
        this.data.customization[key] = value;
        this.save();
    }
    
    /**
     * Get game settings
     */
    getSettings() {
        return this.data.settings;
    }
    
    /**
     * Update a setting
     */
    setSetting(key, value) {
        this.data.settings[key] = value;
        this.save();
    }
    
    /**
     * Get custom levels
     */
    getCustomLevels() {
        return this.data.customLevels;
    }
    
    /**
     * Save a custom level
     */
    saveCustomLevel(level) {
        const index = this.data.customLevels.findIndex(l => l.id === level.id);
        if (index >= 0) {
            this.data.customLevels[index] = level;
        } else {
            this.data.customLevels.push(level);
        }
        this.save();
    }
    
    /**
     * Delete a custom level
     */
    deleteCustomLevel(levelId) {
        this.data.customLevels = this.data.customLevels.filter(l => l.id !== levelId);
        this.save();
    }
    
    /**
     * Reset all progress
     */
    resetProgress() {
        this.data.progress = {};
        this.save();
    }
    
    /**
     * Reset everything
     */
    resetAll() {
        this.data = this.getDefaultData();
        this.save();
    }
}
