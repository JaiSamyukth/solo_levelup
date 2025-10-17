// Audio utility for managing game sounds
class AudioManager {
  constructor() {
    this.sounds = {};
    this.isEnabled = false; // Disabled by default
    this.volume = 0.5;
    this.initialized = false;
  }

  // Initialize audio files
  loadSounds() {
    if (this.initialized) return;

    const soundFiles = {
      hover: `/assets/Hoversound.m4a`,
      opening: `/assets/Openingsound.mp3`,
      typing: `/assets/TypingSound.m4a`,
    };

    console.log('🎵 Loading audio files:', soundFiles);

    Object.keys(soundFiles).forEach(key => {
      try {
        this.sounds[key] = new Audio(soundFiles[key]);
        this.sounds[key].volume = this.volume;
        this.sounds[key].preload = 'auto';

        // Handle loading success
        this.sounds[key].addEventListener('canplaythrough', () => {
          console.log(`✅ Audio loaded successfully: ${key}`);
        });

        // Handle loading errors gracefully
        this.sounds[key].addEventListener('error', (e) => {
          console.warn(`❌ Failed to load audio file: ${soundFiles[key]}`, e);
        });

        // Handle loading start
        this.sounds[key].addEventListener('loadstart', () => {
          console.log(`🔄 Loading audio: ${key}`);
        });
      } catch (error) {
        console.warn(`❌ Error creating audio for ${key}:`, error);
      }
    });

    this.initialized = true;
    console.log('🎵 Audio manager initialized');
  }

  // Enable/disable audio
  setEnabled(enabled) {
    this.isEnabled = enabled;

    // Initialize sounds when first enabled
    if (enabled && !this.initialized) {
      this.loadSounds();
      // Try to unlock audio context on user interaction
      this.unlockAudioContext();
    }

    if (!enabled) {
      this.stopAll();
    }
  }

  // Unlock audio context for browsers that require user interaction
  unlockAudioContext() {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') {
        audioContext.resume().then(() => {
          console.log('🔓 Audio context unlocked');
        });
      }
    } catch (error) {
      console.warn('Failed to unlock audio context:', error);
    }
  }

  // Get current enabled state
  getEnabled() {
    return this.isEnabled;
  }

  // Set volume for all sounds
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    Object.values(this.sounds).forEach(sound => {
      sound.volume = this.volume;
    });
  }

  // Play a sound
  play(soundName, options = {}) {
    console.log(`🎵 Play request: ${soundName}, enabled: ${this.isEnabled}, sound exists: ${!!this.sounds[soundName]}`);
    if (!this.isEnabled || !this.sounds[soundName]) return null;

    const sound = this.sounds[soundName];

    try {
      // Reset to beginning if already playing
      sound.currentTime = 0;

      // Apply options
      if (options.loop !== undefined) {
        sound.loop = options.loop;
      }
      if (options.volume !== undefined) {
        sound.volume = Math.max(0, Math.min(1, options.volume));
      }

      // Play the sound
      const playPromise = sound.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn(`Failed to play sound ${soundName}:`, error);
        });
      }

      return sound;
    } catch (error) {
      console.warn(`Error playing sound ${soundName}:`, error);
      return null;
    }
  }

  // Stop a specific sound
  stop(soundName) {
    if (this.sounds[soundName]) {
      try {
        this.sounds[soundName].pause();
        this.sounds[soundName].currentTime = 0;
      } catch (error) {
        console.warn(`Error stopping sound ${soundName}:`, error);
      }
    }
  }

  // Stop all sounds
  stopAll() {
    Object.values(this.sounds).forEach(sound => {
      try {
        sound.pause();
        sound.currentTime = 0;
      } catch (error) {
        console.warn('Error stopping sound:', error);
      }
    });
  }

  // Create a simple beep sound using Web Audio API as fallback
  createBeepSound(frequency = 800, duration = 100, volume = 0.3) {
    if (!this.isEnabled) return;

    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration / 1000);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration / 1000);

      console.log(`🔊 Generated beep: ${frequency}Hz for ${duration}ms`);
    } catch (error) {
      console.warn('Failed to create beep sound:', error);
    }
  }

  // Play hover sound
  playHover() {
    const sound = this.play('hover', { volume: 0.3 });
    if (!sound) {
      // Fallback to generated beep
      this.createBeepSound(1200, 150, 0.2);
    }
  }

  // Play opening sound (looped during typing animation)
  playOpening() {
    console.log('🎵 Attempting to play opening sound...');
    console.log('🎵 Audio enabled:', this.isEnabled);
    console.log('🎵 Opening sound available:', !!this.sounds['opening']);

    const sound = this.play('opening', { loop: true, volume: 0.4 });
    if (!sound) {
      console.warn('❌ Opening sound failed - using fallback beep');
      // Fallback to generated ambient tone
      this.createBeepSound(400, 2000, 0.1);
    } else {
      console.log('✅ Opening sound started successfully');
    }
    return sound;
  }

  // Stop opening sound
  stopOpening() {
    this.stop('opening');
  }

  // Play typing sound
  playTyping() {
    const sound = this.play('typing', { volume: 0.2 });
    if (!sound) {
      // Fallback to generated click sound
      this.createBeepSound(800, 50, 0.1);
    }
  }

  // Stop opening sound
  stopTyping() {
    this.stop('typing');
  }

}

// Create singleton instance
const audioManager = new AudioManager();

export default audioManager;
