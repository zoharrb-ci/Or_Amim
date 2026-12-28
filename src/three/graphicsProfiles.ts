import * as THREE from 'three';

export type GraphicsQuality = 'low' | 'medium' | 'high';

export interface BloomEffectConfig {
  enabled: boolean;
  strength: number;
  radius: number;
  threshold: number;
  resolutionScale: number;
}

export interface GraphicsProfile {
  quality: GraphicsQuality;
  antialias: boolean;
  pixelRatioCap: number;
  shadowsEnabled: boolean;
  shadowMapSize: number;
  exposureDampLambda: number;
  bloom: BloomEffectConfig;
}

/**
 * Dynamic quality presets tuned for GPU desktops, laptops/tablets, and Software GL.
 * Post-processing (EffectComposer / UnrealBloomPass) is strictly disabled on
 * Software GL / low profiles so CPU rasterizers never stall.
 */
export const GRAPHICS_PROFILES: Record<GraphicsQuality, GraphicsProfile> = {
  low: {
    quality: 'low',
    antialias: false,
    pixelRatioCap: 1,
    shadowsEnabled: false,
    shadowMapSize: 512,
    exposureDampLambda: 4.5,
    bloom: {
      enabled: false,
      strength: 0,
      radius: 0,
      threshold: 1,
      resolutionScale: 0.5,
    },
  },
  medium: {
    quality: 'medium',
    antialias: true,
    pixelRatioCap: 1.5,
    shadowsEnabled: true,
    shadowMapSize: 1024,
    exposureDampLambda: 5.5,
    bloom: {
      enabled: false,
      strength: 0.28,
      radius: 0.35,
      threshold: 0.9,
      resolutionScale: 0.5,
    },
  },
  high: {
    quality: 'high',
    antialias: true,
    pixelRatioCap: 2,
    shadowsEnabled: true,
    shadowMapSize: 2048,
    exposureDampLambda: 6.0,
    bloom: {
      enabled: true,
      strength: 0.35,
      radius: 0.4,
      threshold: 0.88,
      resolutionScale: 0.5,
    },
  },
};

export function resolveGraphicsProfile(
  isSoftwareGl: boolean,
  requestedQuality?: GraphicsQuality,
): GraphicsProfile {
  if (isSoftwareGl) {
    return GRAPHICS_PROFILES.low;
  }
  if (requestedQuality) {
    return GRAPHICS_PROFILES[requestedQuality];
  }
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  if (cores >= 6 && dpr >= 1.25) {
    return GRAPHICS_PROFILES.high;
  }
  if (cores <= 2) {
    return GRAPHICS_PROFILES.low;
  }
  return GRAPHICS_PROFILES.high;
}

export function computeEffectivePixelRatio(profile: GraphicsProfile): number {
  const deviceDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  return Math.min(deviceDpr, profile.pixelRatioCap);
}

/**
 * Exponentially damps tone-mapping exposure between lighting presets
 * without per-frame allocations or abrupt brightness jumps.
 */
export function stepLightingExposure(
  currentExposure: number,
  targetExposure: number,
  dt: number,
  lambda = 5.5,
): number {
  if (Math.abs(targetExposure - currentExposure) < 0.001) {
    return targetExposure;
  }
  return THREE.MathUtils.damp(currentExposure, targetExposure, lambda, dt);
}

/**
 * Safe configuration helper for optional EffectComposer / UnrealBloomPass pipelines.
 * Never activates multi-pass bloom under Software GL.
 */
export function getSafeComposerBloomConfig(
  profile: GraphicsProfile,
  width: number,
  height: number,
): { enabled: boolean; width: number; height: number; strength: number; radius: number; threshold: number } {
  const enabled = profile.bloom.enabled;
  return {
    enabled,
    width: Math.max(1, Math.round(width * profile.bloom.resolutionScale)),
    height: Math.max(1, Math.round(height * profile.bloom.resolutionScale)),
    strength: profile.bloom.strength,
    radius: profile.bloom.radius,
    threshold: profile.bloom.threshold,
  };
}
