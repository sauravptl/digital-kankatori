import { afterEach, describe, expect, test, vi } from 'vitest';
import { assetUrl } from './assetUrl';

describe('assetUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test('resolves public asset paths cleanly under default base', () => {
    expect(assetUrl('assets/pdf/crest-monogram.png')).toBe('/assets/pdf/crest-monogram.png');
    expect(assetUrl('/assets/audio/wedding-theme.mp3')).toBe('/assets/audio/wedding-theme.mp3');
  });

  test('respects relative or subpath BASE_URL values', () => {
    vi.stubEnv('BASE_URL', './');
    expect(assetUrl('/assets/generated/hero-mandap-couple.png')).toBe(
      './assets/generated/hero-mandap-couple.png'
    );

    vi.stubEnv('BASE_URL', '/digital-kankatori/drashti-dhruvin-kankotri/');
    expect(assetUrl('assets/pdf/couple-swing.png')).toBe(
      '/digital-kankatori/drashti-dhruvin-kankotri/assets/pdf/couple-swing.png'
    );
  });
});
