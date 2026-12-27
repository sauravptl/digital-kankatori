import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { useAudioPlayer } from './useAudioPlayer';

describe('useAudioPlayer', () => {
  let mockAudio;
  let originalAudio;

  beforeEach(() => {
    mockAudio = {
      src: '',
      loop: false,
      volume: 1,
      paused: true,
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn(() => {
        mockAudio.paused = true;
      }),
    };

    originalAudio = globalThis.Audio;
    globalThis.Audio = vi.fn((src) => {
      mockAudio.src = src ?? '';
      return mockAudio;
    });
  });

  afterEach(() => {
    globalThis.Audio = originalAudio;
    vi.restoreAllMocks();
  });

  test('initializes audio element with loop=true, volume=0.45, and isPlaying=false', () => {
    const { result } = renderHook(() => useAudioPlayer('/audio/theme.mp3'));

    expect(globalThis.Audio).toHaveBeenCalledWith('/audio/theme.mp3');
    expect(mockAudio.loop).toBe(true);
    expect(mockAudio.volume).toBe(0.45);
    expect(result.current.isPlaying).toBe(false);
  });

  test('startAudio sets isPlaying to true when play() resolves', async () => {
    mockAudio.play.mockImplementationOnce(async () => {
      mockAudio.paused = false;
    });

    const { result } = renderHook(() => useAudioPlayer('/audio/theme.mp3'));

    await act(async () => {
      await result.current.startAudio();
    });

    expect(mockAudio.play).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(true);
  });

  test('startAudio catches autoplay rejection (NotAllowedError) and keeps isPlaying false', async () => {
    const notAllowedError = new DOMException(
      'play() failed because the user did not interact with the document first.',
      'NotAllowedError'
    );
    mockAudio.play.mockRejectedValueOnce(notAllowedError);

    const { result } = renderHook(() => useAudioPlayer('/audio/theme.mp3'));

    await expect(
      act(async () => {
        await result.current.startAudio();
      })
    ).resolves.toBeUndefined();

    expect(mockAudio.play).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(false);
  });

  test('toggleAudio pauses when playing and plays when paused', async () => {
    mockAudio.play.mockImplementation(async () => {
      mockAudio.paused = false;
    });

    const { result } = renderHook(() => useAudioPlayer('/audio/theme.mp3'));

    await act(async () => {
      await result.current.startAudio();
    });
    expect(result.current.isPlaying).toBe(true);

    await act(async () => {
      await result.current.toggleAudio();
    });
    expect(mockAudio.pause).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(false);

    await act(async () => {
      await result.current.toggleAudio();
    });
    expect(mockAudio.play).toHaveBeenCalledTimes(2);
    expect(result.current.isPlaying).toBe(true);
  });

  test('toggleAudio catches play() rejection cleanly and keeps isPlaying false', async () => {
    const notAllowedError = new Error('NotAllowedError');
    notAllowedError.name = 'NotAllowedError';
    mockAudio.play.mockRejectedValueOnce(notAllowedError);

    const { result } = renderHook(() => useAudioPlayer('/audio/theme.mp3'));

    await expect(
      act(async () => {
        await result.current.toggleAudio();
      })
    ).resolves.toBeUndefined();

    expect(mockAudio.play).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(false);
  });

  test('pauses audio on unmount', async () => {
    const { unmount } = renderHook(() => useAudioPlayer('/audio/theme.mp3'));

    unmount();

    expect(mockAudio.pause).toHaveBeenCalledTimes(1);
  });

  test('sets navigator.mediaSession.metadata when metadata and MediaMetadata are available', () => {
    const originalMediaSession = navigator.mediaSession;
    const originalMediaMetadata = globalThis.MediaMetadata;

    const mockMediaSession = { metadata: null };
    Object.defineProperty(navigator, 'mediaSession', {
      value: mockMediaSession,
      configurable: true,
    });
    globalThis.MediaMetadata = vi.fn((init) => ({ ...init }));

    try {
      const metadata = {
        title: 'Drasti & Dhruvin — Wedding Theme',
        artist: 'Drasti & Dhruvin',
        album: 'Wedding Invitation',
        artwork: [{ src: '/crest.png', sizes: '512x512', type: 'image/png' }],
      };

      renderHook(() => useAudioPlayer('/audio/theme.mp3', metadata));

      expect(globalThis.MediaMetadata).toHaveBeenCalledWith(metadata);
      expect(mockMediaSession.metadata).toEqual(metadata);
    } finally {
      Object.defineProperty(navigator, 'mediaSession', {
        value: originalMediaSession,
        configurable: true,
      });
      globalThis.MediaMetadata = originalMediaMetadata;
    }
  });
});
