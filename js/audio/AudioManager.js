/**
 * Audio Manager - Handles music and sound effects
 */
export class AudioManager {
    constructor() {
        this.musicVolume = 0.8;
        this.sfxVolume = 1.0;
        this.currentMusic = null;
        this.audioContext = null;
        this.sounds = {};
        
        // Initialize audio context on user interaction
        this.initialized = false;
    }
    
    /**
     * Initialize audio context (must be called after user interaction)
     */
    init() {
        if (this.initialized) return;
        
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }
    
    /**
     * Set music volume (0-1)
     */
    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        if (this.currentMusic) {
            this.currentMusic.volume = this.musicVolume;
        }
    }
    
    /**
     * Set SFX volume (0-1)
     */
    setSfxVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    }
    
    /**
     * Generate a simple tone (for sound effects without audio files)
     */
    playTone(frequency, duration, type = 'sine') {
        if (!this.initialized) this.init();
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = type;
        oscillator.frequency.value = frequency;
        
        gainNode.gain.setValueAtTime(this.sfxVolume * 0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    /**
     * Play jump sound
     */
    playJump() {
        this.playTone(400, 0.1, 'square');
    }
    
    /**
     * Play death sound
     */
    playDeath() {
        this.playTone(150, 0.3, 'sawtooth');
    }
    
    /**
     * Play click/select sound
     */
    playClick() {
        this.playTone(600, 0.05, 'sine');
    }
    
    /**
     * Play level complete sound
     */
    playComplete() {
        if (!this.initialized) this.init();
        if (!this.audioContext) return;
        
        const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.2, 'sine'), i * 100);
        });
    }
    
    /**
     * Play portal sound
     */
    playPortal() {
        this.playTone(800, 0.15, 'triangle');
    }
    
    /**
     * Play orb sound
     */
    playOrb() {
        this.playTone(500, 0.08, 'sine');
    }
    
    /**
     * Play pad sound
     */
    playPad() {
        this.playTone(350, 0.1, 'square');
    }
    
    /**
     * Generate procedural background music
     */
    startMusic(bpm = 128) {
        if (!this.initialized) this.init();
        if (!this.audioContext) return;
        
        this.stopMusic();
        
        // Create a simple procedural beat
        const beatInterval = 60000 / bpm;
        
        this.musicInterval = setInterval(() => {
            if (this.musicVolume > 0) {
                // Kick
                this.playDrumKick();
            }
        }, beatInterval);
        
        // Hi-hat on off-beats
        this.hihatInterval = setInterval(() => {
            if (this.musicVolume > 0) {
                this.playHiHat();
            }
        }, beatInterval / 2);
    }
    
    /**
     * Play drum kick
     */
    playDrumKick() {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(150, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(this.musicVolume * 0.5, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
    
    /**
     * Play hi-hat
     */
    playHiHat() {
        if (!this.audioContext) return;
        
        const bufferSize = this.audioContext.sampleRate * 0.05;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        const filter = this.audioContext.createBiquadFilter();
        const gainNode = this.audioContext.createGain();
        
        noise.buffer = buffer;
        filter.type = 'highpass';
        filter.frequency.value = 8000;
        
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        gainNode.gain.setValueAtTime(this.musicVolume * 0.15, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
        
        noise.start(this.audioContext.currentTime);
    }
    
    /**
     * Stop background music
     */
    stopMusic() {
        if (this.musicInterval) {
            clearInterval(this.musicInterval);
            this.musicInterval = null;
        }
        if (this.hihatInterval) {
            clearInterval(this.hihatInterval);
            this.hihatInterval = null;
        }
    }
    
    /**
     * Pause music
     */
    pauseMusic() {
        this.stopMusic();
    }
    
    /**
     * Resume music
     */
    resumeMusic(bpm = 128) {
        this.startMusic(bpm);
    }
}
