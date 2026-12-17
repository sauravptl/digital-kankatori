import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_VOLUME = 0.45;

/**
 * Manage looping background audio playback with safe autoplay-rejection handling.
 */
export function useAudioPlayer(src) {
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const updatePlayingState = useCallback((nextPlaying) => {
    isPlayingRef.current = nextPlaying;
    setIsPlaying(nextPlaying);
  }, []);

  useEffect(() => {
    if (!src || typeof Audio === 'undefined') {
      audioRef.current = null;
      updatePlayingState(false);
      return undefined;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = DEFAULT_VOLUME;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
      updatePlayingState(false);
    };
  }, [src, updatePlayingState]);

  const startAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) {
      updatePlayingState(false);
      return;
    }

    try {
      await Promise.resolve(audio.play());
      updatePlayingState(true);
    } catch {
      updatePlayingState(false);
    }
  }, [updatePlayingState]);

  const toggleAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) {
      updatePlayingState(false);
      return;
    }

    if (isPlayingRef.current) {
      audio.pause();
      updatePlayingState(false);
      return;
    }

    await startAudio();
  }, [startAudio, updatePlayingState]);

  return {
    isPlaying,
    toggleAudio,
    startAudio,
  };
}

export default useAudioPlayer;
