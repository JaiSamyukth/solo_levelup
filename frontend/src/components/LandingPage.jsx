import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import HeroSection from './sections/HeroSection';
import SystemTerminal from './sections/SystemTerminal';
import CoreProtocols from './sections/CoreProtocols';
import Differentiation from './sections/Differentiation';
import PlayerLogs from './sections/PlayerLogs';
import InitiationPortal from './sections/InitiationPortal';
import BackgroundAnimation from './BackgroundAnimation';
import audioManager from '../utils/audioUtils';

const LandingPage = () => {
  // Check if user previously enabled audio, otherwise default to disabled
  const [audioEnabled, setAudioEnabled] = useState(() => {
    const savedAudioState = localStorage.getItem('audioEnabled');
    return savedAudioState === 'true';
  });

  const toggleAudio = () => {
    const newAudioState = !audioEnabled;

    if (newAudioState) {
      // When enabling audio, save preference and reset the site with full volume
      console.log('🔊 Audio ENABLED - Resetting site with full volume');
      localStorage.setItem('audioEnabled', 'true');
      audioManager.setVolume(1.0); // Set to maximum volume
      audioManager.setEnabled(true);

      // Reset the entire page to restart all animations with audio
      window.location.reload();
    } else {
      // When disabling audio
      console.log('🔊 Audio DISABLED');
      localStorage.setItem('audioEnabled', 'false');
      setAudioEnabled(false);
      audioManager.setEnabled(false);
    }
  };

  // Initialize audio manager on component mount
  useEffect(() => {
    // Set audio based on saved preference or default to disabled
    audioManager.setEnabled(audioEnabled);
    if (audioEnabled) {
      audioManager.setVolume(1.0); // Set to maximum volume when enabled
    }
    console.log(`🎵 Audio ${audioEnabled ? 'enabled' : 'disabled'} on page load`);

    // Add click listener to unlock audio context on first user interaction
    const unlockAudio = () => {
      audioManager.unlockAudioContext();
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };

    document.addEventListener('click', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);

    return () => {
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };
  }, []);

  const scrollToInitiation = () => {
    const initiationSection = document.getElementById('initiation-portal');
    if (initiationSection) {
      initiationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page">
      <BackgroundAnimation />
      
      {/* Audio Toggle */}
      <button
        className={`audio-toggle ${audioEnabled ? 'enabled' : 'disabled'}`}
        onClick={toggleAudio}
        title={audioEnabled ? "SENSORY_LINK: DISENGAGE" : "SENSORY_LINK: ENGAGE"}
      >
        {audioEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      {/* Sections */}
      <HeroSection onScrollToInitiation={scrollToInitiation} audioEnabled={audioEnabled} />
      <SystemTerminal audioEnabled={audioEnabled} />
      <CoreProtocols audioEnabled={audioEnabled} />
      <Differentiation />
      <PlayerLogs />
      <InitiationPortal />
    </div>
  );
};

export default LandingPage;